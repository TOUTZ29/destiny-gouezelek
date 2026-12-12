/* ================= v11 : calibrage sur Destiny Eleven ================= */
var TMK_EV=0.14,EV_SHIFT=-0.06,TMK_MOM=0.04,MOM_SHIFT=-0.05,TRIDE={up:0.1,al:0.13,ne:0.17,op:0.3,strip:0.7};
var FXREC=null;
function fx(o){
 for(let k in o){let v=o[k];if(!v)continue;
  if(k==='niveau'){const w=POSd().w;const idx=[0,1,2].sort((a,b)=>w[b]-w[a]).slice(0,2);idx.forEach(i=>fx({[['tec','phy','men'][i]]:v}));continue;}
  if(k==='physique')k='phy';
  if(k==='potentiel'){S.potentiel=clamp(S.potentiel+v,40,99);for(const a in S.potA)S.potA[a]=clamp(S.potA[a]+v,30,99);}
  else{if(Math.abs(v)>=3)v=Math.round(v*rf(0.65,1.35));const b=S[k];S[k]=clamp(S[k]+v,0,99);v=v>0?Math.max(1,Math.round(S[k]-b))||v:v;}
  const sp=`<span class="${v>0?'up':'dn'}">${v>0?'+':''}${v} ${LBL[k]}</span>`;D.push(sp);if(FXREC)FXREC.push({k,v,sp});
 }
 recalc();
}
const TWIST=['Mais l\'histoire tourne mal : les réseaux s\'en emparent et la retournent contre toi.','Sauf que le coach n\'a pas apprécié. Pas du tout.','Le vestiaire grince des dents. Ça laissera des traces.','Au final, ça te coûte plus que ça ne te rapporte.','Et le lendemain, tout le monde ne retient que le mauvais côté.','Le timing était mauvais. Vraiment mauvais.'];
function twist(txt,tm,rec){
 if(tm>0&&chance(TRIDE.up)){fx(pick([{moral:3},{forme:3},{coach:3},{vest:3}]));return txt;}
 const p=tm>0?TRIDE.al:tm<0?TRIDE.op:TRIDE.ne;if(!chance(p))return txt;
 if(chance(TRIDE.strip)){for(const r of rec)if(r.v>0){if(r.k==='potentiel'){S.potentiel=clamp(S.potentiel-r.v,40,99);for(const a in S.potA)S.potA[a]=clamp(S.potA[a]-r.v,30,99);}else S[r.k]=clamp(S[r.k]-r.v,0,99);const j=D.indexOf(r.sp);if(j>=0)D.splice(j,1);}recalc();}
 fx(pick([{moral:-5},{forme:-5},{coach:-5},{vest:-4},{rep:-3},{moral:-3,coach:-3}]));
 return txt+' '+pick(TWIST);
}
function choose(i){
 D=[];const c=S.evChoices[i];FXREC=[];let txt=c.f();const rec=FXREC;FXREC=null;const tm=tagMod(c.tag);txt=twist(txt,tm,rec);arcFlag(S.evId,i,c.l);{const dj=D.join('');{const df=(dj.match(/class="up"/g)||[]).length-(dj.match(/class="dn"/g)||[]).length;S.traj=(S.traj||0)+clamp(df*(df<0?0.45:0.25),-1.5,1);}}
 let tl='';if(tm){const dj=D.join(''),up=(dj.match(/class="up"/g)||[]).length,dn=(dj.match(/class="dn"/g)||[]).length;const good=up>=dn;
  tl=tm>0?(good?TEMPS[S.temp].e+' Ton tempérament t\'a porté.':'Fidèle à ta nature… mais ça n\'a pas suffi cette fois.'):(good?'Réussi malgré ton tempérament.':'Ton tempérament a pesé contre toi.');
  const N=S.nat=S.nat||{f:0,fh:0,c:0,ch:0};if(tm>0){N.f++;if(good)N.fh++;}else{N.c++;if(good)N.ch++;}
  if(S.age>=17&&chance(0.08)){const pos=good;const v=ri(2,4)*(pos?1:-1);const k=pick(['tec','men','phy']);S[k]=clamp(S[k]+v,10,99);S.potA[k]=clamp(S.potA[k]+(pos?1:-1)*ri(1,3),35,97);recalc();
   const m=pos?(tm>0?'Déclic : tu assumes enfin qui tu es':'Déclic : sortir de ta zone de confort te réussit'):(tm>0?'Crise : ta nature t\'a joué un tour':'Crise : tu t\'es perdu·e à jouer à contre-nature');
   D.push(`<span class="${pos?'up':'dn'}">⚡ ${m} (${v>0?'+':''}${v} ${LBL[k]})</span>`);C.hl.push(`⚡ ${m}.`);}}
 if(S.evChoices.length>1&&(!S.whatif||chance(0.15))){const o=S.evChoices.filter((x,j)=>j!==i);S.whatif={y:S.year,l:pick(o).l};}
 show(header()+`<div class="card ev ${S.evCat==='sel'?'bzh':''}"><div class="kick">${CAT[S.evCat]||'Ton choix'}</div><p><b>${c.l}</b></p><p>${txt}</p>${tl?`<p class="mut">${tl}</p>`:''}${D.length?`<div class="delta">${D.join('')}</div>`:''}<button class="btn" onclick="nextEvent()">Continuer</button></div>`);
}
var GROW={drift:2,perfDrift:0.15,perfGrow:0.08,perfHold:0.1,under:[0.3,1]};
var CURVES={peak:{precoce:[22,25],classique:[25,28],tardif:[28,31],fusee:[23,26],diesel:[29,32]},hold:{precoce:[2,5],classique:[2,5],tardif:[2,4],fusee:[1,3],diesel:[3,6]}};
function grow(){
 const a=S.age,j=jobD();
 if(!S.curve){const t=pick(['precoce','classique','classique','classique','tardif','fusee','diesel']);S.curve={type:t,peak:ri(...CURVES.peak[t]),hold:ri(...CURVES.hold[t]),speed:{precoce:1.3,classique:1,tardif:0.85,fusee:1.5,diesel:0.7}[t],fall:{precoce:0.32,classique:0.36,tardif:0.4,fusee:0.5,diesel:0.25}[t],burst:chance(0.15)?ri(20,28):0};}
 const perf=seasonPerf();S.perf=perf;
 const div=(S.mode==='bzh'&&S.bz.teams&&myT())?myT().div:1;
 let drift=clamp((S.traj||0)*0.4+(S.moral-58)/40+(S.discipline-58)/45+(S.forme-68)/60+(S.coach-52)/70+perf*GROW.perfDrift,-GROW.drift,GROW.drift);
 if(a<=23&&perf>=1&&(div>=2||S.niveau<60)){drift+=rf(...GROW.under);if(!C.trendMsg){C.hl.push('🚀 '+V(['Tu sur-performes : les clubs de D1 commencent à demander ton nom.','Personne ne t\'attendait à ce niveau. Tu crèves l\'écran.','Ta progression affole les compteurs du club.']));C.trendMsg=1;}}
 if(a>=17){for(const k in S.potA)S.potA[k]=clamp(S.potA[k]+drift*rf(0.3,1),35,93);S.potentiel=clamp(Math.round(Object.values(S.potA).reduce((x,y)=>x+y,0)/4),35,99);
  S.trend=(S.trend||0)*0.5+drift;if(S.trend>=3&&!C.trendMsg){C.hl.push('📈 Ta progression dépasse toutes les attentes.');C.trendMsg=1;}else if(S.trend<=-3&&!C.trendMsg){C.hl.push('📉 Ta progression marque le pas : les mauvais choix se paient.');C.trendMsg=1;}}
 S.traj=(S.traj||0)*0.35;
 const before={};
 for(const k of ['tec','phy','men','cha']){before[k]=S[k];
  const tg=S.potA[k];let d;
  const cv=S.curve;const pk=cv.peak+(k==='phy'?-2:k==='men'?2:k==='cha'?3:0);const dc=pk+cv.hold;
  if(a<pk){const left=Math.max(1,pk-a);d=(tg-S[k])/left*cv.speed*rf(0.7,1.3)+j.tr*0.4+(has('bosseur')?0.5:0)+(S.discipline-50)/90+(k==='tec'&&has('precoce')&&a<=22?1:0)+(cv.burst===a?rf(2,4):0)+perf*GROW.perfGrow*rf(0.6,1.4);}
  else if(a<=dc)d=Math.max(-0.6,(tg-S[k])*0.2)+rf(-0.8,0.8)+j.tr/3+perf*GROW.perfHold;
  else{d=-(a-dc)*cv.fall*(a>=39?1+(a-39)*0.15:1)*(k==='phy'?1:k==='tec'?0.6:0.3)*(1.3-S.forme/150)+rf(-0.6,0.4);if(d<0&&has('eternel')&&(k==='tec'||k==='men'))d/=2;if(d<0&&k==='phy'&&has('incassable'))d*=0.6;
   const pf=a>=38?0:a>=35?perf*0.5:perf;if(perf>0)d=d*clamp(1-pf*0.2,0.45,1)+pf*0.06;else d=d*(1-perf*0.12)+perf*0.08;}
  if(k==='cha'&&a<=23)d*=0.6;
  if(S.cur.injured==='full'&&k==='phy')d-=3;
  if(C.afl&&k==='phy')d+=1;
  S[k]=clamp(S[k]+d,10,Math.min(99,tg+2));
 }
 recalc();
 const old=S.hist.length?S.hist[S.hist.length-1].o:S.niveau;const cap=a<=33?(perf>=0.8?2:perf>=0.2?3:99):a<=36?(perf>=0.8?3:99):99;
 if(old-S.niveau>cap){const f=cap/(old-S.niveau);for(const k in before)if(S[k]<before[k])S[k]=before[k]+(S[k]-before[k])*f;recalc();}
 imprevu(perf);
 S.forme=clamp(S.forme+(75-S.forme)*0.5-(has('fetard')?8:0)-(S.cur.injured==='full'?10:0)-(a>=31?3:0),15,100);
 S.moral=clamp(S.moral+(60-S.moral)*0.3,10,99);
 S.rep=clamp(S.rep+(C.inCounty?1:0)+(has('public')?1:0)+(C.caps?1:0)-(S.rep>40&&!C.inCounty&&!C.caps&&a>24?1:0),0,99);
 S.vest=clamp(S.vest+(has('chambreur')?2:0),0,99);
}
var NOTE={base:5.75,div:24,mok:0.2,mko:0.2,max:9.0};
function seasonNote(){
 let ref;if(S.mode==='irl')ref=C.inCounty?thr():48;else if(S.mode==='bzh')ref=req(myT())+8;else ref=50;
 const n=NOTE.base+(S.niveau-ref)/NOTE.div+C.mok*NOTE.mok-C.mko*NOTE.mko+(S.forme-60)/90+rf(-0.4,0.4)+(starter()?0:-0.3);
 return Math.round(clamp(n,3.5,NOTE.max)*10)/10;
}
var WMULT={arc:4,move:4};
EVENTS.forEach(e=>{if(e.arc)e.w=(e.w||1)*WMULT.arc;if(['bzmove','mercato10','offer'].includes(e.id))e.w=(e.w||1)*WMULT.move;});
{const e=EVENTS.find(x=>x.id==='mercato10');if(e){const w0=e.when;e.when=()=>S.mode==='bzh'&&S.bz.teams&&S.age>=18&&S.age<=33&&(!S.flags.merc||S.year-S.flags.merc>=2);}}
/* ---- Suites d'histoires génériques (échos d'anciens choix), comme les « Suite · » de Destiny Eleven ---- */
var ECHO_P=0.25;
const ECHO_TXT={
 club:[l=>`Ton choix de ${l.y} (« ${l.l} ») t'a valu le respect du vestiaire. Le coach te demande d'en remettre une couche, devant tout le monde.`,l=>`« ${l.l} », en ${l.y}. Le coach ne l'a pas oublié, et ça se sent dans le temps de jeu.`],
 media:[l=>`Ta sortie de ${l.y} (« ${l.l} ») a fait le tour des réseaux. Un journaliste veut en reparler, caméra allumée.`,l=>`On te ressort ta sortie de ${l.y} (« ${l.l} »). La vidéo tourne de nouveau, avec des commentaires moins sympas.`],
 life:[l=>`Ce que tu as décidé en ${l.y} (« ${l.l} ») porte enfin ses fruits. Il faut maintenant faire un choix pour la suite.`,l=>`Ta décision de ${l.y} (« ${l.l} ») te rattrape. Tes proches te le font remarquer, gentiment mais fermement.`],
 sel:[l=>`Le sélectionneur se souvient de ${l.y} (« ${l.l} »). Il pense à toi pour un rôle plus important.`,l=>`Le staff de la sélection n'a pas digéré ${l.y} (« ${l.l} »). Ton nom circule moins.`],
 match:[l=>`Ton geste de ${l.y} (« ${l.l} ») est resté dans les mémoires. Même adversaire, même situation : on attend de voir si tu recommences.`,l=>`Même adversaire qu'en ${l.y}. Ils se souviennent de « ${l.l} », et ils te le font payer dès le coup d'envoi.`],
 job:[l=>`Au boulot, on reparle de ton choix de ${l.y} (« ${l.l} »). Une opportunité se présente.`,l=>`Ton choix de ${l.y} (« ${l.l} ») a laissé des traces au boulot. Ton responsable veut une explication.`]};
