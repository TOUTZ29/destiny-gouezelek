/* ================= v10 ================= */
document.head.insertAdjacentHTML('beforeend',`<style>
.crestopt{display:flex!important;flex-direction:column;align-items:center;text-align:center!important;padding:12px 8px!important}
.crestopt svg{margin-bottom:6px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35))}
.crestopt b{font-size:14px!important}.crestopt span{font-size:11.5px!important}
.crest-in{vertical-align:-3px;margin-right:4px}
.shareimg{width:100%;border-radius:14px;display:block;margin:0 0 10px;box-shadow:0 10px 30px rgba(0,0,0,.4)}
</style>`);

/* ---------- 1. Plus de noms et prénoms ---------- */
(function(){
 const add=(a,b)=>b.forEach(x=>{if(!a.includes(x))a.push(x);});
 add(NAMES.bzh.m,['Tudual','Alan','Arzhur','Corentin','Denez','Efflam','Elouan','Ewen','Fañch','Gaël','Gildas','Glenn','Gurvan','Hervé','Hoel','Iwan','Jakez','Kilian','Konan','Lomig','Loeiz','Mathurin','Morvan','Nolan','Paol','Pierrick','Ronan','Sten','Tangi','Titouan','Tristan','Yannick','Yves','Kévin','Mathis','Lucas','Thomas','Julien','Baptiste','Quentin','Florian','Hugo','Antoine','Simon','Alexis','Clément','Romain','Jérémy','Nicolas','Gwilherm','Kaourantin','Maodez','Padrig','Tugdual','Even','Herlé','Jos','Mikael','Aurélien','Benoît','Damien','Fabrice','Guillaume','Jonathan','Ludovic','Maxime','Olivier','Pierre-Yves','Sébastien','Valentin','Cian','Niall','Seán']);
 add(NAMES.bzh.f,['Aela','Awen','Bleuenn','Clervie','Elouane','Gaïd','Gwenaëlle','Jeanne','Juliette','Klervi','Léna','Louise','Maïwenn','Manon','Marine','Mona','Nina','Noémie','Océane','Pauline','Sterenn','Tifenn','Youna','Zoé','Camille','Laura','Chloé','Léa','Emma','Inès','Lisa','Maud','Solenn','Anna','Héloïse','Alice','Lou','Margaux','Clémence','Élise','Fanny','Perrine','Typhaine','Mélanie','Aurélie','Sarah','Annaig','Bettan','Ewa','Gwenaig','Lena','Loeiza','Maela','Mari','Nolwen','Rozenn','Soazig','Tiphaine','Yuna','Aoife','Siobhán','Caroline','Justine','Lucie','Morwenna']);
 add(NAMES.bzh.s,['Le Floch','Le Corre','Le Gac','Le Guen','Le Moal','Le Du','Le Bris','Le Hir','Le Coz','Le Saux','Le Borgne','Le Cam','Le Bot','Le Dantec','Le Gléau','Le Pape','Le Berre','Le Lay','Le Men','Le Page','Le Grand','Le Calvez','Le Quellec','Le Fur','Le Tallec','Le Duff','Morvan','Tanguy','Caradec','Riou','Guillou','Cadiou','Bodénès','Ollivier','Hamon','Jézéquel','Kerhervé','Kermarrec','Le Moigne','Gourmelon','Bescond','Berthou','Guégan','Nédélec','Salaün','Toullec','Mével','Pennec','Rolland','Robin','Perrot','Garnier','Rio','Évenou','Moysan','Tréguer','Le Nours','Bourhis','Inizan','Kerneis','Madec','Quiniou','Créac\'h','Le Scouarnec','Pichon','Thomas','Martin','Bernard','Simon','Lemoine','Gicquel','Le Nevez','Lozac\'h','Merrien','Cornic','Daniel','Le Goaziou','Pérennès','Kerjean','Le Strat','Danielou','O\'Neill','Murphy','Kelly']);
 add(NAMES.irl.m,['Shane','Kevin','Liam','Michael','Patrick','James','Aidan','Brian','Colm','Dara','Declan','Dónal','Éamon','Fergal','Gearóid','Kieran','Killian','Mícheál','Odhrán','Paddy','Rory','Ruairí','Shay','Stephen','Tomás','Barry','Cathal','Daithí','Enda','Lorcan','Mark','Ultan','Peadar','Caolán','Senan','Jack','Ryan','Dylan','Evan','Cormac']);
 add(NAMES.irl.f,['Aisling','Caoimhe','Clíona','Deirdre','Eimear','Emer','Fiadh','Laoise','Máire','Muireann','Nóra','Rachel','Sorcha','Úna','Ailbhe','Bríd','Dearbhla','Éabha','Grace','Hannah','Lauren','Lorna','Molly','Neasa','Orlaith','Sadhbh','Sarah','Shauna','Tara','Kate','Ciara','Aoibheann','Roisín','Megan','Leah']);
 add(NAMES.irl.s,['Brennan','Burke','Carroll','Clarke','Connolly','Cullen','Daly','Dunne','Farrell','Flanagan','Flynn','Healy','Hughes','Kavanagh','Keane','Kennedy','Maguire','McGrath','McLoughlin','Moran','Mulligan','Nolan','O\'Connor','O\'Donnell','O\'Mahony','O\'Neill','O\'Shea','O\'Sullivan','Power','Reilly','Sheridan','Sweeney','Whelan','Ó Sé','Mac Aodha','Hennessy','Coughlan','Dempsey','Fahy','Geraghty','Horan','McHugh','Ó Ceallaigh','Tierney']);
 const rr=mulberry(1029384),r=a=>a[Math.floor(rr()*a.length)];
 for(const g of ['m','f'])for(let i=0;i<60;i++){const n=r(NAMES.bzh[g])+' '+r(NAMES.bzh.s);if(!BZ_MATES[g].includes(n))BZ_MATES[g].push(n);}
})();

