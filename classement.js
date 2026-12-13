/* Destiny Gouezelek : classement du défi du jour (site uniquement).
   Chaque joueur connecté avec Google envoie son meilleur résultat du jour ; tout le monde peut lire le classement.
   Stockage : Firestore, daily/{AAAA-MM-JJ}/scores/{uid} = { p: pseudo choisi par l'utilisateur, n: nom du joueur ou de la joueuse dans le jeu, v: valeur de l'objectif,
   sc: score héritage, st: étoiles, k: clé de tri (v puis sc), m: mode, g: genre, ts: date }.
   Sont publiés le pseudo choisi et le nom fictif de la carrière, jamais le nom ni l'adresse du compte Google. */
(function(){
'use strict';
const PROJECT='destiny-gouezelek';
const BASE=`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const TOP=20;
const sortKey=(v,sc)=>Math.max(0,Math.min(99999,Math.round(v||0)))*100000+Math.max(0,Math.min(99999,Math.round(sc||0)));
const cleanName=n=>String(n||'Anonyme').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,24)||'Anonyme';
const day=()=>todayKey();
let cache={day:null,t:0,rows:null};
const PSK='dg_pseudo';
const cleanPseudo=p=>String(p||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,20);
function pseudo(){try{return cleanPseudo(localStorage.getItem(PSK));}catch(e){return '';}}
function setPseudo(p){p=cleanPseudo(p);if(p.length<2)return false;try{localStorage.setItem(PSK,p);}catch(e){}return true;}
function pseudoField(id,btn,cb){return `<div style="display:flex;gap:8px;margin-top:8px"><input id="${id}" maxlength="20" placeholder="Ton pseudo" value="${esc(pseudo())}" style="flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:var(--txt);font:600 15px Inter"><button class="btn small" style="width:auto;margin:0" onclick="${cb}">${btn}</button></div>`;}

/* lecture : les 20 meilleurs du jour (lecture publique, sans connexion) */
async function fetchTop(force){if(!force&&cache.day===day()&&cache.rows&&Date.now()-cache.t<60000)return cache.rows;
  const r=await fetch(`${BASE}/daily/${day()}:runQuery`,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({structuredQuery:{from:[{collectionId:'scores'}],orderBy:[{field:{fieldPath:'k'},direction:'DESCENDING'}],limit:TOP}})});
  if(!r.ok)throw new Error('classement '+r.status);const j=await r.json();
  const rows=j.filter(x=>x.document).map(x=>{const f=x.document.fields||{};const iv=k=>+(f[k]&&(f[k].integerValue??f[k].doubleValue)||0);
    return {id:x.document.name.split('/').pop(),p:(f.p&&f.p.stringValue)||'Anonyme',n:(f.n&&f.n.stringValue)||'',v:iv('v'),sc:iv('sc'),st:iv('st'),m:(f.m&&f.m.stringValue)||'',g:(f.g&&f.g.stringValue)||''};});
  cache={day:day(),t:Date.now(),rows};return rows;}

/* écriture : seulement si connecté, et seulement si c'est mieux que ce qui est déjà enregistré aujourd'hui */
async function submit(res){const C=window.DGCloud;const u=C&&C.user&&C.user();if(!u||!res)return {ok:false,why:'off'};if(!pseudo())return {ok:false,why:'pseudo'};
  const t=await u.getIdToken();const url=`${BASE}/daily/${day()}/scores/${u.uid}`;const k=sortKey(res.v,res.sc);
  try{const g=await fetch(url,{headers:{Authorization:'Bearer '+t}});if(g.ok){const j=await g.json();const old=+((j.fields||{}).k||{}).integerValue||0;if(old>=k)return {ok:true,kept:true};}}catch(e){}
  const body={fields:{p:{stringValue:pseudo()},n:{stringValue:cleanName(res.n)},v:{integerValue:String(Math.round(res.v||0))},sc:{integerValue:String(Math.round(res.sc||0))},st:{integerValue:String(res.st||0)},
    k:{integerValue:String(k)},m:{stringValue:res.m||''},g:{stringValue:res.g||''},ts:{integerValue:String(Date.now())}}};
  const w=await fetch(url,{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify(body)});
  cache.t=0;return {ok:w.ok};}

/* écran du classement */
function objName(){try{const o=dailyObj((S&&S.mode)||'bzh');return o?o.n:'';}catch(e){return '';}}
function rowsHTML(rows,meId){if(!rows.length)return '<p class="mut">Personne n\'a encore relevé le défi aujourd\'hui. À toi d\'ouvrir le bal !</p>';
  const medal=i=>['🥇','🥈','🥉'][i]||`${i+1}.`;
  return rows.map((r,i)=>`<div class="kv" style="${r.id===meId?'background:rgba(242,193,78,.12);border-radius:8px;padding:6px 8px;margin:0 -8px':''}"><span>${medal(i)} <b>${esc(r.p)}</b> <span class="mut">avec ${esc(r.n)} ${r.g==='f'?'♀':'♂'} ${'⭐'.repeat(r.st)}</span></span><span><b>${r.v}</b> <span class="mut">· ${r.sc} pts</span></span></div>`).join('');}
async function screen(){const sv=S;S=null;const C=window.DGCloud;const u=C&&C.user&&C.user();
  show(`<div class="row"><h2>🏆 Classement du jour</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
  <div class="card"><p class="mut" style="margin:0 0 8px">Défi du ${new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} · même profil pour tout le monde. Classement selon l'objectif du jour, puis le score héritage.</p><div id="lbRows"><p class="mut">Chargement…</p></div></div>
  ${u?`<div class="card"><p class="mut" style="margin:0">Ton pseudo au classement${pseudo()?'':' (à choisir avant ton premier défi)'} :</p>${pseudoField('psScreen','OK',"DGClassement.savePseudo('psScreen')")}<p id="psMsg" class="mut" style="margin:6px 0 0"></p></div>`:`<div class="card"><p style="margin:0 0 8px">Pour apparaître au classement, connecte-toi avec Google. Seuls ton pseudo et le nom de ta joueuse ou de ton joueur seront affichés.</p><button class="btn" onclick="DGCloud.login()">Se connecter avec Google</button></div>`}`);S=sv;
  try{const rows=await fetchTop(true);const el=document.getElementById('lbRows');if(el)el.innerHTML=rowsHTML(rows,u&&u.uid);}
  catch(e){const el=document.getElementById('lbRows');if(el)el.innerHTML='<p class="mut">Le classement ne répond pas pour l\'instant. Réessaie plus tard.</p>';}}

/* accueil : bouton dans la carte du défi du jour */
const _home=home;home=function(){_home.apply(this,arguments);try{const h=[...document.querySelectorAll('#app h3')].find(x=>/Défi du jour/.test(x.textContent));
  const card=h&&h.closest('.card');if(card&&!document.getElementById('lbBtn'))card.insertAdjacentHTML('beforeend',`<button id="lbBtn" class="btn small sec" onclick="DGClassement.screen()">🏆 Classement du jour</button>`);}catch(e){}};

/* fin d'un défi du jour : envoi du résultat et place au classement */
const _re=renderEnd;renderEnd=function(){_re.apply(this,arguments);try{if(!S||!S.daily||!S.final||endTab!=='car'||document.getElementById('lbEnd'))return;
  const app=document.getElementById('app');const C=window.DGCloud;const u=C&&C.user&&C.user();
  app.insertAdjacentHTML('beforeend',`<div id="lbEnd" class="card"><h3>🏆 Classement du jour</h3><p id="lbEndTxt" class="mut">${u?'Envoi de ton résultat…':'Connecte-toi avec Google pour apparaître au classement.'}</p><button class="btn small sec" onclick="DGClassement.screen()">Voir le classement</button></div>`);
  if(!u)return;const mr=S.metaRes||{};
  const res={n:S.name,v:mr.val||0,sc:S.final.sc,st:mr.stars||0,m:S.mode,g:S.gender};LAST=res;
  if(!pseudo()){const el=document.getElementById('lbEndTxt');el.innerHTML=`Choisis un pseudo pour apparaître au classement (il sera affiché avec le nom de ${S.gender==='f'?'ta joueuse':'ton joueur'}) :`+pseudoField('psEnd','Envoyer',"DGClassement.savePseudo('psEnd',true)");return;}
  send(res);}catch(e){}};
let LAST=null;
function send(res){const C=window.DGCloud;const u=C&&C.user&&C.user();if(!u)return;
  submit(res).then(async r=>{const el=document.getElementById('lbEndTxt');if(!el)return;if(!r.ok){el.textContent='Résultat non envoyé (connexion ?). Réessaie plus tard.';return;}
    try{const rows=await fetchTop(true);const i=rows.findIndex(x=>x.id===u.uid);el.innerHTML=i>=0?`Tu es <b>${i+1}${i?'e':'er·e'}</b> sur ${rows.length>=TOP?'les '+TOP+' premiers':rows.length} aujourd'hui.${r.kept?' (Ton meilleur résultat du jour est conservé.)':''}`:'Résultat envoyé. Tu n\'es pas encore dans les '+TOP+' premiers : retente ta chance demain !';}catch(e){el.textContent='Résultat envoyé.';}
  }).catch(()=>{const el=document.getElementById('lbEndTxt');if(el)el.textContent='Résultat non envoyé (connexion ?).';});}
