// ---- v14 : équilibrage du score héritage et des jetons ----
function legacyRaw(){
 const t=S.tr,a=S.aw,st=S.st;
 let s=t.sam*150+t.prov*35+t.league*20+t.tail*45+t.clubCounty*15+t.clubProv*25+t.clubAI*60+t.minor*10+t.u20*15+t.irules*30
  +t.bzhChamp*55+t.bzhCup*25+t.shield*12+t.div2*25+t.div3*15+t.euroClub*80+t.euroSel*150+t.euroB*45+t.world*200+t.fraChamp*15+t.aflPrem*70
  +a.allstar*60+a.foty*110+a.yfoty*25+a.samCaptain*60+a.poy*80+a.teamYear*30+a.ypoy*20+a.topScorer*30
  +st.cApps*2.2+(st.cG*3+st.cP)/2+st.clApps*0.5+(st.clG*3+st.clP)/5+S.bz.caps*4+(st.selG*3+st.selP)/3+(S.bz.captain?60:0)+S.afl.games*0.8+(S.irlCaps||0)*5+S.derby.tw*1.5
  +(S.origin==='bzh'&&S.flags.playedIrl?50:0)+(S.origin==='bzh'&&S.countyYears?80:0);
 s+=DREAMS[S.dream].ok()?150:-25;return Math.max(0,s);
}
/* Étalonnage par mode et par genre : les percentiles 35 / 70 / 92 du score brut deviennent 700 / 1700 / 3200,
   soit environ 35 % Commune, 35 % Rare, 22 % Épique et 8 % Légendaire partout. */
var LEGMAP={'bzh-m':[606,1184,2052],'bzh-f':[635,1714,2780],'irl-m':[798,1485,2354],'irl-f':[805,1580,2724]};
function legMap(raw){if(!LEGMAP)return raw;const a=LEGMAP[(S.origin==='irl'?'irl':'bzh')+'-'+(S.gender==='f'?'f':'m')];if(!a)return raw;
 const X=[0,a[0],a[1],a[2]],Y=[0,700,1700,3200];for(let i=1;i<4;i++)if(raw<=X[i])return Y[i-1]+(raw-X[i-1])*(Y[i]-Y[i-1])/(X[i]-X[i-1]);
 return 3200+(raw-X[3])*(Y[3]-Y[2])/(X[3]-X[2]);}
legacy=function(){return Math.max(0,Math.round(legMap(legacyRaw())));};

/* jetons selon la rareté de la carrière */
const RAR_RW={com:0,rar:20,epi:50,leg:120};
/* récompenses régulières ×1,5 : quêtes, contrats, badges */
for(const k in RW)RW[k]=Math.round(RW[k]*1.5/5)*5;
CONTRATS.forEach(c=>{c.rw=Math.round(c.rw*1.5/5)*5;});
for(let i=0;i<BRW.length;i++)BRW[i]=Math.round(BRW[i]*1.5/5)*5;
{const _fi14=finish;finish=function(){const first=S&&!S.saved;const r=_fi14.apply(this,arguments);
 if(first&&S.final&&!S.daily){const [rn,rc]=rarity(S.final.sc);let t=RAR_RW[rc]||0;if(S.hard)t=Math.round(t*1.5);
  if(t){const m=meta();m.tokens+=t;saveMeta(m);if(S.metaRes){S.metaRes.gain=(S.metaRes.gain||0)+t;(S.metaRes.newly=S.metaRes.newly||[]).push([{e:'🃏',n:`Carrière ${rn.toLowerCase()}`},t]);}}}return r;};}

/* cosmétiques un peu moins chers (les atouts, qui changent le jeu, gardent leur prix) */
{const FP={une:300,vignette:400,rouge:400,gwenn:450,or:600},TP={nov:400,night:450,gazette:450,breizh:450};
 FRAMES.forEach(f=>{if(FP[f.k])f.p=FP[f.k];});THEMES.forEach(t=>{if(TP[t.k])t.p=TP[t.k];});}

/* plus d'objectifs pour le mode Irlande */
[
 {id:'leaguei',m:'irl',n:'Gagner la Ligue nationale avec ton comté',v:s=>s.tr.league,g:1,rw:35},
 {id:'club3i',m:'irl',n:'Être 3 fois champion·ne de comté avec ta paroisse',v:s=>s.tr.clubCounty,g:3,rw:50},
 {id:'crokei',m:'irl',n:'Disputer une finale à Croke Park',v:s=>s.flags.bigFinal?1:0,g:1,rw:50},
 {id:'clubpi',m:'irl',n:'Gagner le championnat provincial des clubs',v:s=>s.tr.clubProv,g:1,rw:45}].forEach(c=>{c.rw=Math.round(c.rw*1.5/5)*5;CONTRATS.push(c);});
[['allstar3','⭐','Triple All-Star','Être élu·e All-Star trois fois',s=>s.aw.allstar>=3,3,0],
 ['poucet','🐟','Petit poucet','Gagner la Sam Maguire / Brendan Martin Cup avec un comté modeste',s=>{try{const c=COUNTIES.find(x=>x.k===s.county);return s.tr.sam>0&&!!c&&tier(c)<=2;}catch(e){return false;}},3,0],
 ['paroisse','⛪','Enfant de la paroisse','Gagner 3 championnats de comté sans jamais quitter ta paroisse',s=>s.origin==='irl'&&clubsOf(s)===1&&s.tr.clubCounty>=3,2,0],
 ['prov5','👑','Maître de la province','Gagner 5 titres provinciaux',s=>s.tr.prov>=5,2,0],
 ['croke','🏟️','Jour de finale','Disputer une finale à Croke Park',s=>s.origin==='irl'&&!!s.flags.bigFinal,1,0]
].forEach(b=>{if(!BADGES.find(x=>x[0]===b[0]))BADGES.push(b);});
