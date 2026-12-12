/* ============ Saison ============ */
function modeOK(e){const m=e.m;if(m==='any')return !e.cat||e.cat!=='sel'||!!S.bz.lvl;if(m==='afl')return S.afl.active;if(S.afl.active)return false;if(m==='celt')return celt();return m===S.mode;}
function pickEvent(slot){
 if(!S.ban){S.ban={};EVENTS.forEach(e=>{if(!e.forced&&!e.arc&&chance(0.22))S.ban[e.id]=1;});}
 const ok=e=>!e.forced&&!S.ban[e.id]&&modeOK(e)&&(e.slot||'a')===slot&&!(e.once&&S.seen[e.id])&&(!S.recent||!S.recent.includes(e.id))&&(!e.when||e.when());
 let pool=EVENTS.filter(ok);if(!pool.length)return slot==='a'?EVENTS.find(e=>e.id==='quiet'):null;
 const tw=pool.reduce((a,e)=>a+(e.w||1),0);let r=R()*tw;
 for(const e of pool){r-=(e.w||1);if(r<=0)return e;}return pool[0];
}
function startSeason(){
 S.cur={};S.lastOvr=Math.round(S.niveau);
 C={hl:[],apps:0,g:0,p:0,clApps:0,clG:0,clP:0,stageScore:-99,inCounty:false,final:null,games:[],tables:[],selGames:[],w:0,d:0,l:0,dw:0,dl:0,caps:0,mok:0,mko:0,moments:0,evQ:[]};
 S.clubYears++;if(S.clubYears>=10&&!has('pilier'))S.traits.push('pilier');
 const evs=[];
 if(!S.temp)evs.push(EVENTS.find(e=>e.id==='temper'));
 if(S.temp&&!S.style&&S.age>=20)evs.push(EV4.find(e=>e.id==='style'));
 if(S.mode==='irl'&&!S.afl.active){
  const was=S.selected;S.selected=S.age>=18&&!S.retiredCounty&&S.niveau>=thr();
  if(S.selected&&!S.everSelected){S.everSelected=true;evs.push(EVENTS.find(e=>e.id==='callup'));}
  if(was&&!S.selected&&!S.retiredCounty)C.hl.push('📉 Écarté·e du groupe du comté cette saison.');
  S.status=S.selected?(S.niveau>=thr()+5||S.coach>=70?'T':'R'):'T';
 }
 if(celt()&&S.bz.teams){
  const prev=S.bz.lvl;S.bz.lvl=bzLevel();
  if(S.bz.lvl==='A'&&!S.bz.everA){S.bz.everA=true;evs.push(EVENTS.find(e=>e.id==='bzcall'));}
  else if(S.bz.lvl==='B'&&!S.bz.everB&&!S.bz.everA){S.bz.everB=true;evs.push(EVENTS.find(e=>e.id==='bzcall'));}
  else if(!S.bz.lvl&&S.bz.det&&!S.bz.everDet&&!S.bz.everB&&!S.bz.everA){S.bz.everDet=true;evs.push(EVENTS.find(e=>e.id==='bzdet'));}
  if(prev&&!S.bz.lvl&&!S.bz.retired&&!S.cur.away)C.hl.push('📉 Pas retenu·e en sélection de Bretagne cette année.');
  if(S.mode==='bzh'){const t=myT();S.status=(S.niveau>=req(t)+4||S.coach>=68)?'T':'R';}else S.status='T';
 }
 if(evs.length<2){const arc=[...ARCS,...ARCS6,...ARCS7,...ARCSIRL].find(e=>!S.seen[e.id]&&modeOK(e)&&e.when());if(arc)evs.push(arc);}
 if(evs.length<2){const a=pickEvent('a');if(a&&!evs.includes(a))evs.push(a);}
 if(evs.length<2&&chance(0.4)){const b=pickEvent('b');if(b)evs.push(b);}
 evs.forEach(e=>{S.seen[e.id]=1;});S.recent=[...evs.map(e=>e.id),...(S.recent||[])].slice(0,16);
 C.evQ=evs;C.obj=setObjective();
 nextEvent();
}
function nextEvent(){
 const e=C.evQ.shift();if(!e)return preSeason();
 D=[];S.evId=e.id;S.evArc=e.arc?e.arc():null;const evTxt=e.t();S.evChoices=(typeof e.c==='function'?e.c():e.c).map(c=>({l:V(c.l),f:c.f,tag:c.tag,sub:c.sub}));S.evCat=e.cat;
 show(header()+`<div class="card ev ${e.cat==='sel'?'bzh':''}"><div class="kick">${S.evArc?'↪️ Suite · '+esc(S.evArc):(CAT[e.cat]||'Saison')+' · '+S.age+' ans'}</div><p>${evTxt}</p>${S.evChoices.map((c,i)=>{const tm=tagMod(c.tag);return `<button class="opt" onclick="choose(${i})">${c.tag?`<span class="tg ${tagCls(c.tag)}">${c.tag}</span>`:''}<b>${c.l}</b>${c.sub?`<span>${c.sub}</span>`:''}</button>`;}).join('')}</div>`);
}
function choose(i){
 D=[];const c=S.evChoices[i];const txt=c.f();const tm=tagMod(c.tag);arcFlag(S.evId,i,c.l);{const dj=D.join('');{const df=(dj.match(/class="up"/g)||[]).length-(dj.match(/class="dn"/g)||[]).length;S.traj=(S.traj||0)+clamp(df*(df<0?0.45:0.25),-1.5,1);}}
 let tl='';if(tm){const good=tm>0?chance(0.55):chance(0.45);if(tm>0&&good){tl=TEMPS[S.temp].e+' Ton tempérament t\'a porté.';}else if(tm>0)tl='Fidèle à ta nature… mais ça n\'a pas suffi cette fois.';else if(good)tl='Réussi malgré ton tempérament.';else{tl='Ton tempérament a pesé contre toi.';}
  const dj=D.join(''),up=(dj.match(/class="up"/g)||[]).length,dn=(dj.match(/class="dn"/g)||[]).length;const N=S.nat=S.nat||{f:0,fh:0,c:0,ch:0};if(tm>0){N.f++;if(up>=dn)N.fh++;}else{N.c++;if(up>=dn)N.ch++;}}
 if(S.evChoices.length>1&&(!S.whatif||chance(0.15))){const o=S.evChoices.filter((x,j)=>j!==i);S.whatif={y:S.year,l:pick(o).l};}
 show(header()+`<div class="card ev ${S.evCat==='sel'?'bzh':''}"><div class="kick">${CAT[S.evCat]||'Ton choix'}</div><p><b>${c.l}</b></p><p>${txt}</p>${tl?`<p class="mut">${tl}</p>`:''}${D.length?`<div class="delta">${D.join('')}</div>`:''}<button class="btn" onclick="nextEvent()">Continuer</button></div>`);
}
function preSeason(){
 show(header()+`<div class="card"><div class="kick" style="font:700 11px Inter;letter-spacing:1.6px;color:var(--acc);text-transform:uppercase">📋 Objectif fixé par le coach</div><p style="font-size:16px"><b>${C.obj.t}</b></p><p class="mut">Réussi : le coach t'adore. Raté : discussion dans son bureau.</p></div><button class="btn" onclick="playSeason()">Jouer la saison ${S.year} ▶</button>`);
}

