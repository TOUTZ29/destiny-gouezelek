/* ================= v12 : album, badges, contrats de carrière, quasi-réussites, contenus à débloquer ================= */
document.head.insertAdjacentHTML('beforeend',`<style>
.album{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:6px}
@media(max-width:420px){.album{grid-template-columns:repeat(2,minmax(0,1fr))}}
.acard{border:2px solid #9fbcad;border-radius:12px;padding:8px 6px;text-align:center;background:rgba(255,255,255,.04);min-height:112px;display:flex;flex-direction:column;align-items:center;gap:2px}
.acard .ae{font-size:22px}.acard b{font-size:13px}.acard span{font-size:11.5px;opacity:.85;overflow-wrap:anywhere}.acard small{font-size:11px;opacity:.7}
.acard.r1{border-color:#5fb0ff}.acard.r2{border-color:#c18bff}.acard.r3{border-color:#f2c14e;box-shadow:0 0 12px rgba(242,193,78,.35)}
.acard.empty{border-style:dashed;opacity:.5}
.acard.holo{background:linear-gradient(135deg,rgba(255,0,180,.12),rgba(0,200,255,.12),rgba(255,230,0,.12))}
.near{border-color:#f2c14e!important}.near .kv b{white-space:nowrap}
.contract{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.08)}
.contract:last-child{border-bottom:0}
.pbar{height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px}.pbar i{display:block;height:100%;background:var(--acc,#f2c14e)}
</style>`);

/* ---------- méta étendue ---------- */
{const _m=meta;meta=function(){const m=_m();m.album=m.album||{};m.rows=m.rows||[];m.hard=!!m.hard;m.cdone=m.cdone||0;return m;};}
const own=k=>meta().owned.includes(k);
const clubOfTeam=t=>String(t).replace(/ (A|B|C|II|III|réserve)$/,'').trim();
const clubsOf=s=>new Set(s.log.map(l=>clubOfTeam(l.team))).size;
const champClubs=s=>new Set(s.log.filter(l=>l.hl.some(h=>/^🏆 Champion/.test(h))).map(l=>clubOfTeam(l.team))).size;
const avgNoteOf=s=>{const n=s.log.filter(l=>l.note!=null);return n.length?n.reduce((a,l)=>a+l.note,0)/n.length:0;};
const peakOf=s=>Math.round(Math.max(s.niveau,...s.hist.map(h=>h.o)));
const hlCount=(s,re)=>s.log.reduce((a,l)=>a+l.hl.filter(h=>re.test(h)).length,0);

/* ---------- album de cartes ---------- */
const GRPS=[['gk','🧤','Gardien·ne'],['def','🛡️','Défense'],['mid','⚙️','Milieu'],['att','🎯','Attaque']];
const ORIS=[['bzh','🏴','Bretagne'],['irl','☘️','Irlande']];const GENS=[['m','Football masculin'],['f','Football féminin']];
const RRANK={com:0,rar:1,epi:2,leg:3},RNAME=['Commune','Rare','Épique','Légendaire'],ALB_RW=[5,10,25,60],HOLO_RW=30,ROW_RW=50;
function albumUpdate(m,newly){
 const g=POSd().grp,k=`${S.origin}-${S.gender}-${g}`,r=RRANK[rarity(S.final.sc)[1]],cur=m.album[k],prev=cur?cur.r:-1,wasHolo=!!(cur&&cur.holo);
 if(!cur||r>cur.r||(r===cur.r&&S.final.sc>cur.sc))m.album[k]={r,sc:S.final.sc,n:S.name,holo:wasHolo||!!S.holo};else if(S.holo)cur.holo=true;
 const lab=`${GRPS.find(x=>x[0]===g)[2]} · ${ORIS.find(o=>o[0]===S.origin)[2]} · ${S.gender==='f'?'femmes':'hommes'}`;
 let t=0;for(let i=prev+1;i<=r;i++)t+=ALB_RW[i];if(t){m.tokens+=t;newly.push([{e:'🗂️',n:`Album : ${prev<0?'nouvelle case':'case améliorée'} ${RNAME[r]} (${lab})`},t]);}
 if(S.holo&&!wasHolo){m.tokens+=HOLO_RW;newly.push([{e:'💎',n:`Album : première holo (${lab})`},HOLO_RW]);}
 const row=`${S.origin}-${S.gender}`;if(!m.rows.includes(row)&&GRPS.every(x=>(m.album[`${row}-${x[0]}`]||{r:-1}).r>=1)){m.rows.push(row);m.tokens+=ROW_RW;newly.push([{e:'📋',n:`Équipe-type complète en Rare ou mieux (${ORIS.find(o=>o[0]===S.origin)[2]}, ${S.gender==='f'?'femmes':'hommes'})`},ROW_RW]);}
}
function albumScreen(){const s0=S;S=null;try{albumScreen0();}finally{S=s0;}}
function albumScreen0(){
 const m=meta(),A=Object.values(m.album),c=r=>A.filter(a=>a.r>=r).length;
 show(`<div class="row"><h2>🗂️ Album</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card"><div class="kpis"><div class="kpi"><b>${A.length}/16</b><span>Cases</span></div><div class="kpi"><b>${c(2)}</b><span>Épiques+</span></div><div class="kpi"><b>${c(3)}</b><span>Légendaires</span></div><div class="kpi"><b>${A.filter(a=>a.holo).length}</b><span>Holo</span></div></div>
 <p class="mut">Une case par origine, genre et poste. Chaque palier de rareté atteint pour la première fois rapporte des jetons : Commune +5, Rare +10, Épique +25, Légendaire +60, première holo +30. Une équipe-type complète (4 postes en Rare ou mieux) rapporte +50.</p></div>
 ${ORIS.map(o=>GENS.map(g=>`<div class="sec-t">${o[1]} ${o[2]} · ${g[1]}${m.rows.includes(o[0]+'-'+g[0])?' · 📋 complète':''}</div><div class="album">${GRPS.map(p=>{const a=m.album[`${o[0]}-${g[0]}-${p[0]}`];return a?`<div class="acard r${a.r}${a.holo?' holo':''}"><div class="ae">${p[1]}</div><b>${RNAME[a.r]}${a.holo?' 💎':''}</b><span>${esc(a.n)}</span><small>${a.sc} pts</small></div>`:`<div class="acard empty"><div class="ae">${p[1]}</div><b>?</b><span>${p[0]==='gk'?(g[0]==='f'?'Gardienne':'Gardien'):p[2]}</span></div>`;}).join('')}</div>`).join('')).join('')}`);
}