/* ---------- 2. Scores réalistes selon la durée des matchs ---------- */
let GMIN=null;
function gameMin(){if(GMIN)return GMIN;if(typeof T!=='undefined'&&T){if(T.opps)return 20;if(T.name)return /World/.test(T.name)?20:30;}return S&&S.mode==='irl'?70:60;}
function durTxt(){const m=gameMin();return m===20?'2 × 10 min':m===30?'2 × 15 min':m===70?'2 × 35 min · 15 contre 15':'2 × 30 min · 9 contre 9';}
function gaa(p){const f=Math.pow(gameMin()/60,0.8);return [poisson(clamp((1.2+(p-50)/30)*f,0.1,4)),poisson(clamp((8.5+(p-50)/4)*f,1,22))];}
function runQ(){while(C.q.length){const f=C.q.shift();GMIN=f===stBzCup?20:null;const r=f();GMIN=null;if(r&&r.tourney){T=r.tourney;tourIntro();return;}if(r&&r.cup){T=r.cup;cupPre();return;}if(r&&r.moment){showMoment(r.moment);return;}}endSeason();}
function matchTimeline(sa,sb,oname,mine){
 const dur=gameMin(),mn=()=>ri(1,dur-1);const ev=[];const mates=BZ_MATES[S.gender];let myG=mine.g,myP=mine.p;
 for(let i=0;i<sa[0];i++){const me=myG>0;if(me)myG--;ev.push({m:mn(),h:me,t:me?`⚽ But de ${esc(S.name)} !`:`⚽ But de ${pick(mates)}`});}
 for(let i=0;i<Math.min(myP,sa[1]);i++)ev.push({m:mn(),h:1,t:`⚪ Point de ${esc(S.name)}`});
 for(let i=0;i<sb[0];i++)ev.push({m:mn(),t:`🥅 But encaissé, ${esc(oppPlayer(oname))}`});
 if(chance(0.5))ev.push({m:mn(),t:pick(['🟨 Carton jaune','Poteau !',`⬛ Carton noir : ${dur<=30?'cinq':'dix'} minutes à 8`,'Sauvetage sur la ligne !','Mark spectaculaire au milieu'])});
 return ev.sort((a,b)=>a.m-b.m).map(e=>`<li><span class="mut">${e.m}'</span> ${e.h?`<b style="color:var(--acc)">${e.t}</b>`:e.t}</li>`).join('');
}
function matchChoice(kick,next){
 const g=POSd().grp;S.mrec=S.mrec||[];let pool=MATCHC.filter(x=>(x.g==='any'||x.g.includes(g))&&!S.mrec.includes(x.k));if(!pool.length){S.mrec=[];pool=MATCHC.filter(x=>x.g==='any'||x.g.includes(g));}
 const s=pick(pool);S.mrec=[s.k,...S.mrec].slice(0,16);const opts=shuffle(s.o);MC={s,opts,next,kick};const cx={opp:(T&&T.opp&&T.opp.n)||(T&&T.opps&&T.opps[T.r].n)||(T&&T.g&&T.g[T.k+1]&&T.g[T.k+1].n)||'l\'adversaire',star:T&&T.g?oppPlayer((T.opp&&T.opp.n)||(T.g[T.k+1]||{}).n):pick(STARS_BZ)};const txt=typeof s.t==='function'?s.t(cx):s.t;
 const dur=gameMin();
 show(header()+`<div class="card ev bzh"><div class="kick">${kick}</div><div class="ttl" style="font-size:18px">⏱️ ${s.min||ri(2,dur-1)+"'"}</div><p>${txt}</p>${opts.map((o,i)=>`<button class="opt" onclick="matchPick(${i})"><span class="tg ${tagCls(o.tag)}">${o.tag}</span><b>${o.l}</b></button>`).join('')}</div>`);
}
function showMoment(m){
 MOMC={m,opts:momentOpts()};C.moments=(C.moments||0)+1;
 const P=POSd();const dur=gameMin();const min=dur<=30?ri(dur-7,dur-1):dur===70?ri(55,68):ri(46,58);
 const scs=Object.values(SCEN).filter(x=>x.grp.includes(P.grp));let scen=null;
 if(scs.length&&chance(0.65)){scen=pick(scs);MOMC.opts=shuffle(scen.opts).slice(0,4);}
 const julie=S.gender==='f'&&!S.flags.lecogRet&&m.bzh&&/France/.test(m.title)&&['att','mid'].includes(P.grp)&&chance(0.6);if(julie)MOMC.opts=shuffle([JLC[0],JLC[1],...MOMC.opts.slice(0,2)]);
 const sit=m.final?pick(['Égalité','Un point de retard','Deux points de retard','Un point d\'avance à tenir']):pick(['Égalité','Un point de retard','Un point d\'avance','Match serré']);
 const act={att:'Le ballon arrive dans tes mains à 35 mètres des perches.',def:'Leur meilleur attaquant fonce droit sur toi.',mid:'Le ballon tombe dans ta zone, en plein cœur du jeu.',gk:'Tout se joue sur toi.'}[P.grp];
 const crowd=m.bzh?'Les drapeaux gwenn ha du flottent partout. ':m.final?'La tribune retient son souffle. ':'';
 show(header()+`<div class="card ev ${m.bzh?'bzh':'moment'}"><div class="kick">🎯 Moment décisif</div><div class="ttl">${esc(m.title)}</div><p>${crowd}${esc(m.place)}, ${min}e minute. ${sit}. ${julie?'Tu files vers le but. Devant toi, la légendaire défenseuse de l\'équipe de France, Julie Le Cog, s\'oppose. Crochet pour l\'effacer ou passe en retrait ?':scen?scen.txt:act}</p>
 ${MOMC.opts.map((o,i)=>`<button class="opt" onclick="momentPick(${i})"><span class="tg ${tagCls(o.tag)}">${o.tag}</span><b>${o.l}</b></button>`).join('')}</div>`);
}
function tourPre(){
 const t=T,o=curOpp();const sp=selPow();const wc=Math.round(clamp(logi((sp-o.s)/9),0.03,0.97)*100);const st=selStarter();
 const stage=t.stage==='g'?`Phase de groupes · Journée ${t.k+1}`:t.stage==='s'?'Demi-finale':'Finale';t.kick=`🧥 ${esc(t.name)} · ${stage}`;
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${stage}</div><p class="mut" style="text-align:center">🏟️ ${esc(t.place)} · ⏱️ ${durTxt()}</p>
 <div class="row" style="align-items:center;text-align:center;margin:8px 0"><div style="flex:1"><b>🏴 Bretagne</b><div class="stars">${sStars(sp)}</div></div><div class="mut">contre</div><div style="flex:1"><b>${esc(o.n)}</b><div class="stars">${sStars(o.s)}</div></div></div>
 <p style="text-align:center;font-size:18px">Tes chances de gagner : <b>${wc} %</b></p>${t.stage==='g'?grpTable():''}
 <p class="mut" style="text-align:center">${st?"⭐ Titulaire au coup d'envoi.":"🪑 Sur le banc au coup d'envoi, avec de bonnes chances d'entrer."}<br>Ton apport : +${Math.max(0.1,(S.niveau-65)*0.12).toFixed(1)} pt</p>
 <button class="btn" onclick="${t.stage==='f'?'tourFinal()':(t.stage==='s'||t.k===2)?'matchChoice(T.kick,b=>tourPlay(b))':'tourPlay(0)'}">${t.stage==='f'?'Jouer la finale':'Jouer le match'}</button></div>`);
}
function cupPre(){
 const c=T,o=c.opps[c.r];const p=tPow(c.me,c.plays);const wc=Math.round(clamp(logi((p-o.str)/9),0.03,0.97)*100);const kick=c.kick=`🏆 Coupe de Bretagne ${S.year} · ${CUPR[c.r]}`;
 show(header()+`<div class="card ev"><div class="kick">${kick}</div><p class="mut" style="text-align:center">${c.r===2?`🏟️ ${esc(c.place)} · `:''}⏱️ ${durTxt()}</p>
 <div class="row" style="align-items:center;text-align:center;margin:8px 0"><div style="flex:1">${crestSVG(c.me.club,30)}<br><b>${esc(c.me.n)}</b><div class="stars">${sStars(p)}</div></div><div class="mut">contre</div><div style="flex:1">${crestSVG(o.club,30)}<br><b>${esc(o.n)}</b><div class="stars">${sStars(o.str)}</div></div></div>
 <p style="text-align:center;font-size:18px">Tes chances de passer : <b>${wc} %</b></p><p class="mut" style="text-align:center">${S.status==='T'?'⭐ Titulaire.':'🪑 Sur le banc, prêt·e à entrer.'}</p>
 <button class="btn" onclick="matchChoice(T.kick,b=>cupPlay(b))">${c.r===2?'Jouer la finale':'Jouer le match'}</button></div>`);
}

/* ---------- 3. Couleurs et blasons des clubs ---------- */
// Couleurs indicatives : à corriger club par club si besoin (une seule table à modifier).
const CLUBCOL={'Rennes':['#d62828','#111111'],'Nantes':['#f2c14e','#1f7a3a'],'Lorient':['#f97316','#111111'],'Vannes':['#ffffff','#d62828'],'Liffré':['#1d4ed8','#ffffff'],'Brest':['#d62828','#ffffff'],'St-Coulomb':['#1d4ed8','#f2c14e'],'Kerne':['#f2c14e','#111111'],'St-Brieuc':['#ffffff','#1d4ed8'],'Guérande':['#7b1e3b','#ffffff'],'Rostrenen':['#f2c14e','#111111'],'Plouër-Redon':['#1f7a3a','#ffffff'],'Plouër':['#1f7a3a','#ffffff'],'Menez Are':['#f2c14e','#111111'],'Breizh-Izel':['#111111','#ffffff'],'Chouettes Gallèses':['#6b2c91','#ffffff'],"Touc'n'Bee":['#f2c14e','#111111'],'Dragons':['#d62828','#f2c14e']};
const CLUBABR={'Rennes':'REN','Nantes':'NAN','Lorient':'LOR','Vannes':'GWE','Liffré':'LIF','Brest':'BRE','St-Coulomb':'STC','Kerne':'KER','St-Brieuc':'SBR','Guérande':'GUE','Rostrenen':'ROS','Plouër-Redon':'PLR','Plouër':'PLR','Menez Are':'CMA','Breizh-Izel':'BZI','Chouettes Gallèses':'CHG',"Touc'n'Bee":'TNB','Dragons':'DRT'};
const CLUBDISP={'Menez Are':"C'hwibu Menez Are",'Dragons':'Dragons du Trégor'};
const clubCol=c=>CLUBCOL[c]||['#f2c14e','#111111'];
const clubAbbr=c=>CLUBABR[c]||String(c).replace(/[^A-Za-zÀ-ÿ]/g,'').slice(0,3).toUpperCase();
const clubDisp=c=>CLUBDISP[c]||c;
const lum=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*0.299+((n>>8)&255)*0.587+(n&255)*0.114)/255;};
const SHIELD='M3 3h34v18c0 12-8 19-17 22C11 40 3 33 3 21z';
function crestPat(k,b){return [`<rect x="20" y="0" width="20" height="46" fill="${b}"/>`,[5,15,25,35].map(x=>`<rect x="${x}" y="0" width="5" height="46" fill="${b}"/>`).join(''),`<path d="M0 14L20 26L40 14V22L20 34L0 22Z" fill="${b}"/>`,`<rect x="0" y="0" width="40" height="13" fill="${b}"/><rect x="0" y="15" width="40" height="2" fill="${b}"/>`][k];}
function crestSVG(club,sz,cols,abbr){const [a,b]=cols||clubCol(club);const k=hashStr(String(club))%4;const id='cp'+Math.floor(Math.random()*1e9);const ab=abbr||clubAbbr(club);const tc=lum(a)>0.6?'#111':'#fff';const sc=tc==='#111'?'rgba(255,255,255,.7)':'rgba(0,0,0,.6)';
 return `<svg class="crest" viewBox="0 0 40 46" width="${sz}" height="${Math.round(sz*1.15)}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><path d="${SHIELD}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="46" fill="${a}"/>${crestPat(k,b)}</g><path d="${SHIELD}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6"/><text x="20" y="27" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="${ab.length>3?9:11}" fill="${tc}" stroke="${sc}" stroke-width="2.4" paint-order="stroke">${ab}</text></svg>`;}
function renderStep(){
 const st=STEPS[stepIdx];curOpts=st.o();
 let body='';
 if(st.k==='team'&&draft.mode==='irl'){
  PROVS.forEach(p=>{body+=`<div class="prov">${p}</div><div class="grid2">`+curOpts.map((o,i)=>o.prov===p?`<button class="opt crestopt" onclick="pickOpt(${i})">${crestSVG(o.n,34,CTY(o.v).c,o.n.slice(0,3).toUpperCase())}<b>${o.n}</b><span>${o.d}</span></button>`:'').join('')+'</div>';});
 } else if(st.k==='team'){
  body='<div class="grid2">'+curOpts.map((o,i)=>`<button class="opt crestopt" onclick="pickOpt(${i})">${crestSVG(o.v,78)}<b>${esc(clubDisp(o.v))}</b><span>${o.d}</span></button>`).join('')+'</div>';
 } else body='<div>'+curOpts.map((o,i)=>`<button class="opt" onclick="pickOpt(${i})"><b>${o.n}</b><span>${o.d}</span></button>`).join('')+'</div>';
 const hint=st.k==='team'?(draft.mode==='irl'?'<p class="mut">Les étoiles indiquent la force du comté. Grand comté = titres possibles, mais sélection plus dure. En Irlande, on joue à 15 contre 15.</p>':'<p class="mut">Tu commences dans l\'équipe la plus modeste du club, à toi de monter jusqu\'à l\'équipe A… puis en équipe de Bretagne. En Bretagne, on joue à 9 contre 9.</p>'):'';
 show(`<div class="row"><span class="mut">Étape ${stepIdx+1}/${STEPS.length+1}</span><span>${stepIdx>0?'<button class="btn small sec" onclick="stepIdx--;renderStep()">← Retour</button>':'<button class="btn small sec" onclick="home()">Accueil</button>'}</span></div>
 <div class="progress"><i style="width:${(stepIdx/(STEPS.length+1))*100}%"></i></div>
 <h2>${st.t()}</h2>${hint}${body}
 <button class="btn sec" onclick="randomRest()">🎲 Tout aléatoire</button>`);
}
function stripe(){const c=county();let cols;if(S.afl.active)cols=['#0b3d91','#f2c14e'];else if(S.mode==='irl'&&c)cols=c.c;else if(S.mode==='fra')cols=['#0b2a5b','#ffffff','#d62828'];else{const t=S.bz&&S.bz.teams&&myT();const cc=t?clubCol(t.club):['#111','#fff'];cols=[cc[0],cc[1],cc[0],cc[1]];}return `<div class="stripe">${cols.map(x=>`<i style="background:${x}"></i>`).join('')}</div>`;}
function teamLabel(){
 if(S.afl.active)return `🦘 ${CUP().afl} · Melbourne`;
 if(S.mode==='irl')return `${crestSVG(county().n,13,county().c,county().n.slice(0,3).toUpperCase()).replace('class="crest"','class="crest crest-in"')}${esc(S.clubName)} · ${county().n}${S.selected?' · sélection':''}`;
 if(S.mode==='fra')return `Club parisien · Championnat de France`;
 const t=myT();return `${crestSVG(t.club,13).replace('class="crest"','class="crest crest-in"')}${esc(t.n)} · ${divName(t.div)}`;
}

/* ---------- 4. Un seul classement breton : joueur·se de l'année = sélection ---------- */
const BZK0=98,BZK=5,BZ_A=28,BZ_B=60,BZ_DET=90;
function bzPop(){return S.gender==='f'?300:900;}
function bzScore(){let d=0;if(S.mode==='bzh'&&S.bz.teams&&myT()){const t=myT();d=S.gender==='f'?0:t.div===1?2:t.div===2?-2:-5;}
 const nt=S.lastNote==null?0:clamp((S.lastNote-6.5)*3,-4,5);
 return S.niveau+d+(S.status==='T'?1:-2)+nt+clamp(((S.bz.sb||50)-50)/8,-3,3)+(S.bz.caps>=10?1:0)+(C&&C.champ?1.5:0)-Math.max(0,S.age-33)*1.2;}
function bzRank(){return clamp(Math.round(Math.exp((BZK0-bzScore())/BZK)*(S.gender==='f'?0.55:1)),1,bzPop());}
function bzLevel(){if(S.age<20||S.cur.away||S.cur.injured==='full'||S.bz.retired)return null;const r=(S.bz.lastRankY===S.year-1&&S.bz.lastRank)?S.bz.lastRank:bzRank();S.bz.rank=r;S.bz.det=r<=BZ_DET;if(r<=BZ_A)return 'A';if(r<=BZ_B)return 'B';return null;}
function selStarter(){const r=S.bz.rank||bzRank();return S.bz.lvl==='A'?r<=10:r<=BZ_A+12;}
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
  const me=myT();const rank=bzRank();S.bz.lastRank=rank;S.bz.lastRankY=S.year;const pop=bzPop();
  const lbl=G('Joueur breton de l\'année','Joueuse bretonne de l\'année');
  const selTxt=S.bz.retired?' · retraite internationale prise':rank<=BZ_A?(S.age>=19?' · 🧥 dans le groupe Bretagne':' · 🧥 niveau sélection, mais trop jeune'):rank<=BZ_B&&S.age>=19?' · 🧥 niveau Bretagne B':'';
  C.rankTxt=`Classement ${lbl} : ${rank===1?(S.gender==='f'?'🥇 1re':'🥇 1er'):rank<=100?rank+'e':'hors top 100'} sur ~${pop}${selTxt}`;
  if(rank===1){S.aw.poy++;S.rep+=8;C.hl.push(`🥇 ${lbl} !`);}
  if(rank<=9&&(me.div===1||S.gender==='f')){S.aw.teamYear++;S.rep+=3;C.hl.push('⭐ Équipe-type de la saison en Bretagne');}
  if(S.age<=21&&rank<=30&&chance(0.5)){S.aw.ypoy++;S.rep+=3;C.hl.push(`🌟 ${G('Espoir breton de l\'année','Espoir bretonne de l\'année')}`);}
 }
}

/* ---------- 5. Progression : âge + résultats + choix ---------- */
function momBonus(){if(!S)return 0;let b=clamp((S.traj||0)/4,-1,1)*0.07;if(S.age<=23&&(S.traj||0)>0.5&&S.mode==='bzh'&&S.bz.teams&&myT()&&myT().div>=2)b+=0.04;return b;}
function seasonPerf(){if(!C||S.cur.away||S.cur.injured==='full')return 0;let p=0;
 if(C.note!=null)p+=(C.note-6.4)*1.1;
 const tr=C.hl.filter(h=>/^(🏆|🌍|🥇)/.test(h)).length;p+=Math.min(2,tr*0.6);
 if(C.promoted)p+=0.5;if(C.hl.some(h=>/^⬇️ Descente/.test(h)))p-=0.5;
 if(C.caps)p+=0.3;
 try{if(C.obj)p+=C.obj.ok()?0.35:-0.3;}catch(e){}
 p+=clamp(((C.mok||0)-(C.mko||0))*0.25,-0.75,0.75);
 p+=clamp((S.traj||0)*0.25,-0.9,0.9);
 return clamp(p-0.4,-2.5,2.5);}
function grow(){
 const a=S.age,j=jobD();
 if(!S.curve){const t=pick(['precoce','classique','classique','tardif','tardif','fusee','diesel']);S.curve={type:t,peak:{precoce:ri(22,25),classique:ri(26,29),tardif:ri(30,34),fusee:ri(23,26),diesel:ri(31,36)}[t],hold:{precoce:ri(2,6),classique:ri(1,5),tardif:ri(1,4),fusee:ri(0,2),diesel:ri(3,7)}[t],speed:{precoce:1.3,classique:1,tardif:0.8,fusee:1.6,diesel:0.6}[t],fall:{precoce:0.3,classique:0.35,tardif:0.4,fusee:0.55,diesel:0.2}[t],burst:chance(0.35)?ri(20,31):0};}
 const perf=seasonPerf();S.perf=perf;
 const div=(S.mode==='bzh'&&S.bz.teams&&myT())?myT().div:1;
 let drift=clamp((S.traj||0)*0.6+(S.moral-58)/30+(S.discipline-58)/35+(S.forme-68)/45+(S.coach-52)/55+perf*0.2,-5,4.5);
 if(a<=23&&perf>=1&&(div>=2||S.niveau<60)){drift+=rf(0.5,1.5);if(!C.trendMsg){C.hl.push('🚀 '+V(['Tu sur-performes : les clubs de D1 commencent à demander ton nom.','Personne ne t\'attendait à ce niveau. Tu crèves l\'écran.','Ta progression affole les compteurs du club.']));C.trendMsg=1;}}
 if(a>=17){for(const k in S.potA)S.potA[k]=clamp(S.potA[k]+drift*rf(0.3,1),35,96);S.potentiel=clamp(Math.round(Object.values(S.potA).reduce((x,y)=>x+y,0)/4),35,99);
  S.trend=(S.trend||0)*0.5+drift;if(S.trend>=3.5&&!C.trendMsg){C.hl.push('📈 Ta progression dépasse toutes les attentes.');C.trendMsg=1;}else if(S.trend<=-3.5&&!C.trendMsg){C.hl.push('📉 Ta progression marque le pas : les mauvais choix se paient.');C.trendMsg=1;}}
 S.traj=(S.traj||0)*0.35;
 const before={};
 for(const k of ['tec','phy','men','cha']){before[k]=S[k];
  const tg=S.potA[k];let d;
  const cv=S.curve;const pk=cv.peak+(k==='phy'?-2:k==='men'?3:k==='cha'?4:0);const dc=pk+cv.hold;
  if(a<pk){const left=Math.max(1,pk-a);d=(tg-S[k])/left*cv.speed*rf(0.6,1.4)+j.tr*0.5+(has('bosseur')?0.6:0)+(S.discipline-50)/70+(k==='tec'&&has('precoce')&&a<=22?1.2:0)+(cv.burst===a?rf(2,5):0)+perf*0.1*rf(0.6,1.4);}
  else if(a<=dc)d=Math.max(-0.6,(tg-S[k])*0.2)+rf(-1.2,1.2)+j.tr/3+perf*0.15;
  else{d=-(a-dc)*cv.fall*(a>=40?1+(a-40)*0.15:1)*(k==='phy'?1:k==='tec'?0.6:0.3)*(1.3-S.forme/150)+rf(-0.8,0.6);if(d<0&&has('eternel')&&(k==='tec'||k==='men'))d/=2;if(d<0&&k==='phy'&&has('incassable'))d*=0.6;
   const pf=a>=38?0:a>=35?perf*0.5:perf;if(perf>0)d=d*clamp(1-pf*0.2,0.45,1)+pf*0.08;else d=d*(1-perf*0.15)+perf*0.1;}
  if(k==='cha'&&a<=23)d*=0.6;
  if(S.cur.injured==='full'&&k==='phy')d-=3;
  if(C.afl&&k==='phy')d+=1;
  S[k]=clamp(S[k]+d,10,Math.min(99,tg+3+(perf>1.5?1:0)));
 }
 recalc();
 // Quand les résultats sont bons, la note ne s'effondre pas d'une saison à l'autre.
 const old=S.hist.length?S.hist[S.hist.length-1].o:S.niveau;const cap=a<=33?(perf>=0.8?2:perf>=0.2?3:99):a<=36?(perf>=0.8?3:99):99;
 if(old-S.niveau>cap){const f=cap/(old-S.niveau);for(const k in before)if(S[k]<before[k])S[k]=before[k]+(S[k]-before[k])*f;recalc();}
 imprevu(perf);
 S.forme=clamp(S.forme+(75-S.forme)*0.5-(has('fetard')?8:0)-(S.cur.injured==='full'?10:0)-(a>=31?3:0),15,100);
 S.moral=clamp(S.moral+(60-S.moral)*0.3,10,99);
 S.rep=clamp(S.rep+(C.inCounty?1:0)+(has('public')?1:0)+(C.caps?1:0)-(S.rep>40&&!C.inCounty&&!C.caps&&a>24?1:0),0,99);
 S.vest=clamp(S.vest+(has('chambreur')?2:0),0,99);
}
/* ---------- 6. Imprévus et changements secs ---------- */
function bump(ch,txt){const parts=[];for(const k in ch){const v=Math.round(ch[k]);if(!v)continue;if(k==='pot'){for(const a in S.potA)S.potA[a]=clamp(S.potA[a]+v,35,97);S.potentiel=clamp(Math.round(Object.values(S.potA).reduce((x,y)=>x+y,0)/4),35,99);parts.push(`${v>0?'+':''}${v} Potentiel`);continue;}S[k]=clamp(S[k]+v,k==='forme'||k==='moral'?5:10,99);if(LBL[k])parts.push(`${v>0?'+':''}${v} ${LBL[k]}`);}recalc();C.hl.push(`⚡ ${txt}${parts.length?' ('+parts.join(', ')+')':''}`);}
const IMP_UP=[
 {f:()=>bump({tec:ri(3,5)},'Déclic : un nouvel adjoint corrige ta frappe en deux séances.')},
 {f:()=>bump({phy:ri(3,5),forme:8},'Un préparateur physique passé par le rugby te prend sous son aile.')},
 {f:()=>bump({men:ri(3,5)},'Tu commences la sophrologie. Les free kicks décisifs ne te font plus peur.')},
 {when:()=>S.age<=27,f:()=>bump({tec:2,men:2,pot:2},'Stage d\'été dans un club du Kerry : tu reviens transformé·e.')},
 {when:()=>C.promoted,f:()=>bump({cha:3,men:2},'La montée fait de toi un·e leader naturel·le du groupe.')},
 {f:()=>bump({men:3,tec:1},'Le coach te fait essayer un autre poste à l\'entraînement. Tu vois le jeu autrement.')},
 {f:()=>bump({phy:3,forme:10},'Une saison sans la moindre bobo : ton corps te dit merci.')},
 {when:()=>S.age<=24,f:()=>bump({pot:ri(2,4)},'Un recruteur glisse ton nom au staff de la sélection. Tu bosses deux fois plus.')}];
const IMP_DN=[
 {when:()=>S.age>=18,f:()=>{bump({phy:-ri(5,8),forme:-15,pot:-2},'Rupture des ligaments croisés à l\'entraînement. Neuf mois de rééducation.');}},
 {f:()=>bump({men:-3,moral:-10,coach:-8},'Le nouveau coach ne compte pas sur toi. Tu doutes.')},
 {f:()=>bump({phy:-3,forme:-10},'Une entorse mal soignée te traîne toute l\'année.')},
 {f:()=>bump({phy:-2,tec:-2,vie:4},'La vie perso prend le dessus : moins d\'entraînements, moins de jus.')},
 {when:()=>C.hl.some(h=>/^⬇️ Descente/.test(h)),f:()=>bump({men:-3,pot:-2},'La descente t\'a cassé{e} : tu n\'arrives plus à te motiver.')},
 {f:()=>bump({men:-2,phy:-2,boulot:-5},'Gros coup de fatigue au boulot : le gaélique passe au second plan.')},
 {f:()=>bump({tec:-3},'Fracture de la main sur un mark. Tu joues toute la saison avec une attelle.')},
 {when:()=>has('fetard'),f:()=>bump({phy:-3,discipline:-4},'Trop de troisièmes mi-temps. La balance du kiné ne ment pas.')}];
function imprevu(perf){if(S.cur.away||S.afl.active)return;const p=0.11+(S.age<=23?0.04:0)+Math.min(0.06,Math.abs(perf)*0.03);if(!chance(p))return;
 const good=chance(clamp(0.5+perf*0.12+clamp((S.traj||0)*0.05,-0.1,0.1),0.18,0.82));const pool=(good?IMP_UP:IMP_DN).filter(e=>!e.when||e.when());if(pool.length)pick(pool).f();}
function clubShock(prevDiv){if(!S||S.age<17||!C||!chance(0.75))return;const t=S.mode==='bzh'&&S.bz.teams?myT():null;
 const stretch=t?req(t)-S.niveau:0;const up=(t&&prevDiv)?prevDiv-t.div:0;
 const pg=0.55+clamp((S.traj||0)*0.05,-0.12,0.12)+(S.age<=24?0.08:0)+(S.age>=31?-0.08:0)-clamp(stretch*0.02,-0.1,0.15);
 const good=chance(clamp(pg,0.2,0.85));const mag=1+Math.abs(up)*0.6+(t?0:0.4);
 const k=pick(['tec','men','phy']);const v=Math.max(1,Math.round(rf(1.5,3.5)*mag))*(good?1:-1);
 S[k]=clamp(S[k]+v,10,99);S.potA[k]=clamp(S.potA[k]+(good?1:-1)*ri(1,3),35,97);recalc();
 const msg=good?V(!t?['L\'air irlandais te réussit','Le niveau irlandais te tire vers le haut']:up>0?['Le saut de division te transcende','Le niveau au-dessus te tire vers le haut']:['Changement d\'air réussi : tu revis','Nouveau club, nouvelle énergie']):V(!t?['Le choc culturel est rude','Le rythme irlandais te met dans le rouge']:up>0?['La marche est haute : tu prends l\'eau','Trop tôt pour ce niveau ? Tu doutes']:['Tu ne trouves pas tes marques','Le vestiaire ne t\'adopte pas tout de suite']);
 D.push(`<span class="${good?'up':'dn'}">⚡ ${msg} (${v>0?'+':''}${v} ${LBL[k]})</span>`);C.hl.push(`⚡ ${msg}.`);}
function relocateBz(c){const prev=(S.mode==='bzh'&&S.bz.team&&S.bz.teams&&myT())?myT().div:null;S.mode='bzh';S.bz.team=entryTeam(c).n;S.clubName=c;S.clubYears=0;if(c==='Menez Are')S.flags.menez=1;clubShock(prev);}
function moveIreland(k){S.mode='irl';S.county=k;S.clubName=pick(PARISH);S.clubStr=ri(2,4);S.flags.playedIrl=1;S.bz.lvl=null;S.clubYears=0;clubShock(null);}
function choose(i){
 D=[];const c=S.evChoices[i];const txt=c.f();const tm=tagMod(c.tag);arcFlag(S.evId,i,c.l);{const dj=D.join('');{const df=(dj.match(/class="up"/g)||[]).length-(dj.match(/class="dn"/g)||[]).length;S.traj=(S.traj||0)+clamp(df*(df<0?0.45:0.25),-1.5,1);}}
 let tl='';if(tm){const good=tm>0?chance(0.55):chance(0.45);if(tm>0&&good){tl=TEMPS[S.temp].e+' Ton tempérament t\'a porté.';}else if(tm>0)tl='Fidèle à ta nature… mais ça n\'a pas suffi cette fois.';else if(good)tl='Réussi malgré ton tempérament.';else{tl='Ton tempérament a pesé contre toi.';}
  const dj=D.join(''),up=(dj.match(/class="up"/g)||[]).length,dn=(dj.match(/class="dn"/g)||[]).length;const N=S.nat=S.nat||{f:0,fh:0,c:0,ch:0};if(tm>0){N.f++;if(up>=dn)N.fh++;}else{N.c++;if(up>=dn)N.ch++;}
  if(S.age>=17&&chance(0.08)){const pos=up>=dn;const v=ri(2,4)*(pos?1:-1);const k=pick(['tec','men','phy']);S[k]=clamp(S[k]+v,10,99);S.potA[k]=clamp(S.potA[k]+(pos?1:-1)*ri(1,3),35,97);recalc();
   const m=pos?(tm>0?'Déclic : tu assumes enfin qui tu es':'Déclic : sortir de ta zone de confort te réussit'):(tm>0?'Crise : ta nature t\'a joué un tour':'Crise : tu t\'es perdu·e à jouer à contre-nature');
   D.push(`<span class="${pos?'up':'dn'}">⚡ ${m} (${v>0?'+':''}${v} ${LBL[k]})</span>`);C.hl.push(`⚡ ${m}.`);}}
 if(S.evChoices.length>1&&(!S.whatif||chance(0.15))){const o=S.evChoices.filter((x,j)=>j!==i);S.whatif={y:S.year,l:pick(o).l};}
 show(header()+`<div class="card ev ${S.evCat==='sel'?'bzh':''}"><div class="kick">${CAT[S.evCat]||'Ton choix'}</div><p><b>${c.l}</b></p><p>${txt}</p>${tl?`<p class="mut">${tl}</p>`:''}${D.length?`<div class="delta">${D.join('')}</div>`:''}<button class="btn" onclick="nextEvent()">Continuer</button></div>`);
}

/* ---------- 7. Textes plus variés ---------- */
const PROMO10=['Le club fête ça à la Coruff.','Fest-noz improvisé au club-house jusqu\'à 3h du matin.','La boulangerie du bourg offre un kouign-amann géant à l\'équipe.','Le coach se teint les cheveux aux couleurs du club, comme promis en septembre.','La mairie accroche une banderole. Avec une faute dans le nom du club.','Galettes-saucisses offertes à tout le village.','Le car du retour fait un détour par la plage pour un bain de minuit. En mars.','Le trésorier pleure : les déplacements vont coûter plus cher.','Ta grand-mère tricote une écharpe pour chaque membre de l\'équipe.','On sort le biniou, la bombarde et les fumigènes.','Le groupe WhatsApp du club explose : 642 messages dans la soirée.','Le président promet un minibus neuf. Il avait déjà promis ça l\'an dernier.','Le Télégramme fait sa une locale sur vous. Entre le comice agricole et la fête des battages.'];
const RELEG10=['On se relèvera.','Le coach parle de « saison de transition ». Personne n\'y croit.','Réunion de crise au club-house. On y décide surtout de la date du prochain fest-noz.','Le président jure qu\'on remontera dès l\'an prochain. La main sur un kouign-amann.','Long silence dans le car du retour. Même le biniou s\'est tu.'];

/* ---------- 8. Nouveaux événements ---------- */
const EV10=[
{id:'dictee',m:'bzh',once:1,w:2,cat:'life',when:()=>S.age>=16&&S.age<=40,t:()=>"Demain, c'est un des matchs les plus importants de l'année. Mais tu es qualifié{e} pour la finale de la dictée en breton. C'est peut-être ta chance d'être champion·ne de Bretagne, à défaut de l'être au football gaélique. Alors, stylo ou pick-up ?",c:[
 {l:'Stylo : direction la finale de la dictée',tag:'Audacieux',f:()=>{fx({coach:-5});S.cur.lb=(S.cur.lb||0)-3;if(ch(0.45,'Audacieux')){fx({rep:4,cha:3,vie:4});addTrait('bretonnant');return "Zéro faute sur « kazh », « dilhad » et « c'hwibu ». Champion·ne de Bretagne de dictée ! L'équipe perd sans toi, mais le président affiche ton diplôme à la buvette.";}fx({moral:-3});return "Trois fautes sur les mutations, et l'équipe a perdu sans toi. Double peine. Ta grand-mère, elle, est fière kaem.";}},
 {l:'Pick-up : le match avant tout',tag:'Sobre',f:()=>{fx({coach:4,vest:2});S.cur.lb=(S.cur.lb||0)+2;return "Ballon ramassé du bout du pied, propre. La dictée, ce sera l'an prochain. Le coach t'a vu{e} arriver le premier à l'échauffement.";}},
 {l:'Les deux : dictée à 9h, match à 15h',tag:'Risqué',f:()=>{if(ch(0.4,'Risqué')){fx({rep:3,cha:2,forme:-5});return "Copie rendue à 11h, crampons lacés à 14h30. Troisième de la dictée et deux points au match. Une journée parfaite.";}fx({forme:-8,moral:-3});return "Prolongation à la dictée, bouchons sur la N12 : tu arrives à la mi-temps. Sur le banc. Et tu as confondu « ker » et « kêr ».";}}]},
{id:'hejborg',m:'bzh',w:2,cat:'match',when:()=>notClub('Rennes')&&['def','gk','mid'].includes(grp())&&S.age>=17&&S.gender==='m',t:()=>"Traston Hejborg, l'attaquant de Rennes, catche toutes les balles depuis le coup d'envoi. Chaque chandelle finit dans ses mains. Tu le pousses avant qu'il saute, ou tu vas au duel ?",c:[
 {l:'Le pousser avant qu\'il saute',tag:'Vice',f:()=>{if(ch(0.45,'Vice')){S.cur.lb=(S.cur.lb||0)+2;fx({men:2});return "Petit coup d'épaule au bon moment : il retombe sans le ballon. L'arbitre n'a rien vu. Hejborg, si.";}fx({discipline:-3,rep:-1});return "Coup de sifflet, free pour Rennes, carton jaune pour toi. Hejborg te fait un clin d'œil et passe le point.";}},
 {l:'Aller au duel, plus haut que lui',tag:'Audacieux',f:()=>{if(ch(0.25+S.phy/220,'Audacieux')){S.cur.lb=(S.cur.lb||0)+3;fx({phy:2,rep:3});return "Tu montes, tu montes… et c'est toi qui catches ! La tribune n'en revient pas. Hejborg non plus.";}fx({forme:-6});return "Il était déjà là-haut quand tu as décollé. Tu finis dans son dos, et le ballon entre les perches.";}},
 {l:'Couper les passes en amont',tag:'Patient',f:()=>{if(ch(0.5,'Patient')){S.cur.lb=(S.cur.lb||0)+1;fx({men:1});return "Plus aucun ballon n'arrive jusqu'à lui. Il finit le match les bras croisés.";}return "Le ballon arrive kaem. Et il le catche, évidemment.";}}]},
{id:'mercato10',m:'bzh',w:2.6,cat:'club',when:()=>S.mode==='bzh'&&S.bz.teams&&S.age>=18&&S.age<=33&&(!S.flags.merc||S.year-S.flags.merc>=3),t:()=>{
 S.flags.merc=S.year;const me=myT();const clubs=shuffle(clubsList().filter(c=>c!==me.club&&S.bz.teams.some(t=>t.club===c)));
 const better=clubs.filter(c=>{const t=entryTeam(c);return t.div<me.div||(t.div===me.div&&t.str>me.str+4);});const other=clubs.filter(c=>!better.includes(c));
 const offs=[];if(better[0])offs.push(better[0]);if(other[0])offs.push(other[0]);if(offs.length<2&&better[1])offs.push(better[1]);
 S.mOff=offs.map(c=>{const t=entryTeam(c);return {c,t:t.n,div:t.div,st:S.niveau>=req(t)+4?'⭐ Titulaire':'🪑 Rotation'};});
 S.mIrl=null;if(S.niveau>=64&&chance(clamp(0.2+(S.niveau-64)*0.025,0.2,0.6))){S.mIrl=pick(COUNTIES.filter(c=>!c.hidden&&tier(c)<=3)).k;}
 return V(['Le mercato s\'agite autour de toi.','Ton téléphone n\'arrête pas de sonner depuis la fin de saison.','Un vocal de trois minutes, puis un autre, puis un troisième : on te veut ailleurs.'])+(S.mOff.length?` ${S.mOff.length>1?'Deux clubs te font':'Un club te fait'} une proposition.`:'')+(S.mIrl?` Et un club irlandais de ${CTY(S.mIrl).n} a vu tes vidéos.`:'');},
 c:()=>[...S.mOff.map(o=>({l:`Signer à ${clubDisp(o.c)}`,sub:`${o.t} · ${divName(o.div)} · Statut prévu : ${o.st}`,tag:o.div<myT().div?'Audacieux':'Patient',f:()=>{relocateBz(o.c);fx({vest:-3,moral:3});return V([`Poignée de main, photo avec l'écharpe : tu joueras en ${esc(S.bz.team)}.`,`Nouveau maillot, nouveaux potes. Direction ${esc(S.bz.team)}.`]);}})),
  ...(S.mIrl?[{l:`Tenter l'aventure en Irlande (${CTY(S.mIrl).n})`,sub:'Un club de paroisse et un boulot sur place. La sélection de Bretagne s\'éloigne.',tag:'Risqué',f:()=>{moveIreland(S.mIrl);fx({rep:6,vie:-3});addTrait('voyageur');return `Direction ${CTY(S.mIrl).n}. On t'appelle « the Breton ${S.gender==='f'?'lass':'lad'} » dès le premier entraînement.`;}}]:[]),
  {l:'Prolonger au club',tag:'Collectif',f:()=>{fx({vest:4,coach:3});return V(['Le président t\'offre un maillot encadré. Et une prolongation sans augmentation (il n\'y a pas de salaire).','Tu restes. Le vestiaire t\'applaudit à l\'entraînement suivant.']);}}]}
];
{const e=EVENTS.find(x=>x.id==='offer');if(e){e.once=0;e.w=2;const t0=e.t;e.when=()=>S.age>=18&&S.age<=30&&S.mode==='bzh'&&(!S.flags.offY||S.year-S.flags.offY>=4)&&(S.niveau>=72||(S.flags.erasmus&&S.niveau>=68)||(S.flags.scouted&&S.niveau>=70));e.t=()=>{S.flags.offY=S.year;return t0();};}}
{const e=EVENTS.find(x=>x.id==='bzmove');if(e){e.w=2.8;e.when=()=>S.age>=19&&S.age<=35;}}
NEWS.push(
 {id:'n_ronanhenri',g:'m',when:()=>S.year>=2030,t:"Ronan Henri rechausse les crampons ! Il signe à Lorient B et, ni une ni deux, Lorient B devient une des équipes les plus redoutables de Bretagne.",fx:()=>S.bz.teams&&S.bz.teams.forEach(t=>{if(t.n==='Lorient B')t.str=clamp(t.str+14,28,93);})},
 {id:'n_ruellon',g:'m',t:"Nouveau joueur : Ranon Ruellon, originaire de Lannoin, signe aux Dragons du Trégor.",fx:()=>S.bz.teams&&S.bz.teams.forEach(t=>{if(t.club==='Dragons')t.str=clamp(t.str+5,28,93);})},
 {id:'n_hejborg',g:'m',t:"Traston Hejborg, l'attaquant de Rennes, a catché 31 ballons en un match. Les défenseurs adverses réclament une échelle."}
);

