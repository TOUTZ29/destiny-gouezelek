/* ================= v4 : méta (jetons, quêtes, boutique) ================= */
function hashStr(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function meta(){const m=load('dg_meta',null)||{};return Object.assign({tokens:0,owned:[],eq:[],theme:'',frame:'',streak:{last:'',n:0,best:0},qdone:0,badges:[],q:null,daily:{},wdone:{},ldone:[],careers:0},m);}
function saveMeta(m){store('dg_meta',m);}
function weekKey(){const d=new Date();const j=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-S'+Math.ceil(((d-j)/864e5+j.getDay()+1)/7);}
function todayQuests(m){const k=todayKey();if(!m.q||m.q.date!==k){const r=mulberry(hashStr('q'+k));const by=l=>QUESTS.filter(q=>q.lvl===l);const pk=a=>a[Math.floor(r()*a.length)].id;m.q={date:k,list:[pk(by('easy')),pk(by('med')),pk(by('hard'))],done:[]};saveMeta(m);}return m.q;}
function weekly(){const r=mulberry(hashStr('w'+weekKey()));return WEEKLY[Math.floor(r()*WEEKLY.length)];}
function applyTheme(){const m=meta();document.body.className=m.theme?'th-'+m.theme:'';}
function dailyPreview(){const keepR=R,keepD=draft,keepS=S;S=null;R=mulberry(dateSeed());draft={};for(const st of STEPS){draft[st.k]=pick(st.o()).v;}const pv=draft;draft=keepD;R=keepR;S=keepS;return pv;}
function dailyObj(mode){const r=mulberry(hashStr('o'+todayKey()));const pool=DOBJ.filter(o=>!(o.bzh&&mode!=='bzh')&&!(o.irl&&mode!=='irl'));return pool[Math.floor(r()*pool.length)];}
function slots(){return meta().owned.includes('slot3')?3:2;}
function buy(k,price){const m=meta();if(m.owned.includes(k)||m.tokens<price)return;m.tokens-=price;m.owned.push(k);saveMeta(m);shopScreen();}
function equipPerk(k){const m=meta();if(!m.owned.includes(k))return;if(m.eq.includes(k))m.eq=m.eq.filter(x=>x!==k);else if(m.eq.length<slots())m.eq.push(k);saveMeta(m);shopScreen();}
function setCosm(type,k){const m=meta();if(k&&!m.owned.includes(k))return;m[type]=m[type]===k?'':k;saveMeta(m);applyTheme();shopScreen();}
function rerollQuest(i){const m=meta();if(m.tokens<50)return;const q=todayQuests(m);const cur=QUESTS.find(x=>x.id===q.list[i]);const alt=QUESTS.filter(x=>x.lvl===cur.lvl&&!q.list.includes(x.id));if(!alt.length)return;m.tokens-=50;q.list[i]=alt[Math.floor(Math.random()*alt.length)].id;saveMeta(m);questsScreen();}

function home(){
 applyTheme();const m=meta();const best=load('dg_daily_'+todayKey(),null);const pan=load('dg_pantheon',[]);const q=todayQuests(m);
 const pv=dailyPreview();const ob=dailyObj(pv.mode);const pp=POS.find(x=>x.k===pv.pos);
 const st=(m.daily[todayKey()]||0);
 show(`<div class="row" style="align-items:center;margin-bottom:10px"><button class="btn small sec" onclick="settingsScreen()">⚙ Réglages</button><span class="pill" style="font-size:13px">🪙 ${m.tokens} jetons</span></div>
 <div class="card hero"><div class="tag">Football gaélique · carrière</div><h1>Destiny<br>Gouezelek</h1><p class="mut">De 16 ans à la retraite, écris une carrière de football gaélique, saison après saison. De ta paroisse à Croke Park, ou de la D3 bretonne au maillot gwenn ha du. Chaque choix compte.</p>
 <button class="btn" onclick="newCareer()">Nouvelle carrière</button>${m.eq.length?`<p class="mut">Atouts équipés : ${m.eq.map(k=>PERKS.find(p=>p.k===k).e).join(' ')}</p>`:''}</div>
 <div class="card" style="border-color:#c0392b"><div class="row"><h3 style="color:#ff8a7a">Défi du jour</h3><span class="mut">${st?'⭐'.repeat(st):'Pas encore tenté aujourd\'hui'}</span></div>
 <p><span class="pill">${pv.mode==='irl'?'☘️ '+CTY(pv.team).n:'🏴 '+esc(pv.team)}</span><span class="pill">${pv.gender==='f'&&pp.nf?pp.nf:pp.n}</span><span class="pill">${ADO.find(a=>a.k===pv.ado).n}</span></p>
 <p class="mut">Objectif du jour : <b>${ob.n}</b> · ⭐ ${objT(ob,pv.mode)[0]} · ⭐⭐ ${objT(ob,pv.mode)[1]} · ⭐⭐⭐ ${objT(ob,pv.mode)[2]}</p><p class="mut">Même profil pour tout le monde, sans atouts.${best?` Ton record : ${best.sc}.`:''}</p>
 <button class="btn" style="background:#e05a4a;color:#fff" onclick="startDaily()">Jouer maintenant</button></div>
 <div class="card"><div class="row"><h3>🎯 Quêtes du jour</h3><button class="btn small sec" onclick="questsScreen()">Voir plus</button></div>
 ${q.list.map(id=>{const Q=QUESTS.find(x=>x.id===id);return `<div class="kv"><span>${Q.e} <b>${Q.n}</b> <span class="mut">· ${Q.d}</span></span><b>${q.done.includes(id)?'✅':'+'+RW[Q.lvl]}</b></div>`;}).join('')}</div>
 <div class="grid2"><button class="btn sec" onclick="shopScreen()">🛒 Boutique</button><button class="btn sec" onclick="badgesScreen()">🏅 Badges (${m.badges.length}/${BADGES.length})</button></div>
 <button class="btn sec" onclick="pantheon()">🏛️ Panthéon (${pan.length})</button>
 <div class="foot">Version bêta · jeu de fiction · niveaux bretons inspirés de gaelicbreizh.bzh · sauvegarde dans ce navigateur</div>`);
}
function questsScreen(){
 const m=meta();const q=todayQuests(m);const w=weekly();
 show(`<div class="row"><h2>Quêtes</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card hero"><div class="big">🕯️ ${m.streak.n}</div><small>jour(s) de série</small><p class="mut">Prochains paliers : 3 jours → +10 🪙 · 7 jours → +25 🪙 · 14 jours → +50 🪙</p>
 <div class="kpis"><div class="kpi"><b>${m.streak.best}</b><span>Record</span></div><div class="kpi"><b>${m.qdone}</b><span>Quêtes</span></div><div class="kpi"><b>🪙 ${m.tokens}</b><span>Jetons</span></div></div></div>
 <div class="sec-t">🎯 Quêtes du jour</div>
 ${q.list.map((id,i)=>{const Q=QUESTS.find(x=>x.id===id);const dn=q.done.includes(id);return `<div class="card" style="padding:12px"><div class="row"><div>${Q.e} <b>${Q.n}</b> <span class="pill">${{easy:'Facile',med:'Moyen',hard:'Difficile'}[Q.lvl]}</span><p class="mut" style="margin:4px 0">${Q.d}</p>${dn?'':`<button class="btn small sec" ${m.tokens<50?'disabled':''} onclick="rerollQuest(${i})">Relancer (50 🪙)</button>`}</div><b>${dn?'✅':'+'+RW[Q.lvl]}</b></div></div>`;}).join('')}
 <div class="sec-t">🏅 Défi de la semaine</div><div class="card" style="padding:12px"><div class="row"><div>${w.e} <b>${w.n}</b><p class="mut" style="margin:4px 0">${w.d}</p></div><b>${m.wdone[weekKey()]?'✅':'+60'}</b></div></div>
 <div class="sec-t">👑 Défis légendaires</div>${LEGEND.map(L=>`<div class="card" style="padding:12px;border-color:var(--acc)"><div class="row"><div>${L.e} <b>${L.n}</b><p class="mut" style="margin:4px 0">${L.d}</p></div><b>${m.ldone.includes(L.id)?'✅':'+'+L.rw}</b></div></div>`).join('')}
 <p class="mut">Termine une carrière pour valider tes quêtes. Elles changent chaque jour : reviens pour garder ta série 🔥</p>`);
}
function shopScreen(){
 const m=meta();const own=k=>m.owned.includes(k);
 const item=(o,act)=>`<div class="card" style="padding:12px"><div class="row"><div><b>${o.e} ${o.n}</b><p class="mut" style="margin:4px 0">${o.d}</p></div><div class="right"><div class="pill">🪙 ${o.p}</div>${act}</div></div></div>`;
 show(`<div class="row"><h2>Boutique</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card"><p><b>🪙 ${m.tokens} jeton(s)</b></p><p class="mut">Gagne des jetons en validant des quêtes. Dépense-les pour débloquer des atouts, puis équipe-en jusqu'à ${slots()} pour tes prochaines carrières. <i>Le défi du jour les ignore : il reste équitable pour tout le monde.</i></p></div>
 <h3>Atouts de carrière (${m.eq.length}/${slots()} équipés)</h3>
 ${PERKS.map(o=>item(o,own(o.k)?`<button class="btn small ${m.eq.includes(o.k)?'':'sec'}" onclick="equipPerk('${o.k}')">${m.eq.includes(o.k)?'Équipé ✓':'Équiper'}</button>`:`<button class="btn small sec" ${m.tokens<o.p?'disabled':''} onclick="buy('${o.k}',${o.p})">Débloquer</button>`)).join('')}
 <h3>Améliorations</h3>${UPGR.map(o=>item(o,own(o.k)?'<span class="up">Débloqué ✓</span>':`<button class="btn small sec" ${m.tokens<o.p?'disabled':''} onclick="buy('${o.k}',${o.p})">Débloquer</button>`)).join('')}
 <h3>Collection · cadres de carte</h3><p class="mut">Pure décoration, aucun effet sur le jeu.</p>${FRAMES.map(o=>item(o,own(o.k)?`<button class="btn small ${m.frame===o.k?'':'sec'}" onclick="setCosm('frame','${o.k}')">${m.frame===o.k?'Utilisé ✓':'Utiliser'}</button>`:`<button class="btn small sec" ${m.tokens<o.p?'disabled':''} onclick="buy('${o.k}',${o.p})">Débloquer</button>`)).join('')}
 <h3>Collection · thèmes</h3>${THEMES.map(o=>item(o,own(o.k)?`<button class="btn small ${m.theme===o.k?'':'sec'}" onclick="setCosm('theme','${o.k}')">${m.theme===o.k?'Utilisé ✓':'Utiliser'}</button>`:`<button class="btn small sec" ${m.tokens<o.p?'disabled':''} onclick="buy('${o.k}',${o.p})">Débloquer</button>`)).join('')}`);
}
function badgesScreen(){const m=meta();show(`<div class="row"><h2>Badges</h2><button class="btn small sec" onclick="home()">← Retour</button></div><div class="card">${BADGES.map(b=>`<div class="kv" style="opacity:${m.badges.includes(b[0])?1:.45}"><span>${b[1]} <b>${b[2]}</b> <span class="mut">· ${b[3]}</span></span><b>${m.badges.includes(b[0])?'✅':'🔒'}</b></div>`).join('')}</div>`);}
function settingsScreen(){show(`<div class="row"><h2>Réglages</h2><button class="btn small sec" onclick="home()">← Retour</button></div><div class="card"><div class="kv"><span>Langue</span><b>Français</b></div><div class="kv"><span>Thème</span><b>${(THEMES.find(t=>t.k===meta().theme)||{n:'Classique'}).n}</b></div><p class="mut" style="margin-top:8px">Les thèmes et cadres se changent dans la boutique. Tes carrières, jetons et badges sont sauvegardés dans ce navigateur.</p><button class="btn sec" onclick="if(this.dataset.c){localStorage.clear();home();}else{this.dataset.c=1;this.textContent='Touche encore pour confirmer'}">🗑️ Effacer mes données</button></div>`);}