/* ---------- badges : paliers, jetons et badges secrets ---------- */
const BRW=[0,10,20,40];
const B12=[
 ['dictee','🖊️','Champion·ne de dictée','Gagner la finale de la dictée en breton',s=>!!s.flags.dictee,1,1],
 ['hejborg','🪜','Plus haut que Hejborg','Gagner le duel aérien contre Traston Hejborg',s=>!!s.flags.hejborg,1,1],
 ['dragons','🐉','Dragon du Trégor','Porter le maillot des Dragons du Trégor',s=>s.log.some(l=>/Dragons/.test(l.team)),1,1],
 ['phenix','🐦','Phénix','Revenir d\'une rupture des croisés et signer ensuite une saison à 7,5 ou plus',s=>{const i=s.log.findIndex(l=>l.hl.some(h=>/croisés/.test(h)));return i>=0&&s.log.slice(i+1).some(l=>(l.note||0)>=7.5);},3,1],
 ['fidele','🧭','Fidèle à sa nature','15 choix dans le sens de ton tempérament, dont 80 % heureux',s=>!!s.nat&&s.nat.f>=15&&s.nat.fh/s.nat.f>=0.8,2,0],
 ['rebelle','🔀','Contre-nature','Réussir 6 choix à contre-nature',s=>!!s.nat&&s.nat.ch>=6,2,0],
 ['d3sel','🌱','De la D3 au gwenn ha du','Débuter en D3 et être appelé·e en équipe de Bretagne',s=>s.flags.div0===3&&!!s.bz.everA,3,0],
 ['globe5','🧳','Valise toujours prête','Jouer pour 5 clubs différents',s=>clubsOf(s)>=5,2,0],
 ['onecl','❤️','Un seul maillot','Toute une carrière (20 saisons ou plus) dans le même club',s=>s.log.length>=20&&clubsOf(s)===1,3,0],
 ['poy3','👑','Triple couronne','Être élu·e meilleur·e de Bretagne 3 fois',s=>s.aw.poy>=3,3,0],
 ['champ3','🏰','Bâtisseur·se','Être champion·ne de Bretagne avec 3 clubs différents',s=>champClubs(s)>=3,3,0],
 ['cups3','🥤','Collectionneur·se de coupes','Gagner 3 Coupes de Bretagne',s=>s.tr.bzhCup>=3,3,0],
 ['old46','🦴','Increvable','Jouer jusqu\'à 46 ans ou plus',s=>s.age>=46,2,0],
 ['declic3','⚡','Toujours un déclic','Vivre 3 déclics ou chocs positifs dans une carrière',s=>hlCount(s,/^⚡ (Déclic|Un préparateur|Tu commences|Stage d|La montée fait|Le coach te fait|Une saison sans|Un recruteur|Le saut|Le niveau au-dessus|Changement d|Nouveau club|L'air irlandais)/)>=3,2,0],
 ['echo4','📚','Feuilletonnant·e','Vivre 4 suites d\'histoires dans une carrière',s=>(s.flags.echoN||0)>=4,2,0],
 ['contrats','📜','Contrats remplis','Remplir les 3 contrats d\'une carrière',s=>!!s.contracts&&s.contracts.length===3&&s.contracts.every(c=>c.ok),3,0],
 ['cardepi','🟣','Carte épique','Obtenir une carte épique ou mieux',s=>s.final&&s.final.sc>=1700,2,0],
 ['cardleg','🟡','Carte légendaire','Obtenir une carte légendaire',s=>s.final&&s.final.sc>=3200,3,0],
 ['mythe','🌟','Mythe','Score héritage de 2500 ou plus',s=>s.final&&s.final.sc>=2500,3,0]];
B12.forEach(b=>{if(!BADGES.find(x=>x[0]===b[0]))BADGES.push(b);});
const btier=b=>b[5]||(['first','jambon','paris','menez','london'].includes(b[0])?1:['legend','caps50','sam','wg','holo'].includes(b[0])?3:2);
function badgesScreen(){const s0=S;S=null;try{badgesScreen0();}finally{S=s0;}}
function badgesScreen0(){
 const m=meta(),has=b=>m.badges.includes(b[0]);
 show(`<div class="row"><h2>🏅 Badges</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card"><p><b>${m.badges.length}/${BADGES.length}</b> débloqués · chaque nouveau badge rapporte 🪙 10, 20 ou 40 selon sa difficulté. Certains sont secrets.</p></div>
 <div class="card">${[3,2,1].map(t=>`<div class="sec-t">${['','Bronze · +10','Argent · +20','Or · +40'][t]}</div>`+BADGES.filter(b=>btier(b)===t).map(b=>{const sec=b[6]&&!has(b);return `<div class="kv" style="opacity:${has(b)?1:.5}"><span>${sec?'❔':b[1]} <b>${sec?'Badge secret':b[2]}</b> <span class="mut">· ${sec?'Continue à jouer pour le découvrir…':b[3]}</span></span><b>${has(b)?'✅':'🔒'}</b></div>`;}).join('')).join('')}</div>`);
}

/* ---------- contrats de carrière (3 tirés au départ) ---------- */
const CONTRATS=[
 {id:'champ',m:'bzh',n:'Être champion·ne de Bretagne',v:s=>s.tr.bzhChamp,g:1,rw:40},
 {id:'cup',m:'bzh',n:'Gagner la Coupe de Bretagne',v:s=>s.tr.bzhCup,g:1,rw:30},
 {id:'sel',m:'bzh',n:'Être appelé·e en équipe de Bretagne',v:s=>s.bz.everA?1:0,g:1,rw:30},
 {id:'caps20',m:'bzh',n:'Atteindre 20 sélections avec la Bretagne',v:s=>s.bz.caps,g:20,rw:50},
 {id:'irl',m:'bzh',n:'Partir jouer en Irlande',v:s=>s.flags.playedIrl?1:0,g:1,rw:40},
 {id:'clubs3',m:'any',n:'Jouer pour 3 clubs différents',v:s=>clubsOf(s),g:3,rw:25},
 {id:'loyal',m:'any',n:'Ne jamais changer de club (15 saisons minimum)',v:s=>clubsOf(s)===1?Math.min(s.log.length,15):0,g:15,rw:45},
 {id:'ovr80',m:'any',n:'Atteindre 80 de niveau',v:s=>peakOf(s),g:80,rw:30},
 {id:'ovr85',m:'any',n:'Atteindre 85 de niveau',v:s=>peakOf(s),g:85,rw:55},
 {id:'age40',m:'any',n:'Jouer jusqu\'à 40 ans',v:s=>s.age,g:40,rw:25},
 {id:'note',m:'any',n:'Finir avec une note moyenne d\'au moins 6,8',v:s=>Math.round(avgNoteOf(s)*10),g:68,rw:35,f:x=>(x/10).toFixed(1).replace('.',',')},
 {id:'derby',m:'any',n:'Gagner 5 derbys',v:s=>s.derby.tw,g:5,rw:25},
 {id:'rebel',m:'any',n:'Réussir 4 choix à contre-nature',v:s=>s.nat?s.nat.ch:0,g:4,rw:35},
 {id:'prov',m:'irl',n:'Gagner un titre de province',v:s=>s.tr.prov,g:1,rw:40},
 {id:'cty8',m:'irl',n:'Jouer 8 saisons en inter-comtés',v:s=>s.countyYears,g:8,rw:40},
 {id:'allstar',m:'irl',n:'Être All-Star',v:s=>s.aw.allstar,g:1,rw:60},
 {id:'clubc',m:'irl',n:'Gagner le championnat de comté avec ton club',v:s=>s.tr.clubCounty,g:1,rw:30}];
function drawContracts(){if(S.daily||S.contracts)return;const pool=shuffle(CONTRATS.filter(c=>c.m==='any'||c.m===S.origin));const out=[];for(const c of pool){if(out.length>=3)break;if(c.id==='ovr85'&&out.some(x=>x.id==='ovr80'))continue;if(c.id==='ovr80'&&out.some(x=>x.id==='ovr85'))continue;if(c.id==='loyal'&&out.some(x=>['clubs3','irl'].includes(x.id)))continue;if(['clubs3','irl'].includes(c.id)&&out.some(x=>x.id==='loyal'))continue;out.push({id:c.id});}S.contracts=out;}
function contractHtml(final){if(!S.contracts||!S.contracts.length)return '';return `<div class="card"><h3>📜 Contrats de carrière</h3>${S.contracts.map(x=>{const c=CONTRATS.find(y=>y.id===x.id);const v=c.v(S),p=Math.min(1,v/c.g),f=c.f||(z=>z);return `<div class="contract"><div style="flex:1"><b>${c.n}</b>${final?`<div class="pbar"><i style="width:${Math.round(p*100)}%"></i></div><small class="mut">${f(Math.min(v,c.g))} / ${f(c.g)}</small>`:''}</div><b>${final?(x.ok?'✅ +'+c.rw:'❌'):'🪙 '+c.rw}</b></div>`;}).join('')}${final?'':'<p class="mut" style="margin-top:6px">Remplis-les avant la retraite pour gagner des jetons. Les trois : badge Or en plus.</p>'}</div>`;}
{const _sc=scout;scout=function(){drawContracts();_sc();if(S.hard){EV_SHIFT=-0.13;TRIDE.ne=0.25;}else{EV_SHIFT=-0.06;TRIDE.ne=0.17;}
 const btn=[...document.querySelectorAll('#app button')].find(b=>/Commencer la carrière/.test(b.textContent));if(!btn)return;
 let extra=contractHtml(false).replace('<div class="card">','<div style="text-align:left;margin-top:12px">');
 if(S.hard)extra+=`<p class="pill" style="margin-top:8px">🔥 Mode Légende : plus d'échecs, +50 % de jetons</p>`;
 if(!S.daily&&own('u_destin')&&!draft._rr)extra+=`<button class="btn sec" onclick="rerollDestin()">🎲 Retenter le destin (1 fois)</button>`;
 btn.insertAdjacentHTML('beforebegin',extra);};}
function rerollDestin(){draft._rr=1;const nm=S.name;show(`<input id="nm" value="${esc(nm)}" style="display:none">`);createCareer();}

/* ---------- contenus à débloquer ---------- */
const UNLOCK=[
 {k:'u_dragons',e:'🐉',n:'Les Dragons du Trégor',d:'Nouveau club de départ (football masculin) : les Dragons de Lannion, en D3. Une épopée à écrire.',p:250},
 {k:'u_westport',e:'🍀',n:'Le Westport Inn',d:'Nouveau métier : serveur·se au pub irlandais des bords de Vilaine. Le vestiaire t\'adore.',p:200},
 {k:'u_destin',e:'🎲',n:'Tirage du destin',d:'Au départ de chaque carrière, tu peux relancer ton profil une fois.',p:300},
 {k:'u_seconde',e:'↩️',n:'Seconde chance',d:'Une fois par carrière, rejoue un choix d\'événement qui a mal tourné.',p:450},
 {k:'u_legende',e:'🔥',n:'Mode Légende',d:'Plus d\'échecs et des choix plus durs… mais +50 % de jetons. Activable ou désactivable.',p:500}];
{const _sh=shopScreen;shopScreen=function(){_sh();const m=meta();
 document.getElementById('app').insertAdjacentHTML('beforeend',`<h3>Contenus à débloquer</h3><p class="mut">De nouvelles façons de jouer, pas de puissance en plus. Le défi du jour les ignore.</p>${UNLOCK.map(o=>`<div class="card" style="padding:12px"><div class="row"><div><b>${o.e} ${o.n}</b><p class="mut" style="margin:4px 0">${o.d}</p></div><div class="right"><div class="pill">🪙 ${o.p}</div>${m.owned.includes(o.k)?(o.k==='u_legende'?`<button class="btn small ${m.hard?'':'sec'}" onclick="toggleHard()">${m.hard?'Activé ✓':'Activer'}</button>`:'<span class="up">Débloqué ✓</span>'):`<button class="btn small sec" ${m.tokens<o.p?'disabled':''} onclick="buy('${o.k}',${o.p})">Débloquer</button>`}</div></div></div>`).join('')}`);};}
function toggleHard(){const m=meta();m.hard=!m.hard;saveMeta(m);shopScreen();}
{const st=STEPS.find(s=>s.k==='job');const o0=st.o;st.o=()=>{const r=o0();if(own('u_westport')){const j=JOBS.find(a=>a.k==='barman');if(j&&!r.some(x=>x.v==='barman'))r.push({v:j.k,n:draft.gender==='f'&&j.nf?j.nf:j.n,d:j.d+' 🍀'});}return r;};}
{const st=STEPS.find(s=>s.k==='team');const o0=st.o;st.o=()=>{const r=o0();if(draft.mode==='bzh'&&draft.gender==='m'&&own('u_dragons')&&!r.some(x=>x.v==='Dragons'))r.push({v:'Dragons',n:'Dragons du Trégor',d:'Lannion · D3 · débloqué 🐉'});return r;};}
{const _ib=initBz;initBz=function(club){if(club!=='Dragons')return _ib(club);_ib('Menez Are');S.flags.menez=0;if(!S.bz.teams.find(t=>t.club==='Dragons'))S.bz.teams.push({n:'Dragons du Trégor',club:'Dragons',city:'Lannion',div:3,str:44+rf(-3,3)});S.bz.homeClub='Dragons';S.bz.team='Dragons du Trégor';S.clubName='Dragons';S.flags.dragons=S.year;};}
{const _cc=createCareer;createCareer=function(){_cc();if(S&&!S.daily)S.hard=meta().hard&&own('u_legende');};}

/* ---------- seconde chance ---------- */
let SNAP=null;
{const _ne=nextEvent;nextEvent=function(){_ne();SNAP=null;if(!S||S.daily||!own('u_seconde')||S.flags.sc2||!S.evChoices)return;const app=document.getElementById('app');if(!/choose\(/.test(app.innerHTML))return;try{SNAP={s:JSON.stringify(S,(k,v)=>k==='evChoices'?undefined:v),ch:S.evChoices,html:app.innerHTML,c:{hl:C.hl.slice(),lb:C.lb,mok:C.mok,mko:C.mko}};}catch(e){SNAP=null;}};}
function secondChance(){if(!SNAP)return;const sn=SNAP;SNAP=null;S=JSON.parse(sn.s);S.evChoices=sn.ch;S.flags.sc2=1;C.hl=sn.c.hl;C.lb=sn.c.lb;C.mok=sn.c.mok;C.mko=sn.c.mko;D=[];show(sn.html);}

/* ---------- suivi de quelques exploits (badges) ---------- */
{const _ch=choose;choose=function(i){const id=S.evId;_ch(i);const t=document.getElementById('app').textContent;
 if(id==='dictee'&&/Zéro faute/.test(t))S.flags.dictee=1;
 if(id==='hejborg'&&/c'est toi qui catches/.test(t))S.flags.hejborg=1;
 if(SNAP&&!S.flags.sc2){const dj=D.join('');const dn=(dj.match(/class="dn"/g)||[]).length,up=(dj.match(/class="up"/g)||[]).length;const btn=[...document.querySelectorAll('#app button')].find(b=>/^Continuer/.test(b.textContent.trim()));if(btn&&dn>up)btn.insertAdjacentHTML('beforebegin','<button class="btn sec" onclick="secondChance()">↩️ Seconde chance (1 par carrière)</button>');}};}
{const t0=EV_ECHO.t;EV_ECHO.t=()=>{S.flags.echoN=(S.flags.echoN||0)+1;return t0();};}
{const _aw=awards;awards=function(){if(S.flags.div0==null&&S.mode==='bzh'&&S.bz.teams&&myT())S.flags.div0=myT().div;return _aw();};}

/* ---------- quasi-réussites ---------- */
function nearMisses(){
 const m=meta(),out=[],sc=S.final.sc;
 const T=[[700,'rare'],[1700,'épique'],[3200,'légendaire']].find(x=>sc<x[0]);if(T&&sc>=T[0]*0.7)out.push([sc/T[0],`🃏 À <b>${T[0]-sc} points</b> de la carte ${T[1]}`]);
 (S.contracts||[]).forEach(x=>{if(x.ok)return;const c=CONTRATS.find(y=>y.id===x.id),v=c.v(S),r=v/c.g,f=c.f||(z=>z);if(r>=0.6&&r<1)out.push([r,`📜 ${c.n} : <b>${f(v)} / ${f(c.g)}</b>`]);});
 const P=[['caps50',S.bz.caps,50,'sélections'],['derby',S.derby.tw,10,'derbys gagnés'],['poy3',S.aw.poy,3,'titres de meilleur·e de Bretagne'],['cups3',S.tr.bzhCup,3,'Coupes de Bretagne'],['old46',S.age,46,'ans à la retraite'],['globe5',clubsOf(S),5,'clubs'],['rebelle',S.nat?S.nat.ch:0,6,'choix réussis à contre-nature'],['legend',sc,1200,'points d\'héritage'],['mythe',sc,2500,'points d\'héritage']];
 P.forEach(([id,v,g,u])=>{const b=BADGES.find(x=>x[0]===id);if(!b||m.badges.includes(id))return;const r=v/g;if(r>=0.6&&r<1)out.push([r,`${b[1]} Badge « ${b[2]} » : <b>${v} / ${g}</b> ${u}`]);});
 const k=`${S.origin}-${S.gender}-${POSd().grp}`,a=m.album[k];if(a&&a.r<3){const nx=[700,1700,3200][a.r];if(nx&&sc<nx&&sc>=nx*0.75)out.push([sc/nx,`🗂️ Album : à <b>${nx-sc} points</b> d'améliorer la case ${GRPS.find(x=>x[0]===POSd().grp)[2]}`]);}
 return out.sort((x,y)=>y[0]-x[0]).slice(0,3).map(x=>x[1]);
}

/* ---------- fin de carrière ---------- */
function finish(){
 const sc=legacy(),ti=title(sc);S.final={sc,ti};
 if(!S.saved){S.saved=1;
  const pan=load('dg_pantheon',[]);pan.push({n:S.name,sc,ti,team:S.county?county().n:S.mode==='bzh'?myT().n:S.clubName,pos:posName(),pal:palmares().slice(0,3).map(x=>x[0]+'× '+x[1]).join(', '),d:todayKey(),daily:S.daily,r:rarity(sc)[0],holo:S.holo});pan.sort((a,b)=>b.sc-a.sc);store('dg_pantheon',pan.slice(0,30));
  if(S.daily){const k='dg_daily_'+todayKey();const b=load(k,null);if(!b||sc>b.sc)store(k,{sc,n:S.name});}
  const m=meta();const t0=m.tokens;const newly=[],newB=[];m.careers++;m.tokens+=20;newly.push([{e:'🏁',n:'Carrière terminée'},20]);
  const q=todayQuests(m);q.list.forEach(id=>{if(!q.done.includes(id)){const Q=QUESTS.find(x=>x.id===id);if(Q.ok(S)){q.done.push(id);m.tokens+=RW[Q.lvl];m.qdone++;newly.push([Q,RW[Q.lvl]]);}}});
  const w=weekly();if(!m.wdone[weekKey()]&&w.ok(S)){m.wdone[weekKey()]=1;m.tokens+=60;newly.push([w,60]);}
  LEGEND.forEach(L=>{if(!m.ldone.includes(L.id)&&L.ok(S)){m.ldone.push(L.id);m.tokens+=L.rw;newly.push([L,L.rw]);}});
  (S.contracts||[]).forEach(x=>{const c=CONTRATS.find(y=>y.id===x.id);x.ok=c.v(S)>=c.g;if(x.ok){m.tokens+=c.rw;m.cdone++;newly.push([{e:'📜',n:'Contrat : '+c.n},c.rw]);}});
  if(!S.daily)albumUpdate(m,newly);
  const tk=todayKey();if(m.streak.last!==tk){const y=new Date(Date.now()-864e5);const yk=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');m.streak.n=m.streak.last===yk?m.streak.n+1:1;m.streak.last=tk;m.streak.best=Math.max(m.streak.best,m.streak.n);const ms={3:10,7:25,14:50}[m.streak.n];if(ms){m.tokens+=ms;newly.push([{e:'🔥',n:`Série de ${m.streak.n} jours`},ms]);}}
  BADGES.forEach(b=>{if(!m.badges.includes(b[0])&&b[4](S)){m.badges.push(b[0]);newB.push(b);const r=BRW[btier(b)];m.tokens+=r;newly.push([{e:b[1],n:'Badge : '+b[2]},r]);}});
  if(S.hard&&!S.daily){const bonus=Math.round((m.tokens-t0)*0.5);if(bonus>0){m.tokens+=bonus;newly.push([{e:'🔥',n:'Bonus Mode Légende (+50 %)'},bonus]);}}
  let stars=null,val=null;if(S.daily){const o=DOBJ.find(x=>x.n===S.dobj)||DOBJ[0];val=o.v();stars=objT(o,S.mode).filter(t=>val>=t).length;m.daily[tk]=Math.max(m.daily[tk]||0,stars);}
  saveMeta(m);S.metaRes={newly,newB,stars,val,tokens:m.tokens,gain:m.tokens-t0,near:nearMisses()};
 }
 endTab='car';renderEnd();
}
{const _re=renderEnd;renderEnd=function(){_re();if(endTab!=='car')return;const mr=S.metaRes||{};const h=[...document.querySelectorAll('#app .card h3')].find(x=>x.textContent==='En chiffres');if(!h)return;
 let html=`<div class="card"><div class="row"><h3>🪙 +${mr.gain||0} jetons</h3><button class="btn small sec" onclick="endTab='quest';renderEnd()">Détail</button></div><p class="mut">Total : ${mr.tokens||meta().tokens} jetons · Album ${Object.keys(meta().album).length}/16 · Badges ${meta().badges.length}/${BADGES.length}</p></div>`;
 if(mr.near&&mr.near.length)html+=`<div class="card near"><h3>😤 Si près…</h3>${mr.near.map(n=>`<div class="kv"><span>${n}</span></div>`).join('')}<button class="btn" onclick="newCareer()">Retenter ma chance</button></div>`;
 html+=contractHtml(true);h.parentElement.insertAdjacentHTML('beforebegin',html);};}
{const _h=home;home=function(){_h();const m=meta();const p=[...document.querySelectorAll('#app button')].find(b=>/Panthéon/.test(b.textContent));if(p)p.insertAdjacentHTML('beforebegin',`<button class="btn sec" onclick="albumScreen()">🗂️ Album (${Object.keys(m.album).length}/16)</button>`);};}
/* ---------- célébration des trophées ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#celeb{position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;background:rgba(5,15,10,.78);backdrop-filter:blur(3px);animation:celIn .35s ease-out;cursor:pointer;overflow:hidden}
#celeb .cbox{position:relative;text-align:center;padding:26px 22px;max-width:360px;margin:16px;border-radius:20px;background:linear-gradient(160deg,#1d3b2a,#0f2118);border:2px solid #f2c14e;box-shadow:0 0 40px rgba(242,193,78,.45)}
#celeb .ctro{font-size:84px;line-height:1;display:inline-block;animation:celPop .7s cubic-bezier(.2,1.6,.4,1) both}
#celeb h2{margin:12px 0 6px;color:#f2c14e;font-family:Oswald,Impact,sans-serif;letter-spacing:.04em;text-transform:uppercase;font-size:26px;line-height:1.1}
#celeb p{margin:6px 0;color:#eef6f1;font-size:16px}
#celeb small{display:block;margin-top:14px;opacity:.65;font-size:13px}
#celeb i.cf{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:celFall linear forwards}
@keyframes celIn{from{opacity:0}to{opacity:1}}
@keyframes celPop{0%{transform:scale(.2) rotate(-20deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes celFall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(110vh) rotate(720deg)}}
@media (prefers-reduced-motion:reduce){#celeb,#celeb .ctro{animation:none}#celeb i.cf{display:none}}
</style>`);
const CEL_T=['Tu l\'as fait !','Historique !','Quelle soirée !','Le trophée est à vous !','On s\'en souviendra longtemps !'];
function celebrate(lines){
 const old=document.getElementById('celeb');if(old)old.remove();
 const t=S&&S.mode==='bzh'&&S.bz.teams&&myT()?myT():null;const cols=[...(t?clubCol(t.club):S&&S.county?county().c:['#f2c14e','#ffffff']),'#f2c14e','#ffffff','#111111'];
 const world=lines.some(l=>/^🌍/.test(l));const txt=lines.map(l=>esc(gTxt(l.replace(/<[^>]+>/g,'')).replace(/^(🏆|🌍)\s*/,''))).slice(0,3);
 let conf='';for(let i=0;i<70;i++)conf+=`<i class="cf" style="left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-duration:${(2.2+Math.random()*2.2).toFixed(2)}s;animation-delay:${(Math.random()*0.8).toFixed(2)}s;transform:rotate(${Math.round(Math.random()*360)}deg)"></i>`;
 const el=document.createElement('div');el.id='celeb';el.setAttribute('role','dialog');el.setAttribute('aria-label','Victoire');
 el.innerHTML=`${conf}<div class="cbox"><div class="ctro">${world?'🌍':'🏆'}</div><h2>${pick(CEL_T)}</h2>${txt.map(x=>`<p><b>${x}</b></p>`).join('')}<small>Touche pour continuer</small></div>`;
 el.onclick=()=>el.remove();document.body.appendChild(el);setTimeout(()=>{if(el.isConnected){el.style.transition='opacity .4s';el.style.opacity='0';setTimeout(()=>el.remove(),450);}},5200);
}
{const _show=show;show=function(h){_show(h);try{if(!S||!C||!C.hl||S.final)return;const n=C._cel||0;const news=C.hl.slice(n).filter(x=>/^(🏆|🌍)/.test(x));C._cel=C.hl.length;if(news.length)celebrate(news);}catch(e){}};}
/* ---------- vraies couleurs et animaux totems des clubs (v12.2) ---------- */
const BK='#111111',WH='#ffffff',JA='#f6c700',RO='#c8102e',BL='#1f4fa3',BO='#7b1e3b',VI='#6b2c91',VE='#1f7a3a',OR='#f57c00';
const CLUB12={
 'Rennes':{c:[RO,BK],t:'🪿',tn:'les Oies sauvages',p:0},
 'Nantes':{c:[JA,BK],t:'🐝',tn:'les Abeilles',p:1},
 'Lorient':{c:[OR,WH],t:'🐘',tn:'les Éléphants',p:3},
 'Vannes':{c:[BO,BL],t:'🦜',tn:'les Toucans',p:0},
 'Liffré':{c:[BK,JA],t:'🐗',tn:'les Sangliers',p:0},
 'Brest':{c:[JA,BK,WH],t:'🦁',tn:'les Lions',p:1},
 'St-Coulomb':{c:[BL,WH],t:'🐦',tn:'les Goélands',p:1},
 'Kerne':{c:['#16407f','#3d7bd9'],t:'🐏',tn:'les Béliers',p:2},
 'St-Brieuc':{c:[JA,BL],t:'🦅',tn:'les Griffons',p:2},
 'Guérande':{c:[BK,WH,BL],t:'🦫',tn:'les Castors',p:3},
 'Rostrenen':{c:[VI,'#a46ad1'],t:'🐺',tn:'les Loups',p:2},
 'Plouër-Redon':{c:[VE,OR],t:'🦊',tn:'les Renards',p:0},
 'Plouër':{c:[VE,OR],t:'🦊',tn:'les Renards',p:0},
 'Menez Are':{c:['#0f4d2a',BK,JA],t:'🦟',tn:'les C\'hwibu',p:1},
 'Dragons':{c:[JA,RO,BK],t:'🐉',tn:'les Dragons',p:2},
 'Breizh-Izel':{c:[VI,JA,BK],t:'🐺',tn:'les Loups et les Lions',p:3},
 'Chouettes Gallèses':{c:[OR,VE,WH],t:'🦉',tn:'les Chouettes',p:0},
 "Touc'n'Bee":{c:[JA,BK,BO],t:'🐝',tn:'les Abeilles et les Toucans',p:1}};
for(const k in CLUB12)CLUBCOL[k]=CLUB12[k].c;
const clubTot=c=>(CLUB12[c]||{}).t||'';
function crestPat(k,b,c){const c2=c||b;return [
 `<rect x="20" y="0" width="20" height="46" fill="${b}"/>${c?`<rect x="18.5" y="0" width="3" height="46" fill="${c}"/>`:''}`,
 [5,15,25,35].map((x,i)=>`<rect x="${x}" y="0" width="5" height="46" fill="${i%2&&c?c:b}"/>`).join(''),
 `<path d="M0 14L20 26L40 14V22L20 34L0 22Z" fill="${b}"/>${c?`<path d="M0 22L20 34L40 22V25L20 37L0 25Z" fill="${c}"/>`:''}`,
 `<rect x="0" y="0" width="40" height="12" fill="${b}"/><rect x="0" y="13" width="40" height="3" fill="${c2}"/>`][k];}
function crestSVG(club,sz,cols,abbr){const info=CLUB12[club];const cc=cols||clubCol(club);const [a,b,c]=cc;const k=info?info.p:hashStr(String(club))%4;const id='cp'+Math.floor(Math.random()*1e9);const ab=abbr||clubAbbr(club);const tot=!cols&&info?info.t:'';
 const tc=lum(a)>0.6?'#111':'#fff';const sc=tc==='#111'?'rgba(255,255,255,.7)':'rgba(0,0,0,.6)';
 const mid=tot?`<text x="20" y="${sz>=34?24:28}" text-anchor="middle" font-size="${sz>=34?15:19}">${tot}</text>${sz>=34?`<text x="20" y="37" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="7" fill="${tc}" stroke="${sc}" stroke-width="2" paint-order="stroke">${ab}</text>`:''}`:`<text x="20" y="27" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="${ab.length>3?9:11}" fill="${tc}" stroke="${sc}" stroke-width="2.4" paint-order="stroke">${ab}</text>`;
 return `<svg class="crest" viewBox="0 0 40 46" width="${sz}" height="${Math.round(sz*1.15)}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><path d="${SHIELD}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="46" fill="${a}"/>${crestPat(k,b,c)}</g><path d="${SHIELD}" fill="none" stroke="${c&&!tot?c:'#fff'}" stroke-opacity=".9" stroke-width="1.6"/>${mid}</svg>`;}
function crestCanvas(x,key,cx,cy,s,cols,abbr){const info=CLUB12[key];const [a,b,c]=cols||clubCol(key);const k=info?info.p:hashStr(String(key))%4;const ab=abbr||clubAbbr(key);const tot=info?info.t:'';
 x.save();x.translate(cx-s/2,cy-s*1.15/2);x.scale(s/40,s/40);const p=new Path2D(SHIELD);x.save();x.clip(p);x.fillStyle=a;x.fillRect(0,0,40,46);x.fillStyle=b;
 if(k===0){x.fillRect(20,0,20,46);if(c){x.fillStyle=c;x.fillRect(18.5,0,3,46);}}else if(k===1)[5,15,25,35].forEach((v,i)=>{x.fillStyle=i%2&&c?c:b;x.fillRect(v,0,5,46);});else if(k===2){x.fill(new Path2D('M0 14L20 26L40 14V22L20 34L0 22Z'));if(c){x.fillStyle=c;x.fill(new Path2D('M0 22L20 34L40 22V25L20 37L0 25Z'));}}else{x.fillRect(0,0,40,12);x.fillStyle=c||b;x.fillRect(0,13,40,3);}
 x.restore();x.lineWidth=1.6;x.strokeStyle='rgba(255,255,255,.9)';x.stroke(p);x.textAlign='center';
 if(tot){x.font='15px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.fillText(tot,20,25);}
 const tc=lum(a)>0.6?'#111':'#fff';x.font=`700 ${tot?7:11}px Oswald,Impact,sans-serif`;x.lineWidth=tot?2:2.4;x.strokeStyle=tc==='#111'?'rgba(255,255,255,.7)':'rgba(0,0,0,.6)';x.strokeText(ab,20,tot?37:27);x.fillStyle=tc;x.fillText(ab,20,tot?37:27);x.restore();}
function stripe(){const c=county();let cols;if(S.afl.active)cols=['#0b3d91','#f2c14e'];else if(S.mode==='irl'&&c)cols=c.c;else if(S.mode==='fra')cols=['#0b2a5b','#ffffff','#d62828'];else{const t=S.bz&&S.bz.teams&&myT();const cc=t?clubCol(t.club):['#111','#fff'];cols=cc.length>2?cc:[cc[0],cc[1],cc[0],cc[1]];}return `<div class="stripe">${cols.map(x=>`<i style="background:${x}"></i>`).join('')}</div>`;}
{const st=STEPS.find(s=>s.k==='team');const o0=st.o;st.o=()=>o0().map(o=>CLUB12[o.v]&&draft.mode!=='irl'?{...o,d:`${CLUB12[o.v].t} ${CLUB12[o.v].tn} · ${o.d}`}:o);}
CLUBABR['Vannes']='VAN';

const TOTKEY={'Rennes': 'oie', 'Nantes': 'abeille', 'Lorient': 'elephant', 'Vannes': 'toucan', 'Liffré': 'sanglier', 'Brest': 'lion', 'St-Coulomb': 'goeland', 'Kerne': 'belier', 'St-Brieuc': 'griffon', 'Guérande': 'castor', 'Rostrenen': 'loup', 'Plouër-Redon': 'renard', 'Plouër': 'renard', 'Menez Are': 'chwibu', 'Dragons': 'dragon', 'Breizh-Izel': 'louplion', 'Chouettes Gallèses': 'chouette', "Touc'n'Bee": 'toucanbee'};
const TOTFG={Dragons:'#c8102e'};

function giCol(a,b,club){if(club==='Dragons')return '#c8102e';const cr=(x,y)=>{const A=lum(x)+.05,B=lum(y)+.05;return A>B?A/B:B/A;};if(b&&cr(b,a)>=1.9&&!(club==='Rennes'))return b;return lum(a)<0.62?'#ffffff':'#1b1a19';}
function giUse(k,x,y,s,fill,flip){const sc=s/512;const st=lum(fill)>0.5?'#1b1a19':'#ffffff';return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)})${flip?` translate(${s} 0) scale(-1 1)`:''} scale(${sc.toFixed(5)})"><path d="${GI[k]}" fill="${fill}" stroke="${st}" stroke-width="26" stroke-linejoin="round" paint-order="stroke"/></g>`;}
const GI_COMBO={louplion:[['loup',0],['lion',1]],toucanbee:[['toucan',0],['abeille',0]]};
function totemMed(club,a,b){const key=TOTKEY[club];if(!key)return '';const R=14.6,cx=20,cy=22,fg=giCol(a,b,club);let ic='';
 if(GI[key]){const s=R*1.65;ic=giUse(key,cx-s/2,cy-s/2,s,fg);}
 else if(GI_COMBO[key]){const [m,n]=GI_COMBO[key];if(key==='toucanbee'){const s=R*1.3;ic=giUse(m[0],cx-s/2-2.6,cy-s/2-1.2,s,fg)+giUse(n[0],cx+2.6,cy+1.6,R*.58,fg);}else{const s=R*1.12;ic=giUse(m[0],cx-s-0.3,cy-s/2,s,fg,m[1])+giUse(n[0],cx+0.3,cy-s/2,s,fg,n[1]);}}
 else return '';
 return ic;}
function crestSVG(club,sz,cols,abbr){const info=CLUB12[club];const cc=cols||clubCol(club);const [a,b,c]=cc;const k=info?info.p:hashStr(String(club))%4;const id='cp'+Math.floor(Math.random()*1e9);const ab=abbr||clubAbbr(club);const med=!cols?totemMed(club,a,b):'';
 const tc=lum(a)>0.6?'#111':'#fff';const sc=tc==='#111'?'rgba(255,255,255,.7)':'rgba(0,0,0,.6)';
 const mid=med?med:`<text x="20" y="27" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-weight="700" font-size="${ab.length>3?9:11}" fill="${tc}" stroke="${sc}" stroke-width="2.4" paint-order="stroke">${ab}</text>`;
 return `<svg class="crest" viewBox="0 0 40 46" width="${sz}" height="${Math.round(sz*1.15)}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><path d="${SHIELD}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="46" fill="${a}"/>${crestPat(k,b,c)}</g><path d="${SHIELD}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.6"/>${mid}</svg>`;}
let CREST_IMG=null;
{const _cc=crestCanvas;crestCanvas=function(x,key,cx,cy,s,cols,abbr){if(CREST_IMG){x.drawImage(CREST_IMG,cx-s/2,cy-s*1.15/2,s,s*1.15);return;}return _cc(x,key,cx,cy,s,cols,abbr);};}
{const _si=shareImg;shareImg=function(){const bt=S.mode==='bzh'&&S.bz.teams&&myT()?myT():null;CREST_IMG=null;if(!bt||!TOTKEY[bt.club]||typeof Image==='undefined')return _si();
 const img=new Image();let done=false;const go=ok=>{if(done)return;done=true;CREST_IMG=ok?img:null;try{_si();}finally{CREST_IMG=null;}};img.onload=()=>go(true);img.onerror=()=>go(false);setTimeout(()=>go(false),1500);
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(crestSVG(bt.club,400));};}
{const st=STEPS.find(s=>s.k==='team');st.o=((o1)=>()=>o1().map(o=>o.d?{...o,d:o.d.replace(/^\S+ (les )/,'$1')}:o))(st.o);}
