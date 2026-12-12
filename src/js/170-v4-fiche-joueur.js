/* ================= v4 : fiche joueur ================= */
let OPEN={stats:1};
function tog(k,el){OPEN[k]=el.open?1:0;}
function header(){
 const ov=Math.round(S.niveau),arrow=ov>S.lastOvr?'<span class="up">▲</span>':ov<S.lastOvr?'<span class="dn">▼</span>':'';
 const st=S.afl.active?'🦘 Pro':starter()?'⭐ Titulaire':'🪑 Remplaçant·e';
 const sel=S.bz.caps?` · 🧥 ${S.bz.caps} sél.`:'';
 return `<!--P--><div class="card">${stripe()}<div class="row"><div><div class="nm">${esc(S.name)}</div><div class="mut">${posName()} · ${S.age} ans · ${S.year}</div><div class="mut">${teamLabel()}</div><div class="mut">${st}${sel} · 💼 ${jobName()}</div></div>
 <div class="right">${arrow} <span class="ovr">${ov}</span><small style="margin-top:4px">Réputation ${stars(S.rep)}</small><small>Potentiel ${stars(S.potentiel)}</small></div></div>
 <div class="bars">${['forme','moral'].map(bar).join('')}</div></div>`;
}
function sec(k,title,right,body){return `<details class="sec" ${OPEN[k]?'open':''} ontoggle="tog('${k}',this)"><summary><span>${title}</span><span class="mut">${right||''} ▾</span></summary><div class="secb">${body}</div></details>`;}
function ovrChart(rival){const h=S.hist.map(x=>x.o).concat(S.final?[]:[S.niveau]);if(h.length<2)return '<p class="mut">La courbe se dessinera au fil des saisons.</p>';const rv=rival?S.rival.hist:[];const all=h.concat(rv);const w=300,H=70;const mn=Math.min(...all)-3,mx=Math.max(...all)+3;const pt=a=>a.map((o,i)=>`${(i/(Math.max(h.length,rv.length)-1)*w).toFixed(1)},${(H-(o-mn)/(mx-mn)*H).toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 ${w} ${H+4}" class="chart" preserveAspectRatio="none"><polyline points="0,${H} ${pt(h)} ${(h.length-1)/(Math.max(h.length,rv.length)-1)*w},${H}" fill="rgba(185,163,255,.18)"/><polyline points="${pt(h)}" fill="none" stroke="#b9a3ff" stroke-width="2"/>${rival&&rv.length>1?`<polyline points="${pt(rv)}" fill="none" stroke="#ff9f6e" stroke-width="2" stroke-dasharray="4 3"/>`:''}</svg>${rival?`<p class="mut"><span style="color:#b9a3ff">━ toi</span> · <span style="color:#ff9f6e">┅ ${esc(S.rival.n)}</span></p>`:''}`;}
function parcours(){const st=[];S.log.forEach(l=>{const t=l.team;if(!st.length||st[st.length-1].t!==t)st.push({t,a:l.a,y:l.y,n:1});else st[st.length-1].n++;});return st.map(x=>`<div class="kv"><span>${x.a} ans · ${x.y}${x.n>1?' ('+x.n+' saisons)':''}</span><b>${esc(x.t)}</b></div>`).join('')||'<p class="mut">Le parcours commence…</p>';}
function clubSel(){
 let h='';
 if(S.mode==='bzh'){const t=myT();const ts=clubTeams(t.club);h+=`<p><b>${esc(t.club)}</b> · ${esc(t.city)}</p>`+ts.map(x=>`<div class="kv"><span>${x.n===S.bz.team?'👉 ':''}${esc(x.n)}</span><b>${divName(x.div)} · ${stars(x.str-10)}</b></div>`).join('');const rv=RIVALS[t.club]||[];if(rv.length)h+=`<p class="mut" style="margin-top:6px">🔥 Derbys contre : ${rv.map(esc).join(', ')}</p>`;}
 else if(S.mode==='irl'&&!S.afl.active){h+=`<p><b>${esc(S.clubName)}</b> · ${county().n} (${county().prov})</p><p class="mut">Force du comté ${stars(tier(county())*20)} · 🔥 Paroisse rivale : ${esc(S.rivalParish)}</p>`;}
 else if(S.afl.active)h+=`<p>🦘 ${CUP().afl} · Melbourne</p>`;else h+='<p>Club parisien · Championnat de France</p>';
 h+=`<div class="sec-t">${S.origin==='bzh'?'Équipe de Bretagne':'Sélection'}</div>`;
 if(S.bz.caps)h+=`<div class="kv"><span>Sélections</span><b>${S.bz.caps}</b></div><div class="kv"><span>Score en sélection</span><b>${fmt(S.st.selG,S.st.selP)}</b></div><div class="kv"><span>Euro · World Games</span><b>${S.tr.euroSel} · ${S.tr.world}</b></div>${S.bz.captain?'<div class="kv"><span>Brassard</span><b>©️ Capitaine</b></div>':''}`;
 else if(S.countyYears)h+=`<div class="kv"><span>Saisons en inter-comtés</span><b>${S.countyYears}</b></div>${S.captain?'<div class="kv"><span>Brassard</span><b>©️ Capitaine</b></div>':''}`;
 else h+='<p class="mut">Pas encore de sélection.</p>';
 if(S.bz.selector)h+=`<div class="kv"><span>Sélectionneur de la Bretagne</span><b>${esc(S.bz.selector)}</b></div>`;
 return h;
}
function playerCard(){
 if(!S)return '';
 const dr=DREAMS[S.dream];const p=palmares();const tmp=S.temp?TEMPS[S.temp]:null;const sty=styleD();
 return `<div class="card pc">
 ${sec('dream','✨ Rêve de gosse',dr.ok()?'✅ réalisé':'en cours',`<p>${dr.n()}</p>${dr.sub?`<p class="mut">${dr.sub}</p>`:''}`)}
 ${sec('temp',(tmp?tmp.e:'❔')+' Tempérament',tmp?tmp.n:'à découvrir',tmp?`<p class="mut">${tmp.d}</p><p class="mut">Te porte : <span class="up">${tmp.carry.join(', ')}</span><br>Te coûte : <span class="dn">${tmp.cost.join(', ')}</span></p>${sty?`<p>🧬 Identité de jeu : <b>${sty[1]}</b>, ${sty[2]}</p>`:'<p class="mut">🧬 Identité de jeu : à choisir vers 20 ans.</p>'}`:'<p class="mut">Il se révélera à ton premier vrai match.</p>')}
 ${sec('stats','📈 Statistiques','',`<div class="attrs">${['tec','rep','phy','discipline','men','coach','cha','vest'].map(a=>`<div><span>${LBL[a]}</span><b class="${cls(S[a])}">${Math.round(S[a])}</b></div>`).join('')}</div><div class="bars">${['forme','moral','boulot','vie'].map(bar).join('')}</div><div class="badges">${S.traits.map(t=>`<span class="badge" title="${TRAITS[t].d}">${TRAITS[t].e} ${TRAITS[t].n}</span>`).join('')}</div>`)}
 ${sec('pal','🏆 Palmarès',p.length?p.reduce((a,x)=>a+x[0],0)+' titre(s)':'aucun titre',p.length?'<ul class="hl">'+p.map(x=>`<li><b>${x[0]}×</b> ${x[1]}</li>`).join('')+'</ul>':'<p class="mut">L\'armoire attend. Elle a de la place.</p>')}
 ${sec('car','📋 Carrière',`${S.st.clApps+S.st.cApps} matchs`,`<div class="attrs"><div><span>Matchs club</span><b>${S.st.clApps}</b></div><div><span>Score club</span><b>${fmt(S.st.clG,S.st.clP)}</b></div><div><span>Matchs comté</span><b>${S.st.cApps}</b></div><div><span>Score comté</span><b>${fmt(S.st.cG,S.st.cP)}</b></div><div><span>🧥 Sélections</span><b>${S.bz.caps}</b></div><div><span>Niveau max</span><b>${Math.round(Math.max(S.niveau,...S.hist.map(h=>h.o)))}</b></div><div><span>🔥 Derbys</span><b>${S.derby.tw}V · ${S.derby.tl}D</b></div><div><span>Saisons</span><b>${S.log.length}</b></div></div><div class="sec-t">Évolution du niveau</div>${ovrChart()}<div class="sec-t">Parcours</div>${parcours()}`)}
 ${sec('cs','🏟️ Club et sélection','',clubSel())}
 </div>`;
}
show=function(h){let x=h;if(x.startsWith('<!--P-->'))x+=playerCard();$app.innerHTML=x;try{window.scrollTo(0,0);}catch(e){}};
