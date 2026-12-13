/* ================= v4 : fin de carrière ================= */
function finish(){
 const sc=legacy(),ti=title(sc);S.final={sc,ti};
 if(!S.saved){S.saved=1;
  const pan=load('dg_pantheon',[]);pan.push({n:S.name,sc,ti,team:S.county?county().n:S.mode==='bzh'?myT().n:S.clubName,pos:posName(),pal:palmares().slice(0,3).map(x=>x[0]+'× '+x[1]).join(', '),d:todayKey(),daily:S.daily,r:rarity(sc)[0],holo:S.holo});pan.sort((a,b)=>b.sc-a.sc);store('dg_pantheon',pan.slice(0,30));
  if(S.daily){const k='dg_daily_'+todayKey();const b=load(k,null);if(!b||sc>b.sc)store(k,{sc,n:S.name});}
  const m=meta();const newly=[],newB=[];m.careers++;m.tokens+=5;newly.push([{e:'🏁',n:'Carrière terminée'},5]);
  const q=todayQuests(m);q.list.forEach(id=>{if(!q.done.includes(id)){const Q=QUESTS.find(x=>x.id===id);if(Q.ok(S)){q.done.push(id);m.tokens+=RW[Q.lvl];m.qdone++;newly.push([Q,RW[Q.lvl]]);}}});
  const w=weekly();if(!m.wdone[weekKey()]&&w.ok(S)){m.wdone[weekKey()]=1;m.tokens+=60;newly.push([w,60]);}
  LEGEND.forEach(L=>{if(!m.ldone.includes(L.id)&&L.ok(S)){m.ldone.push(L.id);m.tokens+=L.rw;newly.push([L,L.rw]);}});
  const tk=todayKey();if(m.streak.last!==tk){const y=new Date(Date.now()-864e5);const yk=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');m.streak.n=m.streak.last===yk?m.streak.n+1:1;m.streak.last=tk;m.streak.best=Math.max(m.streak.best,m.streak.n);const ms={3:10,7:25,14:50}[m.streak.n];if(ms){m.tokens+=ms;newly.push([{e:'🔥',n:`Série de ${m.streak.n} jours`},ms]);}}
  BADGES.forEach(b=>{if(!m.badges.includes(b[0])&&b[4](S)){m.badges.push(b[0]);newB.push(b);}});
  let stars=null,val=null;if(S.daily){const o=DOBJ.find(x=>x.n===S.dobj)||DOBJ[0];val=o.v();stars=objT(o,S.mode).filter(t=>val>=t).length;m.daily[tk]=Math.max(m.daily[tk]||0,stars);}
  saveMeta(m);S.metaRes={newly,newB,stars,val,tokens:m.tokens};
 }
 endTab='car';renderEnd();
}
function careerCard(){
 const {sc,ti}=S.final;const [rn,rc]=rarity(sc);const fr=meta().frame||'none';const peak=Math.round(Math.max(S.niveau,...S.hist.map(h=>h.o)));
 const cells=[[S.log.length,'Saisons'],[S.st.clApps+S.st.cApps,'Matchs'],[fmt(S.st.clG+S.st.cG,S.st.clP+S.st.cP),'Score'],[S.bz.caps||S.countyYears,S.bz.caps?'Sél. BZH':'Inter-comtés'],[palmares().reduce((a,x)=>a+x[0],0),'Titres']];
 return `<div class="ccard ${rc} ${S.holo?'holo':''} fr-${fr}"><div class="row"><span class="pill">${rn}</span>${S.holo?'<span class="pill">💎 Holo</span>':''}</div>
 <div class="cc-pitch"><div class="cc-num">${POSd().k==='gk'?'1':POSd().k==='ff'?'14':POSd().k==='hf'?'11':POSd().k==='mf'?'8':POSd().k==='hb'?'5':'3'}</div></div>
 <div class="row" style="align-items:flex-end"><div><div class="cc-name">${esc(S.name)}</div><div class="cc-ti">${ti}</div></div><div class="right"><div class="cc-ovr">${peak}</div><small>Niveau au sommet</small></div></div>
 <div class="cc-grid">${cells.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <div class="cc-foot"><span>${S.county?county().n:S.mode==='bzh'?esc(myT().club):'Paris'} · ${posName()}</span><span>Destiny Gouezelek</span></div></div>`;
}
function renderEnd(){
 const {sc,ti}=S.final,st=S.st,dr=DREAMS[S.dream];const mr=S.metaRes||{newly:[],newB:[]};
 const tabs=[['car','La carrière'],['dist','Distinctions'],['parc','Parcours'],['sea','Saison par saison'],['sel',S.origin==='bzh'?'La Bretagne':'Le comté'],['gen','Ta génération'],['vie','Ce que ça te laisse'],['quest','Quêtes']];
 const nl=S.log.filter(l=>l.note!=null);const avgNote=nl.length?(nl.reduce((a,l)=>a+l.note,0)/nl.length).toFixed(1):'–';
 let body='';
 if(endTab==='car'){
  body=`<div class="card"><h3>En chiffres</h3><div class="kpis">
  <div class="kpi"><b>${S.log.length}</b><span>Saisons</span></div><div class="kpi"><b>${st.clApps}</b><span>Matchs club</span></div><div class="kpi"><b>${fmt(st.clG,st.clP)}</b><span>Score club</span></div>
  <div class="kpi"><b>${S.bz.caps||st.cApps}</b><span>${S.bz.caps?'Sélections BZH':'Matchs comté'}</span></div><div class="kpi"><b>${S.bz.caps?fmt(st.selG,st.selP):fmt(st.cG,st.cP)}</b><span>${S.bz.caps?'Score Bretagne':'Score comté'}</span></div><div class="kpi"><b>${avgNote}</b><span>Note moyenne</span></div></div>
  <div class="kv" style="margin-top:10px"><span>🔥 Derbys</span><b>${S.derby.tw} V · ${S.derby.tl} D</b></div>
  ${S.afl.games?`<div class="kv"><span>🦘 ${CUP().afl}</span><b>${S.afl.games} matchs</b></div>`:''}</div>
  <div class="card"><h3>Rêve d'enfance</h3><p>${dr.n()}</p><p class="${dr.ok()?'up':'dn'}"><b>${dr.ok()?'✅ Réalisé (+150)':'❌ Pas réalisé (−50). Ta grand-mère t\'en parlera.'}</b></p></div>${natCard()}`;
 } else if(endTab==='dist'){
  const p=palmares();body=`<div class="card"><h3>Armoire à trophées</h3>${p.length?'<ul class="hl">'+p.map(x=>`<li><b>${x[0]}×</b> ${x[1]}</li>`).join('')+'</ul>':'<p class="mut">Pas de trophée. Mais un jambon gagné au loto du club, et l\'amour du maillot.</p>'}</div>
  <div class="card"><h3>Classements saison par saison</h3>${S.log.filter(l=>l.rank).map(l=>`<div class="kv"><span>${l.y}</span><b style="text-align:right">${l.rank}</b></div>`).join('')||'<p class="mut">Jamais classé·e. Les jurés ne savent pas ce qu\'ils ratent.</p>'}</div>`;
 } else if(endTab==='parc'){
  body=`<div class="card"><h3>Évolution du niveau</h3>${ovrChart()}<div class="sec-t">Les maillots portés</div>${parcours()}</div>`;
 } else if(endTab==='sea'){
  body=`<div class="card">${S.log.map(l=>`<div class="seas"><div class="row"><span class="y">${l.y} · ${l.a} ans${l.note!=null?' · '+l.note.toFixed(1):''}</span><span class="mut">${esc(l.team)}</span></div><div class="l">${l.apps?`Comté ${l.apps} m · ${fmt(l.g,l.p)} · `:''}${l.cl?`Club ${l.cl} m · ${fmt(l.clg,l.clp)}`:''}${l.caps?` · 🧥 ${l.caps} sél.`:''}</div><div class="l">${l.hl.filter(h=>/🏆|⭐|🥇|🌟|🎖️|🌍|🦘|✈️|🩹|⬆️|⬇️|🛡️|👟/.test(h)).join(' · ')}</div></div>`).join('')}</div>`;
 } else if(endTab==='sel'){
  body=`<div class="card">${clubSel()}${S.log.filter(l=>l.caps).length?'<div class="sec-t">Campagnes</div>'+S.log.filter(l=>l.caps).map(l=>`<div class="kv"><span>${l.y} · ${l.caps} sél.</span><b style="text-align:right">${l.hl.filter(h=>/Euro|World|Bretagne B|Europe/.test(h)).join(' · ')||'—'}</b></div>`).join(''):''}</div>`;
 } else if(endTab==='gen'){
  const r=S.rival;const rp=Math.max(...r.hist,0),mp=Math.round(Math.max(S.niveau,...S.hist.map(h=>h.o)));
  body=`<div class="card"><h3>Toi contre ${esc(r.n)}</h3><p class="mut">Le talent de ta génération, celui ou celle à qui la presse t'a comparé·e toute ta carrière.</p>${ovrChart(true)}<div class="kv"><span>Ton niveau au sommet</span><b>${mp}</b></div><div class="kv"><span>Son niveau au sommet</span><b>${rp}</b></div><p style="margin-top:8px"><b>${mp>rp+2?'🏆 Tu as gagné la bataille de ta génération.':mp<rp-2?'😬 L\'histoire retiendra plutôt '+esc(r.n)+'. Mais toi, tu as eu les meilleures 3e mi-temps.':'🤝 Match nul : on vous citera toujours ensemble.'}</b></p></div>`;
 } else if(endTab==='vie'){
  body=`<div class="card"><h3>Ce que ça te laisse</h3><div class="kv"><span>Métier</span><b>${jobName()}</b></div><div class="kv"><span>Carrière pro</span><b>${Math.round(S.boulot)}/99</b></div><div class="kv"><span>Vie perso</span><b>${Math.round(S.vie)}/99</b></div><div class="kv"><span>Famille</span><b>${S.flags.parent?'👶 Parent':'—'}</b></div><div class="kv"><span>Tempérament</span><b>${S.temp?TEMPS[S.temp].e+' '+TEMPS[S.temp].n:'—'}</b></div><div class="kv"><span>Identité de jeu</span><b>${styleD()?styleD()[1]:'—'}</b></div>
  ${S.traits.length?`<div class="badges" style="margin-top:8px">${S.traits.map(t=>`<span class="badge">${TRAITS[t].e} ${TRAITS[t].n}</span>`).join('')}</div>`:''}
  <p class="mut" style="margin-top:10px">${S.vie>=70?'Une vie bien remplie, des amis partout, et un club-house qui porte ton nom (presque).':S.vie>=45?'Des souvenirs plein la tête et quelques genoux en moins.':'Le terrain t\'a beaucoup pris. Il est temps de rattraper les dimanches en famille.'}</p></div>`;
 } else {
  body=`<div class="card"><h3>Récompenses</h3>${mr.newly.map(([q,r])=>`<div class="kv"><span>${q.e} ${q.n}</span><b class="up">+${r} 🪙</b></div>`).join('')}${mr.newB.length?'<div class="sec-t">Nouveaux badges</div>'+mr.newB.map(b=>`<div class="kv"><span>${b[1]} ${b[2]}</span><b>🏅</b></div>`).join(''):''}${mr.stars!=null?`<div class="sec-t">Défi du jour · ${esc(S.dobj)}</div><p><b>${mr.val}</b> → ${mr.stars?'⭐'.repeat(mr.stars):'aucune étoile'}</p>`:''}<p class="mut" style="margin-top:8px">Total : 🪙 ${mr.tokens} jetons</p><button class="btn sec" onclick="shopScreen()">🛒 Aller à la boutique</button></div>`;
 }
 const sub=S.county?county().n+(S.origin==='bzh'?' (originaire de Bretagne)':''):S.mode==='fra'?'Club parisien':esc(myT().n);
 show(`<div class="card hero"><div class="tag">${G('Retraité','Retraitée')} · ${S.age} ans · ${posName()} · ${sub}</div>${careerCard()}
 <div class="big" style="margin-top:12px">${sc}</div><small>Score héritage</small><p><b>${ti}</b></p>${S.daily?'<span class="pill">Défi du jour</span>':''}</div>
 <div class="tabs">${tabs.map(t=>`<button class="${endTab===t[0]?'on':''}" onclick="endTab='${t[0]}';renderEnd()">${t[1]}</button>`).join('')}</div>${body}
 <button class="btn" onclick="shareImg()">📱 Résumé à partager (format story 9:16)</button><button class="btn sec" onclick="share()">📋 Copier le résumé texte</button><div id="sharebox"></div>
 <button class="btn sec" onclick="newCareer()">Rejouer une carrière</button><button class="btn sec" onclick="home()">Accueil</button>`);
}
function shareText(){
 const {sc,ti}=S.final;const p=palmares().slice(0,4).map(x=>`${x[0]}× ${x[1]}`).join(', ')||'aucun trophée (mais un jambon)';
 const team=S.county?county().n:S.mode==='fra'?'Paris':myT().n;
 return `🏐 Destiny Gouezelek${S.daily?' · Défi du '+todayKey()+(S.metaRes&&S.metaRes.stars!=null?' '+('⭐'.repeat(S.metaRes.stars)||'☆'):''):''}\n${S.name} · ${posName()} · ${team}${S.temp?' · '+TEMPS[S.temp].e:''}\nCarte ${rarity(sc)[0]}${S.holo?' 💎 holo':''}\n${S.log.length} saisons · ${S.st.clApps} matchs de club${S.st.cApps?` · ${S.st.cApps} en inter-comtés`:''}${S.bz.caps?` · ${S.bz.caps} sélections avec la Bretagne`:''}\n🏆 ${p}\n⭐ Score héritage ${sc} · ${ti}`;
}
function pantheon(){
 const pan=load('dg_pantheon',[]);
 show(`<div class="row"><h2>Panthéon</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card">${pan.length?pan.map((p,i)=>`<div class="seas"><div class="row"><span class="y">${i+1}. ${esc(p.n)} ${p.r?`<span class="pill">${p.r}${p.holo?' 💎':''}</span>`:''}</span><span class="big" style="font-size:20px">${p.sc}</span></div><div class="l">${esc(p.pos)} · ${esc(p.team)} · ${esc(p.ti)}${p.daily?' · défi du '+p.d:''}</div>${p.pal?`<div class="l">${esc(p.pal)}</div>`:''}</div>`).join(''):'<p class="mut">Aucune légende écrite pour l\'instant. À toi de jouer.</p>'}</div>`);
}