const ECAT={club:'club',media:'media',life:'life',love:'life',sel:'sel',match:'match',job:'job',vest:'club',fans:'media',coach:'club',prep:'club',hyg:'life',move:'club',easter:'sel'};
function echoPush(c,good){if(!S||S.age<17||!S.evCat)return;const cat=ECAT[S.evCat];if(!cat)return;S.echo=S.echo||[];if(S.echo.length>=3||!chance(ECHO_P))return;S.echo.push({y:S.year,due:S.year+ri(1,3),cat,l:String(c.l).replace(/<[^>]+>/g,'').slice(0,60),good,tag:c.tag||null});}
const EV_ECHO={id:'echo',m:'any',w:8,cat:'club',arc:()=>S.curEcho?`ton choix de ${S.curEcho.y}`:null,when:()=>S.echo&&S.echo.some(e=>e.due<=S.year)&&(!S.flags.echoY||S.year-S.flags.echoY>=1),
 t:()=>{const i=S.echo.findIndex(e=>e.due<=S.year);const e=S.curEcho=S.echo.splice(i,1)[0];S.flags.echoY=S.year;return ECHO_TXT[e.cat][e.good?0:1](e);},
 c:()=>{const e=S.curEcho;return [
  {l:e.good?'Assumer et recommencer':'Assumer, sans rien changer',tag:e.tag,f:()=>{if(ch(e.good?0.55:0.4,e.tag)){fx(e.good?{rep:4,coach:3}:{men:2,rep:2});return e.good?'Ça marche encore. Ton nom revient dans toutes les conversations.':'Tu tiens bon. À la longue, on finit par te donner raison.';}fx(e.good?{rep:-3,moral:-3}:{coach:-5,moral:-4});return e.good?'La deuxième fois, la magie n\'opère plus. On te reproche d\'en faire trop.':'Tu t\'entêtes, et ça coûte cher. Personne n\'a envie de te suivre cette fois.';}},
  {l:e.good?'Passer à autre chose':'Faire amende honorable',tag:null,f:()=>{if(ch(0.55)){fx(e.good?{vest:3}:{coach:4,vest:2});return e.good?'Tu tournes la page proprement. Le groupe apprécie ta modestie.':'Tes excuses sonnent juste. L\'affaire est close.';}fx({moral:-3});return e.good?'On te trouve distant·e. Certains pensent que tu as pris la grosse tête.':'Tes excuses passent mal. On y voit surtout un calcul.';}}];}};