const match=(p,o)=>chance(logi((p-o)/9));
const opp=c=>tier(c)*16+8+rf(-8,8);

function playSeason(){
 C.lb=(S.cur.lb||0)-(S.cur.susp?5:0);
 if(has('incassable')&&S.cur.injured==='full'&&chance(0.5)){S.cur.injured='half';C.hl.push('🦾 Incassable : retour plus rapide que prévu.');}
 C.inCounty=S.mode==='irl'&&S.selected&&!S.cur.refuse&&!S.cur.away&&S.cur.injured!=='full';
 const q=[];
 if(S.afl.active)q.push(stAfl);
 else{
  q.push(mkRegular);
  if(S.mode==='irl')q.push(stIrlCounty,stIrlClub);
  else if(S.mode==='bzh')q.push(stBzLeague,stBzF4,stBzEuroClub,stBzCup,stBzSel,stBzWG);
  else q.push(stFra,stBzSel,stBzWG);
 }
 C.q=q;runQ();
}
function runQ(){while(C.q.length){const f=C.q.shift();const r=f();if(r&&r.tourney){T=r.tourney;tourIntro();return;}if(r&&r.cup){T=r.cup;cupPre();return;}if(r&&r.moment){showMoment(r.moment);return;}}endSeason();}
function stIrlCounty(){
 const cur=S.cur,c=county(),t=tier(c),cup=CUP();
 if(cur.away){C.hl.push('✈️ Saison à l\'étranger : ni club, ni comté.');C.out=true;return;}
 if(cur.injured==='full'){C.hl.push('🩹 Saison blanche : rééducation.');C.out=true;return;}
 if(cur.refuse&&!S.retiredCounty)C.hl.push('Tu as décliné l\'appel du comté cette saison.');
 const inC=S.selected&&!cur.refuse;C.inCounty=inC;C.prov=0;
 if(!inC){if(S.age<=20)youth();return;}
 S.countyYears++;
 const pL=!cur.injured&&!cur.skipLeague,pP=cur.injured!=='half',pA=!cur.missSummer;
 if(cur.injured==='half')C.hl.push('🩹 Blessé·e : retour pour la phase finale.');
 const star=Math.max(0,S.niveau-65)*(starter()?0.3:0.12)+(S.captain?2:0);
 const P=t*16+8+rf(-8,8)+star+(C.lb||0)*0.5;
 const dv=x=>({5:1,4:1,3:2,2:3,1:4})[tier(x)];const div=dv(c);
 const dt=COUNTIES.filter(x=>x.k!==c.k&&dv(x)===div);
 const avg=dt.reduce((a,x)=>a+tier(x)*16+8,0)/dt.length;
 addCounty(7,pL);
 if(chance(logi((P-avg)/7)*0.6)){addCounty(1,pL);const o=Math.max(opp(pick(dt)),opp(pick(dt)));if(match(P,o)){S.tr.league++;S.rep+=2;C.hl.push(`🏆 Ligue nationale, Division ${div}`);}else C.hl.push(`Finale de Ligue (Div. ${div}) perdue`);}
 else C.hl.push(`Ligue nationale (Div. ${div}) : pas de finale`);
 const pt=COUNTIES.filter(x=>x.prov===c.prov&&x.k!==c.k);const rn=['quart de finale','demi-finale','finale'];let reached=0;
 for(let r=0;r<3;r++){let o=opp(pick(pt));if(r===2)o=Math.max(o,opp(pick(pt)));addCounty(1,pP);if(match(P,o))reached=r+1;else break;}
 C.prov=reached;
 if(reached===3){S.tr.prov++;S.rep+=3;C.hl.push(`🏆 Champion·ne du ${c.prov}${c.k==='lon'?' avec London ! Historique !':''}`);}else C.hl.push(`${c.prov} : battu·e en ${rn[reached]}`);
 const inSam=t>=3||reached>=2;
 const strong=COUNTIES.filter(x=>x.k!==c.k&&tier(x)>=3),elite=COUNTIES.filter(x=>x.k!==c.k&&tier(x)>=4),weak=COUNTIES.filter(x=>x.k!==c.k&&tier(x)<=3);
 const Pk=pA?P:P-star;
 if(cur.missSummer)C.hl.push('🇺🇸 Été à Boston : tu rates la phase finale.');
 if(inSam){
  let w=0;for(let i=0;i<3;i++){addCounty(1,pA);if(match(Pk,opp(pick(strong))))w++;}
  if(w<2){C.hl.push(`${cup.sam} : éliminé·e en phase de groupes`);C.stageScore=0;return;}
  const stages=w===3?['quarts','demies','finale']:['tour préliminaire','quarts','demies','finale'];const scs={'tour préliminaire':2,'quarts':5,'demies':8};
  for(const s of stages){
   if(s==='finale'){C.stageScore=12;const oc=pick(elite);const o=Math.max(opp(oc),opp(pick(elite)));
    const fin=(dl)=>{addCounty(1,pA);if(chance(clamp(logi((Pk-o)/9)+dl,0.03,0.97))){S.tr.sam++;S.rep+=10;C.stageScore=16;C.hl.push(`🏆 VAINQUEUR de la ${cup.sam} !`);if(S.captain&&pA){S.aw.samCaptain++;C.hl.push(`🎖️ Capitaine, tu soulèves la ${cup.sam} dans la Hogan Stand.`);}return `${county().n} remporte la ${cup.sam} contre ${oc.n} !`;}C.hl.push(`${cup.sam} : finale perdue contre ${oc.n}`);return `Finale perdue contre ${oc.n}. Croke Park se vide en silence.`;};
    if(!pA){fin(0);return;}
    S.flags.bigFinal=1;return {moment:{title:`Finale de la ${cup.sam} · ${county().n} – ${oc.n}`,place:'Croke Park, 82 000 spectateurs',final:true,onDone:(ok,dl)=>fin(dl)}};}
   addCounty(1,pA);
   if(!match(Pk,Math.max(opp(pick(s==='tour préliminaire'?strong:elite)),opp(pick(elite))))){C.hl.push(`${cup.sam} : battu·e en ${s}`);C.stageScore=scs[s];return;}
  }
 } else {
  const st=['groupes','quarts','demies','finale'];
  for(let i=0;i<4;i++){addCounty(1,pA);if(!match(Pk,opp(pick(weak)))){C.hl.push(`${cup.tail} : battu·e en ${st[i]}`);C.stageScore=-6;return;}}
  S.tr.tail++;S.rep+=3;C.stageScore=2;C.hl.push(`🏆 Vainqueur de la ${cup.tail} à Croke Park`);
 }
}
function youth(){
 const c=county(),t=tier(c);const minor=S.age<=17;const need=thr()-(minor?20:12);
 if(S.niveau<need)return;
 const tp=t*16+8+rf(-10,10)+(S.niveau-50)*0.4;const nm=minor?'Minor':'U20';
 C.hl.push(`🧢 Sélection ${nm} de ${c.n}`);
 if(chance(logi((tp-58)/9))){if(chance(logi((tp-78)/9))){S.tr[minor?'minor':'u20']++;S.rep+=4;C.hl.push(`🏆 All-Ireland ${nm} !`);}else C.hl.push(`🏆 Titre provincial ${nm}`);}
}
function stIrlClub(){
 if(C.out)return;const cur=S.cur;
 const cp=S.clubStr*15+10+rf(-10,10)+(S.niveau-55)*0.35+(C.inCounty?0:(C.lb||0)*0.5);
 const o=()=>ri(1,5)*15+10+rf(-10,10);
 addClub(5,true);
 const nm=S.county==='lon'?'de London':'de comté';
 {const dw=match(cp,rf(45,80)+(C.lb||0)*-0.3);addClub(1,true);if(dw){C.dw++;S.derby.tw++;}else{C.dl++;S.derby.tl++;}C.hl.push(dw?`🔥 Derby gagné contre ${esc(S.rivalParish)}. La paroisse est en fête.`:`🔥 Derby perdu contre ${esc(S.rivalParish)}. La semaine va être longue.`);}
 const rn=['quarts','demies','finale'];let r=0;
 for(;r<2;r++){addClub(1,true);if(!match(cp,o()))break;}
 if(r<2){C.hl.push(`Club (${esc(S.clubName)}) : battu en ${rn[r]} du championnat ${nm}`);return;}
 const oname=pick(PARISH.filter(x=>x!==S.clubName));const oo=Math.max(o(),o());
 const after=()=>{let pr=0;for(;pr<3;pr++){addClub(1,true);if(!match(cp,rf(60,85)))break;}
  if(pr<3){C.hl.push('Championnat provincial des clubs : éliminé');return;}
  S.tr.clubProv++;S.rep+=3;C.hl.push('🏆 Champion provincial des clubs');
  let ai=0;for(;ai<2;ai++){addClub(1,true);if(!match(cp,rf(72,92)))break;}
  if(ai<2)C.hl.push('All-Ireland des clubs : battu à Croke Park');else{S.tr.clubAI++;S.rep+=6;C.hl.push('🏆 All-Ireland des clubs à Croke Park, le jour de la Saint-Patrick !');}};
 const fin=(dl)=>{addClub(1,true);if(cur.clubBan){C.hl.push(`Finale ${nm} perdue (carton rouge…)`);return 'Défaite. Ton carton rouge pèse lourd.';}
  if(chance(clamp(logi((cp-oo)/9)+dl,0.03,0.97))){S.tr.clubCounty++;S.rep+=2;C.clubWin=1;C.hl.push(`🏆 Champion ${nm} avec ${esc(S.clubName)}`);after();return `${esc(S.clubName)} champion ! Le club-house ne fermera pas cette nuit.`;}
  C.hl.push(`Finale ${nm} perdue contre ${oname}`);return `Défaite contre ${oname}. La paroisse pleure.`;};
 if(C.moments>=2||C.inCounty&&chance(0.5)){fin(0);return;}
 return {moment:{title:`Finale du championnat ${nm} · ${S.clubName} – ${oname}`,place:'le stade du comté',final:true,onDone:(ok,dl)=>fin(dl)}};
}
function stAfl(){
 const cup=CUP();const g=Math.round(ri(4,22)*clamp(S.niveau/78,0.35,1.1));S.afl.games+=g;S.afl.seasons++;S.boulot=clamp(S.boulot+5,0,99);S.rep=clamp(S.rep+2,0,99);
 C.hl.push(`🦘 Saison ${cup.afl} en Australie : ${g} matchs`);C.afl=1;
 if(g>12&&chance(0.08)){S.tr.aflPrem++;S.rep+=8;C.hl.push(`🏆 Vainqueur du Grand Final ${cup.afl} !`);}
 S.afl.left--;if(S.afl.left<=0){S.afl.active=false;C.hl.push('🏠 Fin de l\'aventure australienne : retour à la maison.');}
}
function seasonNote(){
 let ref;if(S.mode==='irl')ref=C.inCounty?thr():48;else if(S.mode==='bzh')ref=req(myT())+8;else ref=50;
 const n=5.7+(S.niveau-ref)/14+C.mok*0.35-C.mko*0.25+(S.forme-60)/80+rf(-0.4,0.4)+(starter()?0:-0.3);
 return Math.round(clamp(n,3.5,9.6)*10)/10;
}
function awards(){
 const cup=CUP();
 if(C.inCounty&&S.mode==='irl'){
  const s=S.niveau+Math.max(C.stageScore,-6)+POSd().as+rf(-6,6)+(C.p+C.g*3>30?3:0)+(C.apps<6?-10:0)+(C.note-6)*2;
  const rank=s>=97.5?ri(1,15):clamp(Math.round(15+(97.5-s)*2.5),16,99);C.rankTxt=`Classement All-Star : ${rank<=15?'dans l\'équipe (top 15)':rank>60?'hors top 60':rank+'e'}`;
  if(s>=97.5){S.aw.allstar++;S.rep+=6;C.hl.push('⭐ All-Star de la saison');
   if((C.stageScore>=16&&s>=99&&chance(0.6))||s>=105){S.aw.foty++;S.rep+=8;C.hl.push(`🥇 ${cup.foty} !`);}}
  if(S.age<=21&&s>=85&&chance(0.5)){S.aw.yfoty++;S.rep+=4;C.hl.push(`🌟 ${cup.yfoty}`);}
 }
 if(S.mode==='bzh'&&!S.cur.away&&S.cur.injured!=='full'){
  const me=myT();const s=S.niveau+(C.note-6)*6+(me.div===1?8:me.div===2?0:-10)+(C.champ?6:0)+(S.tr.euroSel&&C.selGames.length?2:0)+POSd().as+rf(-5,5);
  const rank=clamp(Math.round(1+(108-s)*0.7),1,99);
  const lbl=G('Joueur breton de l\'année','Joueuse bretonne de l\'année');
  C.rankTxt=`Classement ${lbl} : ${rank===1?'🥇 1er':rank<=10?rank+'e':rank>40?'hors top 40':rank+'e'}`;
  if(rank===1){S.aw.poy++;S.rep+=8;C.hl.push(`🥇 ${lbl} !`);}
  if(rank<=8&&(me.div===1||S.gender==='f')){S.aw.teamYear++;S.rep+=3;C.hl.push('⭐ Équipe-type de la saison en Bretagne');}
  if(S.age<=21&&rank<=15&&chance(0.5)){S.aw.ypoy++;S.rep+=3;C.hl.push(`🌟 ${G('Espoir breton de l\'année','Espoir bretonne de l\'année')}`);}
 }
}
function grow(){
 const a=S.age,j=jobD();
 if(!S.curve){const t=pick(['precoce','classique','classique','tardif','tardif','fusee','diesel']);S.curve={type:t,peak:{precoce:ri(22,25),classique:ri(26,29),tardif:ri(30,34),fusee:ri(23,26),diesel:ri(31,36)}[t],hold:{precoce:ri(2,6),classique:ri(1,5),tardif:ri(1,4),fusee:ri(0,2),diesel:ri(3,7)}[t],speed:{precoce:1.3,classique:1,tardif:0.8,fusee:1.6,diesel:0.6}[t],fall:{precoce:0.3,classique:0.35,tardif:0.4,fusee:0.55,diesel:0.2}[t],burst:chance(0.35)?ri(20,31):0};}
 const drift=clamp((S.traj||0)*0.6+(S.moral-58)/30+(S.discipline-58)/35+(S.forme-68)/45+(S.coach-52)/55,-3.5,3);
 if(a>=17){for(const k in S.potA)S.potA[k]=clamp(S.potA[k]+drift*rf(0.3,1),35,96);S.potentiel=clamp(Math.round(Object.values(S.potA).reduce((x,y)=>x+y,0)/4),35,99);
  S.trend=(S.trend||0)*0.5+drift;if(S.trend>=3.5&&!C.trendMsg){C.hl.push('📈 Ta progression dépasse toutes les attentes.');C.trendMsg=1;}else if(S.trend<=-3.5&&!C.trendMsg){C.hl.push('📉 Ta progression marque le pas : les mauvais choix se paient.');C.trendMsg=1;}}
 S.traj=(S.traj||0)*0.35;
 for(const k of ['tec','phy','men','cha']){
  const tg=S.potA[k];let d;
  const cv=S.curve;const pk=cv.peak+(k==='phy'?-2:k==='men'?3:k==='cha'?4:0);const dc=pk+cv.hold;
  if(a<pk){const left=Math.max(1,pk-a);d=(tg-S[k])/left*cv.speed*rf(0.6,1.4)+j.tr*0.5+(has('bosseur')?0.6:0)+(S.discipline-50)/70+(k==='tec'&&has('precoce')&&a<=22?1.2:0)+(cv.burst===a?rf(2,5):0);}
  else if(a<=dc)d=Math.max(-0.6,(tg-S[k])*0.2)+rf(-1.2,1.2)+j.tr/3;
  else{d=-(a-dc)*cv.fall*(a>=40?1+(a-40)*0.15:1)*(k==='phy'?1:k==='tec'?0.6:0.3)*(1.3-S.forme/150)+rf(-0.8,0.6);if(d<0&&has('eternel')&&(k==='tec'||k==='men'))d/=2;if(d<0&&k==='phy'&&has('incassable'))d*=0.6;}
  if(k==='cha'&&a<=23)d*=0.6;
  if(S.cur.injured==='full'&&k==='phy')d-=3;
  if(C.afl&&k==='phy')d+=1;
  S[k]=clamp(S[k]+d,10,Math.min(99,tg+3));
 }
 recalc();
 S.forme=clamp(S.forme+(75-S.forme)*0.5-(has('fetard')?8:0)-(S.cur.injured==='full'?10:0)-(a>=31?3:0),15,100);
 S.moral=clamp(S.moral+(60-S.moral)*0.3,10,99);
 S.rep=clamp(S.rep+(C.inCounty?1:0)+(has('public')?1:0)+(C.caps?1:0)-(S.rep>40&&!C.inCounty&&!C.caps&&a>24?1:0),0,99);
 S.vest=clamp(S.vest+(has('chambreur')?2:0),0,99);
}
function endSeason(){
 const absent=S.cur.away||S.cur.injured==='full';C.note=absent?null:seasonNote();S.lastNote=C.note;if(!absent)awards();
 if(C.dw+C.dl>0){S.derby.seasons++;if(C.dw<=C.dl)S.derby.lostSeasons++;C.hl.push(`🔥 Derbys de la saison : ${C.dw} V · ${C.dl} D`);}
 if(!absent&&C.clApps>=6){const rate=(C.clG*3+C.clP)/C.clApps;const need=(S.mode==='irl'?4.9:S.mode==='fra'?4.1:(myT().div===1?4.3:3.7))+rf(-0.4,0.4);if(rate>=need){S.aw.topScorer++;S.rep+=3;C.hl.push(`👟 ${G('Meilleur marqueur','Meilleure marqueuse')} du championnat (${fmt(C.clG,C.clP)})`);}}
 if(S.niveau>=85&&S.age<23)S.flags.prodigy=1;
 const objOk=absent?null:C.obj.ok();D=[];if(!absent)fx(objOk?{coach:5,moral:4}:{coach:-5,moral:-3});
 S.hist.push({y:S.year,o:Math.round(S.niveau)});grow();postSeasonBz();rivalTick();
 if(has('fragile')&&!S.cur.injured&&chance(0.25)){C.hl.push('🩹 Encore une petite blessure (fragile…)');}
 const team=C.afl?CUP().afl:S.mode==='irl'?(C.inCounty?county().n+' · ':'')+S.clubName:S.mode==='fra'?'Club parisien':(myT()?myT().n:S.clubName);
 S.log.push({y:S.year,a:S.age,team,apps:C.apps,g:C.g,p:C.p,cl:C.clApps,clg:C.clG,clp:C.clP,caps:C.caps,note:C.note,rank:C.rankTxt||null,hl:C.hl.slice()});
 const done=S.log[S.log.length-1];
 S.age++;S.year++;
 const forced=S.flags.retireNow||S.age>=48||(S.age>=40&&S.niveau<48);
 const canRetire=S.age>=33;
 const gk=C.afl?'afl':S.mode==='irl'?'irl':S.mode==='fra'?'fra':'bzh';
 const gos=`<div class="sec-t">Autour de toi</div><div class="gossip">${C.rivalTxt?C.rivalTxt+'<br><br>':''}📰 ${newsLine(gk)}${C.caps&&chance(0.6)?`<br><br>🧥 ${newsLine('sel')}`:''}</div>`;
 const extra=(C.games.length?`<details><summary>Résultats de ton équipe (${C.w}V ${C.d}N ${C.l}D)</summary>${C.games.join('')}</details>`:'')+(C.tables.length?`<details><summary>Classements</summary>${C.tables.join('')}</details>`:'')+(C.selGames.length?`<details><summary>Matchs avec la Bretagne (${C.caps})</summary>${C.selGames.join('')}</details>`:'');
 const kp=[[done.cl+done.apps,'Matchs'],[fmt(done.g+done.clg,done.p+done.clp),'Score'],[done.caps||'–','Sél. BZH'],[done.note==null?'–':done.note.toFixed(1),'Note']];
 show(header()+`<div class="card"><h3>📊 Saison ${done.y} · ${esc(team)}</h3>
 <div class="kpis k4">${kp.map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('')}</div>
 <div class="sec-t">Au club${C.inCounty?' et au comté':''}</div>
 <div class="kv"><span>Statut</span><b>${S.afl.active||C.afl?'🦘 Pro':starter()?'⭐ Titulaire':'🪑 Remplaçant·e'}</b></div>
 <div class="kv"><span>Objectif · ${C.obj.t}</span><b>${objOk==null?'— (absent·e)':objOk?'✅ Réussi':'❌ Raté'}</b></div>
 ${C.rankTxt?`<div class="kv"><span>Distinctions</span><b style="text-align:right">${C.rankTxt}</b></div>`:''}
 <div class="sec-t">Faits marquants</div>
 <ul class="hl">${done.hl.map(h=>`<li>${h}</li>`).join('')||'<li class="mut">Saison discrète.</li>'}</ul>${D.length?`<div class="delta">${D.join('')}</div>`:''}${extra}${gos}</div>
 ${forced?`<div class="card"><p>${S.flags.retireNow?'Le micro de la télé t\'attend.':V(['Le corps a dit stop. Tes genoux ont gagné le vote à l\'unanimité.','C\'est l\'heure de raccrocher les crampons. Ils sentent très fort, de toute façon.'])}</p></div><button class="btn" onclick="finish()">Voir ma carrière</button>`:
 `<button class="btn" onclick="startSeason()">Saison ${S.year} ▶</button>${canRetire?'<button class="btn sec" onclick="finish()">Prendre ma retraite</button>':''}`}`);
}
