/* ================= v4 : saison ================= */
function addCounty(n,on){if(!on)return;const P=POSd(),f=S.niveau/72*(S.flags.longRange?1.15:1)*(starter()?1:0.6);const pm=S.style==='fin'?1.25:S.style==='cre'?0.9:1,gm=S.style==='perc'?1.6:1,pr=S.style==='vol'?0.35:P.pr;for(let i=0;i<n;i++){const p=poisson(pr*f*pm),g=poisson(P.gr*f*gm);C.apps++;C.p+=p;C.g+=g;S.st.cApps++;S.st.cP+=p;S.st.cG+=g;}}
function addClub(n,on){if(!on)return;const P=POSd(),f=S.niveau/(celt()?55:62);const pm=S.style==='fin'?1.25:S.style==='cre'?0.9:1,gm=S.style==='perc'?1.6:1,pr=S.style==='vol'?0.35:P.pr;for(let i=0;i<n;i++){const p=poisson(pr*f*pm),g=poisson(P.gr*f*1.2*gm);C.clApps++;C.clP+=p;C.clG+=g;S.st.clApps++;S.st.clP+=p;S.st.clG+=g;}}
function logGame(g,label,plays){
 const me=g.a.n===S.bz.team;const other=me?g.b:g.a;const mt=tot(me?g.sa:g.sb),ot=tot(me?g.sb:g.sa);
 const dby=(RIVALS[myT().club]||[]).includes(other.club);
 const r=mt>ot?'<span class="up">V</span>':mt<ot?'<span class="dn">D</span>':'N';
 C.games.push(`<div class="res"><span>${dby?'🔥 ':''}${label} · ${esc(g.a.n)} ${sc(g.sa)} – ${sc(g.sb)} ${esc(g.b.n)}</span><b>${r}</b></div>`);
 addClub(1,plays&&(starter()||chance(0.6)));
 if(mt>ot)C.w++;else if(mt<ot)C.l++;else C.d++;
 if(dby&&plays){if(mt>ot){C.dw++;S.derby.tw++;}else if(mt<ot){C.dl++;S.derby.tl++;}}
}
function rivalTick(){const r=S.rival;const a=S.age;if(a<=23)r.ovr+=(r.pot-r.ovr)*(celt()?0.15:0.22)+rf(-2,2.5);else if(a<=28)r.ovr+=rf(-1,1.5);else r.ovr-=(a-28)*0.8+rf(-0.5,1);r.ovr=clamp(r.ovr,20,97);r.hist.push(Math.round(r.ovr));
 const d=S.niveau-r.ovr;C.rivalTxt=d>4?`📊 La presse te place nettement devant ${esc(r.n)} dans la hiérarchie de ta génération.`:d>0?`📊 Le débat est relancé : on te place devant ${esc(r.n)}, de peu.`:d>-4?`📊 ${esc(r.n)} te devance d'un cheveu dans les classements de ta génération. Ça pique.`:`📊 ${esc(r.n)} est désormais vu·e comme le talent n°1 de ta génération. Il va falloir réagir.`;}
function legacy(){
 const t=S.tr,a=S.aw,st=S.st;
 let s=t.sam*150+t.prov*35+t.league*20+t.tail*45+t.clubCounty*15+t.clubProv*25+t.clubAI*60+t.minor*10+t.u20*15+t.irules*30
  +t.bzhChamp*55+t.bzhCup*25+t.shield*12+t.div2*25+t.div3*15+t.euroClub*80+t.euroSel*150+t.euroB*45+t.world*200+t.fraChamp*15+t.aflPrem*70
  +a.allstar*60+a.foty*110+a.yfoty*25+a.samCaptain*60+a.poy*80+a.teamYear*30+a.ypoy*20+a.topScorer*30
  +st.cApps*2.2+(st.cG*3+st.cP)/4+st.clApps*0.5+(st.clG*3+st.clP)/10+S.bz.caps*4+(st.selG*3+st.selP)/6+(S.bz.captain?60:0)+S.afl.games*0.8+(S.irlCaps||0)*5+S.derby.tw*1.5
  +(S.origin==='bzh'&&S.flags.playedIrl?50:0)+(S.origin==='bzh'&&S.countyYears?80:0);
 s+=DREAMS[S.dream].ok()?150:-50;return Math.max(0,Math.round(s));
}
function rarity(sc){return sc>=3200?['Légendaire','leg']:sc>=1700?['Épique','epi']:sc>=700?['Rare','rar']:['Commune','com'];}