EVENTS.push(EV_ECHO);
{const _ch=choose;choose=function(i){const c=S.evChoices[i];_ch(i);if(S.evId==='echo')return;const dj=D.join('');const up=(dj.match(/class="up"/g)||[]).length,dn=(dj.match(/class="dn"/g)||[]).length;echoPush(c,up>=dn);};}
function momBonus(){if(!S)return 0;let b=clamp((S.traj||0)/4,-1,1)*0.03;if(S.age<=23&&(S.traj||0)>0.5&&S.mode==='bzh'&&S.bz.teams&&myT()&&myT().div>=2)b+=0.03;return b;}

/* Totems des clubs : dessins vectoriels originaux, style écusson sportif (aplats + contour), viewBox 0 0 100 100. */
const TO='#1b1a19',TSW=3;
const _st=`stroke="${TO}" stroke-width="${TSW}" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${_st} ${extra}/>`;
const PN=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const LN=(d,w=2.2,c=TO)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const MIR=s=>`${s}<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
const CI=(x,y,r,fill,stroke=true)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${stroke?_st:''}/>`;
const EL=(x,y,rx,ry,fill,rot=0,stroke=true)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''} ${stroke?_st:''}/>`;
function spikes(cx,cy,n,r1,r2,rot=0){let d='';for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=(i/(n*2))*Math.PI*2+rot;d+=(i?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1);}return d+'Z';}
const TOTEM={
 lion:()=>P(spikes(50,54,16,47,36,-Math.PI/2),'#b4521b')+CI(50,54,35,'#d9782a',false)+MIR(CI(30,25,7.5,'#f2b53a')+CI(30,25,3.5,'#8a4a1c',false))
  +MIR(P('M50 24 C37 24 30 33 28 44 C26 58 32 72 42 80 L50 84 Z','#f2b53a'))+PN('M49 25 L51 25 L51 83 L49 83 Z','#f2b53a')
  +MIR(P('M32 47 Q38 41 45 47 Q38 51 32 47 Z','#ffd36b')+CI(39,47.2,2.6,TO,false)+LN('M29 42 Q37 37 46 43',3))
  +MIR(EL(43,67,8.5,7.5,'#fbe7b5'))+EL(50,77,7,4.5,'#fbe7b5')+P('M42 58 Q50 55 58 58 Q55 65 50 67 Q45 65 42 58 Z','#4a2c17')+LN('M50 67 L50 71 M50 71 Q45 76 40 73 M50 71 Q55 76 60 73'),
 loup:()=>MIR(P('M50 31 L40 28 L23 5 L17 36 L8 51 L15 55 L10 64 L25 74 L38 87 L50 93 Z','#8d97a5')+P('M38 29 L25 13 L22 34 Z','#4b5462')+P('M50 56 L42 56 L29 66 L28 72 L39 86 L50 92 Z','#e3e7ec')+P('M29 48 Q36 42 44 48 Q36 52 29 48 Z','#f2c14e')+CI(37,48.2,2.4,TO,false)+LN('M27 43 L45 47',3))
  +PN('M50 31 L45 35 L50 54 L55 35 Z','#5c6574')+P('M43 69 Q50 65 57 69 Q54 76 50 77 Q46 76 43 69 Z',TO)+LN('M50 77 L50 82 M50 82 Q45 86 41 83 M50 82 Q55 86 59 83'),
 renard:()=>MIR(P('M50 34 L41 32 L27 5 L17 38 L3 57 L22 63 L38 81 L50 91 Z','#e8732a')+P('M39 33 L28 13 L22 38 Z','#3a2a20')+P('M3 57 L22 63 L38 81 L50 91 L50 68 L33 62 Z','#ffffff')+P('M29 47 Q36 42 43 48 Q36 51 29 47 Z','#f5b52a')+PN('M35.8 44.5 L37.2 44.5 L37.2 50.5 L35.8 50.5 Z',TO)+LN('M27 42 L44 46',2.6))
  +EL(50,88,5,3.6,TO),
 chouette:()=>MIR(P('M26 30 L17 7 L37 22 Z','#6b4329'))+EL(50,57,31,37,'#8a5a3c')+MIR(EL(22,62,9,22,'#6b4329',10))+EL(50,77,19,14,'#ead2a4')
  +LN('M40 72 l3 3 l3 -3 M50 72 l3 3 l3 -3 M44 80 l3 3 l3 -3 M54 80 l3 3 l3 -3',1.8,'#8a5a3c')
  +MIR(CI(37,43,16.5,'#f2e2bd')+CI(37,43,10,'#f39c12')+CI(37,43,5,TO,false)+CI(34.5,40.5,1.8,'#fff',false))+P('M45 51 L55 51 L50 63 Z','#e3a21b')+MIR(P('M38 92 l-4 6 l6 -2 l2 4 l2 -6 Z','#e3a21b')),
 abeille:()=>EL(56,24,15,22,'#e6f5ff',-25,true).replace('fill="#e6f5ff"','fill="#e6f5ff" fill-opacity=".9"')+EL(70,30,12,18,'#e6f5ff',18,true).replace('fill="#e6f5ff"','fill="#e6f5ff" fill-opacity=".9"')
  +`<defs><clipPath id="abd"><ellipse cx="62" cy="62" rx="27" ry="21"/></clipPath></defs>`+P('M87 60 L99 57 L87 67 Z',TO)
  +EL(62,62,27,21,'#f6c700')+`<g clip-path="url(#abd)"><rect x="50" y="35" width="7" height="60" fill="${TO}"/><rect x="64" y="35" width="7" height="60" fill="${TO}"/><rect x="78" y="35" width="7" height="60" fill="${TO}"/></g>`+EL(62,62,27,21,'none')
  +CI(35,60,13,'#3a2f1f')+CI(20,55,12,'#2b2620')+EL(15,53,5,6.5,'#ffffff')+CI(14,54,2.6,TO,false)+CI(13,52.5,.9,'#fff',false)+LN('M18 61 Q22 64 26 61',1.8,'#fff')
  +LN('M18 44 Q14 32 8 26',2.4)+CI(8,26,3,TO,false)+LN('M24 44 Q26 32 22 22',2.4)+CI(22,22,3,TO,false)+LN('M32 72 l-4 10 M40 73 l-1 11 M48 78 l2 9',2.6),
 oie:()=>EL(64,106,42,22,'#8a7a66')+LN('M32 92 q6 -4 12 0 q6 -4 12 0 q6 -4 12 0 q6 -4 12 0',2,'#5e5242')
  +P('M52 104 C50 82 58 66 58 50 C58 38 54 30 50 26 L36 28 C41 34 43 42 41 54 C39 68 31 84 30 104 Z','#262422')
  +EL(42,25,18,13.5,'#262422')+P('M26 21 L4 27 L26 33 Z','#3d3a36')+LN('M6 27 L24 27',1.6,'#6b665f')
  +P('M36 28 Q46 25 53 32 Q49 42 41 40 Q34 35 36 28 Z','#ffffff')+CI(34,20,2.8,'#ffffff',false)+CI(34,20,1.5,TO,false),
 elephant:()=>MIR(P('M37 30 C16 17 1 30 3 52 C5 71 20 79 35 70 Z','#9aa3ad')+PN('M33 36 C20 28 10 36 11 52 C12 64 22 70 32 64 Z','#e5a6a9'))
  +P('M50 17 C36 17 28 29 30 46 C31 56 36 62 40 66 L40 71 L60 71 L60 66 C64 62 69 56 70 46 C72 29 64 17 50 17 Z','#a9b2bc')
  +MIR(P('M40 63 C34 69 31 78 33 86 C38 80 41 73 45 68 Z','#fbf6ea'))
  +P('M42 61 C42 76 40 86 46 94 C50 99 59 97 61 90 C62 86 58 84 56 87 C54 89 51 89 50 86 C48 80 58 74 58 61 Z','#a9b2bc')+LN('M44 74 h8 M43 80 h8 M45 86 h6',1.6,'#6f7882')
  +MIR(CI(40,44,3.2,TO,false)+CI(39,43,1,'#fff',false)+LN('M35 38 Q40 35 45 38',2.4))+PN('M46 22 Q50 20 54 22 L52 30 L48 30 Z','#c2cad2'),
 toucan:()=>LN('M22 93 L97 86',6,'#6b4423')+P('M60 29 C76 29 85 45 83 62 C81 78 72 90 62 96 L54 96 C50 86 48 74 50 62 C44 58 42 48 46 40 C50 33 54 29 60 29 Z','#1f1d1b')
  +PN('M66 34 C74 38 78 48 77 58',' none','stroke="#3a3836" stroke-width="3" stroke-linecap="round"')
  +P('M47 44 C50 54 54 60 62 62 C58 70 52 72 50 66 C46 60 44 52 47 44 Z','#fff1b8')
  +P('M48 39 C34 30 15 33 3 46 C16 46 30 51 47 53 Z','#ff9d1a')+PN('M47 46 C32 46 16 46 4 46 C16 47 30 51 47 53 Z','#ff6a00')+P('M3 46 C7 42 12 40 17 40 L15 47 Z','#c8102e')+LN('M47 39 C34 31 16 34 4 45',2)
  +CI(58,40,6.5,'#3fb0e6')+CI(58,40,3.2,TO,false)+CI(57,39,1,'#fff',false)+P('M62 95 l2 -8 l3 8 Z','#ff9d1a'),
 sanglier:()=>MIR(P('M25 30 L11 9 L37 23 Z','#5b3a29')+P('M25 26 L16 13 L33 23 Z','#3a2418'))
  +P('M50 19 C33 19 21 30 19 46 C17 58 23 68 31 75 L69 75 C77 68 83 58 81 46 C79 30 67 19 50 19 Z','#5b3a29')
  +P('M39 21 L43 8 L47 19 L50 4 L53 19 L57 8 L61 21 Z','#2e1d14')
  +MIR(P('M37 72 C28 66 26 55 30 46 C32 57 37 63 43 68 Z','#fbf6ea'))
  +EL(50,72,17,13,'#8a5a44')+EL(50,76,12.5,8.5,'#d9967a')+MIR(EL(45,76,2.4,3.2,'#3a2418',0,false))
  +MIR(P('M31 44 L45 49 L34 51 Z','#f2c14e')+CI(37,48.5,1.8,TO,false)+LN('M28 40 L47 46',3.4)),
 goeland:()=>P('M58 50 C66 31 80 19 97 16 C85 27 75 39 67 55 Z','#aeb8c2')+P('M97 16 C92 20 88 24 84 28 L90 26 Z',TO)
  +EL(52,57,23,10.5,'#ffffff')+P('M72 56 L90 51 L85 63 Z','#ffffff')+CI(31,51,9.5,'#ffffff')
  +P('M44 51 C40 30 30 13 13 9 C25 22 33 37 37 53 Z','#c3ccd5')+P('M13 9 C17 13 21 17 25 22 L19 21 Z',TO)
  +P('M22 50 L8 53 L22 56 Z','#f6c700')+CI(13,54,1.3,'#d6322d',false)+CI(29,48.5,1.8,TO,false)+LN('M40 62 l-2 6 M46 63 l1 6',2),
 belier:()=>MIR(CI(23,41,20,'#b08455')+CI(23,43,12,'#8a6438')+CI(24,44,5.5,'#c89a66')+LN('M8 34 Q14 28 22 28 M6 46 Q8 56 16 60',1.8,'#6e4c28'))
  +P('M50 26 C40 26 34 34 34 46 C34 60 40 74 46 82 C48 85 52 85 54 82 C60 74 66 60 66 46 C66 34 60 26 50 26 Z','#ead8b4')
  +CI(40,26,8.5,'#f6eedb')+CI(60,26,8.5,'#f6eedb')+CI(50,21,9.5,'#f6eedb')+CI(50,30,7,'#f6eedb')
  +P('M44 75 Q50 71 56 75 Q53 82 50 82 Q47 82 44 75 Z','#c79a73')+MIR(P('M38 48 Q42 45 46 48 Q42 50 38 48 Z','#ffffff')+PN('M41 46.3 h2 v3.4 h-2 Z',TO)),
 griffon:()=>P('M64 20 L76 3 L76 23 Z','#b07d22')+P('M73 23 L91 10 L85 29 Z','#b07d22')
  +P('M70 20 C52 13 34 21 26 33 L24 46 C26 56 34 64 44 66 L42 84 L56 96 L66 84 L73 96 L80 80 L91 86 L87 66 C95 52 91 30 70 20 Z','#d9a43a')
  +LN('M50 70 q6 6 12 0 q6 6 12 0 M48 80 q6 6 12 0 q6 6 12 0',2,'#9c6d1c')
  +P('M29 31 C19 29 8 33 3 44 C8 42 12 42 16 44 C14 48 16 52 21 52 C23 46 27 42 33 42 Z','#f6c700')+LN('M16 44 C20 42 24 40 30 40',1.6,'#b08a00')
  +P('M37 34 Q46 27 55 34 Q46 38 37 34 Z','#fff3c0')+CI(46,33.5,2.8,TO,false)+P('M33 29 L60 26 L53 31 Z',TO),
 castor:()=>MIR(CI(29,26,7.5,'#7a4d24')+CI(29,26,3.4,'#4a2e14',false))
  +P('M50 19 C32 19 21 33 21 50 C21 68 33 83 50 83 C67 83 79 68 79 50 C79 33 68 19 50 19 Z','#8b5a2b')
  +MIR(LN('M22 46 l-6 -2 M22 52 l-7 1',2,'#5e3b19'))
  +P('M44 70 h12 v13 a2.5 2.5 0 0 1 -2.5 2.5 h-7 a2.5 2.5 0 0 1 -2.5 -2.5 Z','#f0c27a')+LN('M50 70 v15',1.6)
  +MIR(EL(42.5,62,10.5,9,'#c49a6c'))+EL(50,54,7.5,5.5,'#2b1a10')+CI(48,52.5,1.4,'#fff',false)
  +MIR(CI(38,41,3.8,TO,false)+CI(37,40,1.2,'#fff',false)+LN('M24 63 l-12 -2 M25 67 l-12 3',1.4,'#2b1a10')),
 chwibu:()=>MIR(EL(30,38,27,9.5,'#e8f4ff',-35).replace('fill="#e8f4ff"','fill="#e8f4ff" fill-opacity=".85"')+LN('M47 44 L16 22 M36 33 L26 36 M30 28 L22 30',1.2,'#7aa3c2'))
  +MIR(LN('M44 46 L30 44 L22 52 M44 54 L28 58 L22 70 M46 62 L34 72 L32 86',2.4))
  +`<defs><clipPath id="abm"><ellipse cx="50" cy="70" rx="8" ry="21"/></clipPath></defs>`+EL(50,70,8,21,'#20302a')+`<g clip-path="url(#abm)"><rect x="40" y="58" width="20" height="4" fill="#f6c700"/><rect x="40" y="68" width="20" height="4" fill="#f6c700"/><rect x="40" y="78" width="20" height="4" fill="#f6c700"/></g>`+EL(50,70,8,21,'none')
  +EL(50,45,10,11,'#2b3d35')+CI(50,28,8.5,'#20302a')+MIR(CI(45,26,4.2,'#e8392b')+CI(44,25,1.2,'#fff',false))
  +MIR(LN('M47 20 Q42 10 34 6',1.8)+LN('M42 13 l-3 -2 M39 10 l-2 -3',1.2)),
 dragon:()=>P('M66 22 L80 2 L74 25 Z','#f2e3c0')+P('M78 26 L98 14 L87 33 Z','#f2e3c0')
  +P('M86 40 L97 44 L90 52 L98 58 L90 64 L97 72 L88 74 Z','#8e0b20')
  +P('M84 30 C70 18 50 18 36 26 L14 30 C8 32 6 38 10 42 L30 44 L13 50 C10 56 14 60 20 58 L40 56 C46 64 56 70 68 70 L74 92 L86 76 L94 86 L94 60 C98 48 94 38 84 30 Z','#c8102e')
  +PN('M30 44 L13 50 C10 56 14 60 20 58 L40 56 Z','#8e0b20')+P('M16 44 l3 4 l3 -4 l3 4 l3 -4 l3 4 l3 -4 Z','#ffffff')
  +P('M51 30 Q59 23 67 31 Q59 35 51 30 Z','#f6c700')+PN('M58.2 26.5 h1.8 v7 h-1.8 Z',TO)+P('M46 27 L70 24 L64 29 Z',TO)+CI(15,34,1.6,TO,false)
  +LN('M58 46 q4 6 10 6 M64 56 q5 4 12 3',2,'#8e0b20')
};
TOTEM.louplion=()=>`<g transform="translate(-2 14) scale(.6)">${TOTEM.loup()}</g><g transform="translate(42 14) scale(.6)">${TOTEM.lion()}</g>`;
TOTEM.toucanbee=()=>`<g transform="translate(-4 8) scale(.82)">${TOTEM.toucan()}</g><g transform="translate(58 2) scale(.42)">${TOTEM.abeille()}</g>`;
/* compat : ancienne signature (f,k,a) -> dessin en couleurs naturelles */
const TOTEM_SVG={};for(const k in TOTEM)TOTEM_SVG[k]=()=>TOTEM[k]();