/* ---------- 9. Résumé partageable (image 9:16) ---------- */
function careerStory(){
 const L=S.log;if(!L.length)return [];const out=[];const strip=s=>s.replace(/<[^>]+>/g,'');
 out.push(`Débuts à 16 ans : ${strip(L[0].team)}.`);
 const h0=S.hist[0],pk=S.hist.reduce((b,h)=>h.o>b.o?h:b,h0);out.push(`Sommet à ${16+pk.y-h0.y} ans (niveau ${pk.o}).`);
 const t1=L.find(l=>l.hl.some(h=>/^🏆/.test(h)));if(t1)out.push(`Premier trophée en ${t1.y} : ${strip(t1.hl.find(h=>/^🏆/.test(h))).replace(/^🏆\s*/,'').replace(/\s*!+$/,'')}.`);
 if(S.bz.caps)out.push(`${S.bz.caps} sélection${S.bz.caps>1?'s':''} avec la Bretagne${S.tr.euroSel?` · ${S.tr.euroSel}× champion·ne d'Europe`:''}.`);
 if(S.origin==='bzh'&&S.flags.playedIrl)out.push('A tenté l\'aventure irlandaise.');
 out.push(`${DREAMS[S.dream].ok()?'Rêve réalisé':'Rêve manqué'} : ${DREAMS[S.dream].n()}.`);
 return out.map(gTxt);
}
function wrapT(x,t,X,Y,maxW,lh,maxL){const ws=String(t).split(' ');let line='',n=0;for(const w of ws){const tt=line?line+' '+w:w;if(x.measureText(tt).width>maxW&&line){if(maxL&&n===maxL-1){let l2=line;while(x.measureText(l2+'…').width>maxW&&l2.length>1)l2=l2.slice(0,-1);x.fillText(l2+'…',X,Y+n*lh);return n+1;}x.fillText(line,X,Y+n*lh);n++;line=w;}else line=tt;}if(line){x.fillText(line,X,Y+n*lh);n++;}return n;}
function rrect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();}
function crestCanvas(x,key,cx,cy,s,cols,abbr){const [a,b]=cols||clubCol(key);const k=hashStr(String(key))%4;const ab=abbr||clubAbbr(key);
 x.save();x.translate(cx-s/2,cy-s*1.15/2);x.scale(s/40,s/40);const p=new Path2D(SHIELD);x.save();x.clip(p);x.fillStyle=a;x.fillRect(0,0,40,46);x.fillStyle=b;
 if(k===0)x.fillRect(20,0,20,46);else if(k===1)[5,15,25,35].forEach(v=>x.fillRect(v,0,5,46));else if(k===2)x.fill(new Path2D('M0 14L20 26L40 14V22L20 34L0 22Z'));else{x.fillRect(0,0,40,13);x.fillRect(0,15,40,2);}
 x.restore();x.lineWidth=1.6;x.strokeStyle='rgba(255,255,255,.9)';x.stroke(p);const tc=lum(a)>0.6?'#111':'#fff';x.font=`700 ${ab.length>3?9:11}px Oswald,Impact,sans-serif`;x.textAlign='center';x.lineWidth=2.4;x.strokeStyle=tc==='#111'?'rgba(255,255,255,.7)':'rgba(0,0,0,.6)';x.strokeText(ab,20,27);x.fillStyle=tc;x.fillText(ab,20,27);x.restore();}