function savePseudo(id,andSend){const el=document.getElementById(id);if(!el)return;if(!setPseudo(el.value)){const m=document.getElementById(andSend?'lbEndTxt':'psMsg');if(m&&!andSend)m.textContent='2 caractères minimum.';else if(el)el.style.outline='2px solid var(--bad)';return;}
  if(andSend&&LAST){const t=document.getElementById('lbEndTxt');if(t)t.textContent='Envoi de ton résultat…';send(LAST);}else{const m=document.getElementById('psMsg');if(m)m.textContent='✅ Pseudo enregistré.';}}

/* réglages : le pseudo se change aussi dans la rubrique Compte Google */
const _st=settingsScreen;settingsScreen=function(){_st.apply(this,arguments);try{const C=window.DGCloud;const u=C&&C.user&&C.user();const box=document.getElementById('dgcSet');if(!u||!box||document.getElementById('psSet'))return;
  box.insertAdjacentHTML('beforeend',`<p class="mut" style="margin:10px 0 0">Pseudo au classement du défi du jour :</p>${pseudoField('psSet','OK',"DGClassement.savePseudo('psSet')")}<p id="psMsg" class="mut" style="margin:6px 0 0"></p>`);}catch(e){}};
window.DGClassement={screen,fetchTop,submit,savePseudo,_sortKey:sortKey};
if(!S&&document.querySelector('#app'))home();
})();