let SHARECV=null;
function shareImg(){
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');if(!x)return;
 const {sc,ti}=S.final;const [rn,rc]=rarity(sc);const RC={com:'#9fbcad',rar:'#5fb0ff',epi:'#c18bff',leg:'#f2c14e'}[rc];const gold='#f2c14e',mut='#9fbcad',txt='#eef6f1';
 const bt=S.mode==='bzh'&&S.bz.teams&&myT()?myT():null;const key=bt?bt.club:S.county?county().n:'Paris';const cols=bt?clubCol(bt.club):S.county?county().c:['#0b2a5b','#ffffff'];const abbr=bt?clubAbbr(bt.club):S.county?county().n.slice(0,3).toUpperCase():'PAR';
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#123a28');g.addColorStop(.55,'#0b1c14');g.addColorStop(1,'#050a07');x.fillStyle=g;x.fillRect(0,0,W,H);
 if(S.origin==='bzh'){x.globalAlpha=.07;for(let i=0;i<9;i++){x.fillStyle=i%2?'#ffffff':'#000000';x.fillRect(0,i*48,W,48);}x.globalAlpha=1;}
 x.fillStyle=cols[0];x.fillRect(0,0,W,14);x.fillStyle=cols[1];x.fillRect(0,14,W,8);
 x.textAlign='center';x.fillStyle=gold;x.font='700 46px Oswald,Impact,sans-serif';x.fillText('DESTINY GOUEZELEK',W/2,110);
 x.fillStyle=mut;x.font='600 30px Inter,system-ui,sans-serif';x.fillText(gTxt(`Ma carrière · ${S.year-S.log.length}–${S.year-1} · ${G('retraité','retraitée')} à ${S.age} ans`),W/2,160);
 crestCanvas(x,key,W/2,300,190,cols,abbr);
 x.fillStyle=txt;let fs=84;x.font=`700 ${fs}px Oswald,Impact,sans-serif`;while(x.measureText(S.name).width>W-120&&fs>48){fs-=4;x.font=`700 ${fs}px Oswald,Impact,sans-serif`;}x.fillText(S.name.toUpperCase(),W/2,505);
 x.fillStyle=mut;x.font='600 34px Inter,system-ui,sans-serif';wrapT(x,gTxt(`${posName()} · ${bt?bt.n:S.county?county().n:'Club parisien'}${S.temp?' · '+TEMPS[S.temp].e+' '+TEMPS[S.temp].n:''}`),W/2,560,W-140,42,2);
 x.fillStyle=RC;x.font='700 30px Inter,system-ui,sans-serif';const pill=`CARTE ${rn.toUpperCase()}${S.holo?' · 💎 HOLO':''}`;const pw=x.measureText(pill).width+50;rrect(x,W/2-pw/2,622,pw,54,27);x.globalAlpha=.16;x.fill();x.globalAlpha=1;x.lineWidth=2;x.strokeStyle=RC;x.stroke();x.fillText(pill,W/2,660);
 x.fillStyle=gold;x.font='700 46px Oswald,Impact,sans-serif';const tl=wrapT(x,gTxt(ti),W/2,745,W-140,54,2);
 let y=745+tl*54+10;
 const peak=Math.round(Math.max(...S.hist.map(h=>h.o)));
 [[peak,'NIVEAU AU SOMMET',90],[sc.toLocaleString('fr-FR'),'SCORE HÉRITAGE',W/2+15]].forEach(([v,l,X])=>{x.fillStyle='rgba(255,255,255,.06)';rrect(x,X,y,W/2-105,150,24);x.fill();x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=2;x.stroke();x.fillStyle=X===90?txt:gold;x.font='700 80px Oswald,Impact,sans-serif';x.fillText(String(v),X+(W/2-105)/2,y+92);x.fillStyle=mut;x.font='700 24px Inter,system-ui,sans-serif';x.fillText(l,X+(W/2-105)/2,y+130);});
 y+=175;
 const hs=S.hist.map(h=>h.o);if(hs.length>1){const cx0=90,cw=W-180,ch0=y+20,chh=140;x.fillStyle='rgba(255,255,255,.04)';rrect(x,cx0-20,y,cw+40,chh+80,24);x.fill();const mn=Math.min(...hs)-3,mx=Math.max(...hs)+3;const px=i=>cx0+i/(hs.length-1)*cw,py=o=>ch0+chh-(o-mn)/(mx-mn)*chh;
  x.beginPath();x.moveTo(px(0),ch0+chh);hs.forEach((o,i)=>x.lineTo(px(i),py(o)));x.lineTo(px(hs.length-1),ch0+chh);x.closePath();x.fillStyle='rgba(185,163,255,.20)';x.fill();
  x.beginPath();hs.forEach((o,i)=>i?x.lineTo(px(i),py(o)):x.moveTo(px(i),py(o)));x.strokeStyle='#b9a3ff';x.lineWidth=6;x.lineJoin='round';x.stroke();
  const pi=hs.indexOf(Math.max(...hs));x.fillStyle=gold;x.beginPath();x.arc(px(pi),py(hs[pi]),11,0,7);x.fill();
  x.fillStyle=mut;x.font='600 24px Inter,system-ui,sans-serif';x.textAlign='left';x.fillText('16 ans',cx0,ch0+chh+46);x.textAlign='right';x.fillText(`${15+hs.length} ans`,cx0+cw,ch0+chh+46);x.textAlign='center';x.fillText('Évolution du niveau',W/2,ch0+chh+46);y+=chh+100;}
 const st=S.st;const titles=palmares().reduce((a,p)=>a+p[0],0);const nl=S.log.filter(l=>l.note!=null);const avg=nl.length?(nl.reduce((a,l)=>a+l.note,0)/nl.length).toFixed(1):'–';
 const cells=[[S.log.length,'Saisons'],[st.clApps+st.cApps,'Matchs'],[S.bz.caps||S.countyYears||0,S.bz.caps?'Sél. BZH':S.countyYears?'Ans comté':'Sélections'],[titles,'Titres']];
 const cwid=(W-180-60)/4;cells.forEach((c,i)=>{const X=90+i*(cwid+20),Y=y;x.fillStyle='rgba(255,255,255,.06)';rrect(x,X,Y,cwid,112,18);x.fill();x.fillStyle=txt;x.font='700 48px Oswald,Impact,sans-serif';x.fillText(String(c[0]),X+cwid/2,Y+60);x.fillStyle=mut;x.font='600 22px Inter,system-ui,sans-serif';x.fillText(c[1],X+cwid/2,Y+94);});
 y+=160;
 const pal=palmares().slice(0,3);x.textAlign='left';
 if(pal.length){x.fillStyle=gold;x.font='700 30px Oswald,Impact,sans-serif';x.fillText('PALMARÈS',90,y);y+=46;x.fillStyle=txt;x.font='600 30px Inter,system-ui,sans-serif';pal.forEach(p=>{y+=wrapT(x,gTxt(`🏆 ${p[0]}× ${p[1]}`),90,y,W-180,38,1)*42;});y+=10;}
 const story=careerStory();if(story.length&&y<H-230){x.fillStyle=gold;x.font='700 30px Oswald,Impact,sans-serif';x.fillText('EN BREF',90,y);y+=44;x.fillStyle=mut;x.font='500 27px Inter,system-ui,sans-serif';for(const s of story.slice(0,5)){if(y>H-170)break;y+=wrapT(x,s,90,y,W-180,35,2)*37+4;}}
 x.textAlign='center';x.fillStyle=gold;x.font='700 34px Oswald,Impact,sans-serif';x.fillText('ET TOI, QUELLE SERA TA DESTINÉE ?',W/2,H-90);x.fillStyle=mut;x.font='600 24px Inter,system-ui,sans-serif';x.fillText('Destiny Gouezelek · foot gaélique, Bretagne & Irlande',W/2,H-50);
 x.fillStyle=cols[1];x.fillRect(0,H-22,W,8);x.fillStyle=cols[0];x.fillRect(0,H-14,W,14);
 SHARECV=cv;const url=cv.toDataURL('image/png');const box=document.getElementById('sharebox');if(!box)return;
 const canShare=!!(navigator.canShare&&window.File);
 box.innerHTML=`<div class="card"><img class="shareimg" src="${url}" alt="Résumé de carrière au format 9:16"><p class="mut">Format story (1080 × 1920). Sur mobile : appui long sur l'image pour l'enregistrer.</p><button class="btn" onclick="saveImg()">⬇️ Enregistrer l'image</button>${canShare?'<button class="btn sec" onclick="shareImgNative()">📤 Partager l\'image</button>':''}<p class="mut" id="savemsg"></p></div>`;
 box.scrollIntoView&&box.scrollIntoView({behavior:'smooth',block:'start'});
}
async function saveImg(){if(!SHARECV)return;const name='destiny-gouezelek-'+String(S.name).normalize('NFD').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.png';const msg=t=>{const m=document.getElementById('savemsg');if(m)m.textContent=t;};
 const blob=await new Promise(r=>SHARECV.toBlob(r,'image/png'));
 let dl=null;try{if(window.claude&&typeof window.claude.use==='function')dl=await window.claude.use('downloads');}catch(e){dl=null;}
 if(dl){try{await dl.save({filename:name,data:blob});msg('Image enregistrée. Tu peux la publier en story.');}catch(e){msg(e&&e.code==='declined'?'Enregistrement annulé.':'Enregistrement impossible ici : appui long sur l\'image pour la garder.');}return;}
 try{const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);msg('Si rien ne se passe : appui long (ou clic droit) sur l\'image → Enregistrer.');}catch(e){msg('Appui long (ou clic droit) sur l\'image → Enregistrer.');}}
function shareImgNative(){if(!SHARECV)return;SHARECV.toBlob(b=>{const f=new File([b],'destiny-gouezelek.png',{type:'image/png'});const d={files:[f],title:'Destiny Gouezelek',text:shareText()};if(navigator.canShare&&navigator.canShare(d))navigator.share(d).catch(()=>{});else{const bx=document.getElementById('sharebox');bx&&bx.insertAdjacentHTML('beforeend','<p class="mut">Le partage direct n\'est pas disponible ici : enregistre l\'image puis publie-la.</p>');}},'image/png');}
function shareText(){
 const {sc,ti}=S.final;const p=palmares().slice(0,4).map(x=>`${x[0]}× ${x[1]}`).join(', ')||'aucun trophée (mais un jambon)';
 const team=S.county?county().n:S.mode==='fra'?'Paris':myT().n;
 return gTxt(`🏐 Destiny Gouezelek${S.daily?' · Défi du '+todayKey()+(S.metaRes&&S.metaRes.stars!=null?' '+('⭐'.repeat(S.metaRes.stars)||'☆'):''):''}\n${S.name} · ${posName()} · ${team}${S.temp?' · '+TEMPS[S.temp].e:''}\nCarte ${rarity(sc)[0]}${S.holo?' 💎 holo':''}\n${S.log.length} saisons · ${S.st.clApps} matchs de club${S.st.cApps?` · ${S.st.cApps} en inter-comtés`:''}${S.bz.caps?` · ${S.bz.caps} sélections avec la Bretagne`:''}\n🏆 ${p}\n📖 ${careerStory().join(' ')}\n⭐ Score héritage ${sc} · ${ti}`);
}
EVENTS.push(...EV10);
function tPow(t,plays){if(t.n!==S.bz.team||!plays)return t.str;const x=S.niveau-50;const eff=x<=20?x:20+(x-20)*0.45;return t.str+eff*(starter()?(S.gender==='f'?0.18:0.25):0.1)+(C.lb||0);}

var POT0=[69,17,1.0];