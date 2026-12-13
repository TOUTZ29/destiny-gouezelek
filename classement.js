/* Destiny Gouezelek : classements (site uniquement).
   1. Défi du jour : daily/{AAAA-MM-JJ}/scores/{uid} = { p, n, v, sc, st, k, m, g, ts } (k : objectif du jour puis score héritage).
   2. Meilleures carrières : best/{période}/scores/{uid} = { p, n, sc, ti, m, g, h, ts }, une période par jour (j-AAAA-MM-JJ),
      par semaine (s-AAAA-SNN, semaine ISO) et par mois (m-AAAA-MM). Chaque joueur n'y figure qu'une fois : sa meilleure carrière.
      Les carrières du défi du jour n'y comptent pas (elles ont leur propre classement).
   p : pseudo choisi par l'utilisateur ; n : nom fictif de la joueuse ou du joueur ; jamais le nom ni l'adresse du compte Google.
   Lecture publique ; écriture seulement par le joueur connecté, et seulement si le nouveau résultat est meilleur. */
(function(){
'use strict';
const PROJECT='destiny-gouezelek';
const BASE=`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const TOP=20;
const clamp=x=>Math.max(0,Math.min(99999,Math.round(x||0)));
const sortKey=(v,sc)=>clamp(v)*100000+clamp(sc);
const cleanName=n=>String(n||'Anonyme').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,24)||'Anonyme';
const cleanTitle=t=>String(t||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,60);
const day=()=>todayKey();
const p2=x=>String(x).padStart(2,'0');
function weekKey(d){d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const dn=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-dn+3);
  const y=t.getUTCFullYear();const w=1+Math.floor((t-Date.UTC(y,0,1))/864e5/7);return y+'-S'+p2(w);}
function monthKey(d){d=d||new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1);}
const PER={j:{k:()=>'j-'+day(),t:'Jour',l:'aujourd\'hui'},s:{k:()=>'s-'+weekKey(),t:'Semaine',l:'cette semaine'},m:{k:()=>'m-'+monthKey(),t:'Mois',l:'ce mois-ci'}};
const coll=tab=>tab==='defi'?`daily/${day()}`:`best/${PER[tab].k()}`;

const PSK='dg_pseudo';
const cleanPseudo=p=>String(p||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,20);
function pseudo(){try{return cleanPseudo(localStorage.getItem(PSK));}catch(e){return '';}}
function setPseudo(p){p=cleanPseudo(p);if(p.length<2)return false;try{localStorage.setItem(PSK,p);}catch(e){}return true;}
function pseudoField(id,btn,cb){return `<div style="display:flex;gap:8px;margin-top:8px"><input id="${id}" maxlength="20" placeholder="Ton pseudo" value="${esc(pseudo())}" style="flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:var(--txt);font:600 15px Inter"><button class="btn small" style="width:auto;margin:0" onclick="${cb}">${btn}</button></div>`;}
const me=()=>{const C=window.DGCloud;return C&&C.user&&C.user();};

/* ---------- lecture (publique, sans connexion) ---------- */
const cache={};
async function fetchTop(tab,force){tab=tab||'defi';if(force===undefined&&typeof tab==='boolean'){force=tab;tab='defi';}
  const c=coll(tab),hit=cache[c];if(!force&&hit&&Date.now()-hit.t<60000)return hit.rows;
  const r=await fetch(`${BASE}/${c}:runQuery`,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({structuredQuery:{from:[{collectionId:'scores'}],orderBy:[{field:{fieldPath:tab==='defi'?'k':'sc'},direction:'DESCENDING'}],limit:TOP}})});
  if(!r.ok)throw new Error('classement '+r.status);const j=await r.json();
  const rows=j.filter(x=>x.document).map(x=>{const f=x.document.fields||{};const iv=k=>+(f[k]&&(f[k].integerValue??f[k].doubleValue)||0);const sv=k=>(f[k]&&f[k].stringValue)||'';
    return {id:x.document.name.split('/').pop(),p:sv('p')||'Anonyme',n:sv('n'),v:iv('v'),sc:iv('sc'),st:iv('st'),ti:sv('ti'),m:sv('m'),g:sv('g'),h:!!(f.h&&f.h.booleanValue)};});
  cache[c]={t:Date.now(),rows};return rows;}

/* ---------- écriture ---------- */
async function putIfBetter(u,t,path,k,kf,fields){const url=`${BASE}/${path}/${u.uid}`;
  try{const g=await fetch(url,{headers:{Authorization:'Bearer '+t}});if(g.ok){const j=await g.json();const old=+(((j.fields||{})[kf]||{}).integerValue)||0;if(old>=k)return {ok:true,kept:true};}}catch(e){}
  const w=await fetch(url,{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields})});
  delete cache[path];return {ok:w.ok};}
async function submit(res){const u=me();if(!u||!res)return {ok:false,why:'off'};if(!pseudo())return {ok:false,why:'pseudo'};
  const t=await u.getIdToken();const k=sortKey(res.v,res.sc);
  return putIfBetter(u,t,`daily/${day()}/scores`,k,'k',{p:{stringValue:pseudo()},n:{stringValue:cleanName(res.n)},v:{integerValue:String(clamp(res.v))},sc:{integerValue:String(clamp(res.sc))},
    st:{integerValue:String(res.st||0)},k:{integerValue:String(k)},m:{stringValue:res.m||''},g:{stringValue:res.g||''},ts:{integerValue:String(Date.now())}});}
async function submitCareer(res){const u=me();if(!u||!res)return {ok:false,why:'off'};if(!pseudo())return {ok:false,why:'pseudo'};
  const t=await u.getIdToken();const sc=clamp(res.sc);
  const fields={p:{stringValue:pseudo()},n:{stringValue:cleanName(res.n)},sc:{integerValue:String(sc)},ti:{stringValue:cleanTitle(res.ti)},m:{stringValue:res.m||''},g:{stringValue:res.g||''},h:{booleanValue:!!res.h},ts:{integerValue:String(Date.now())}};
  const out={};let ok=true;for(const p of ['j','s','m']){const r=await putIfBetter(u,t,`best/${PER[p].k()}/scores`,sc,'sc',fields);out[p]=r;if(!r.ok)ok=false;}
  return {ok,per:out};}

/* ---------- écran des classements ---------- */
const medal=i=>['🥇','🥈','🥉'][i]||`${i+1}.`;
const hl=(r,meId)=>r.id===meId?'background:rgba(242,193,78,.12);border-radius:8px;padding:6px 8px;margin:0 -8px':'';
const sex=g=>g==='f'?'♀':'♂';
const modeTag=m=>m==='irl'?'☘️':m==='bzh'?'🏴':'';
function rowsHTML(rows,meId,tab){tab=tab||'defi';
  if(!rows.length)return tab==='defi'?'<p class="mut">Personne n\'a encore relevé le défi aujourd\'hui. À toi d\'ouvrir le bal !</p>':`<p class="mut">Aucune carrière terminée ${PER[tab].l} pour l'instant. À toi d'ouvrir le bal !</p>`;
  if(tab==='defi')return rows.map((r,i)=>`<div class="kv" style="${hl(r,meId)}"><span>${medal(i)} <b>${esc(r.p)}</b> <span class="mut">avec ${esc(r.n)} ${sex(r.g)} ${'⭐'.repeat(r.st)}</span></span><span><b>${r.v}</b> <span class="mut">· ${r.sc} pts</span></span></div>`).join('');
  return rows.map((r,i)=>`<div class="kv" style="${hl(r,meId)};align-items:flex-start"><span>${medal(i)} <b>${esc(r.p)}</b> <span class="mut">avec ${esc(r.n)} ${sex(r.g)} ${modeTag(r.m)}${r.h?' 🔥':''}</span>${r.ti?`<br><span class="mut" style="font-size:13px">${esc(r.ti)}</span>`:''}</span><span><b>${r.sc}</b> <span class="mut">pts</span></span></div>`).join('');}
let curTab='defi';
async function screen(tab){curTab=tab||curTab||'defi';const sv=S;S=null;const u=me();
  const tabs=[['defi','Défi du jour'],['j','Jour'],['s','Semaine'],['m','Mois']];
  const intro=curTab==='defi'?`Défi du ${new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long'})} · même profil pour tout le monde. Classement selon l'objectif du jour, puis le score héritage.`
    :`Meilleures carrières ${PER[curTab].l}, au score héritage. Une seule carrière par joueur : la meilleure. 🏴 Bretagne · ☘️ Irlande · 🔥 Mode Légende. Les défis du jour n'y comptent pas.`;
  show(`<div class="row"><h2>🏆 Classements</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
  <div class="tabs">${tabs.map(t=>`<button class="${curTab===t[0]?'on':''}" onclick="DGClassement.screen('${t[0]}')">${t[1]}</button>`).join('')}</div>
  <div class="card"><p class="mut" style="margin:0 0 8px">${intro}</p><div id="lbRows"><p class="mut">Chargement…</p></div></div>
  ${u?`<div class="card"><p class="mut" style="margin:0">Ton pseudo au classement${pseudo()?'':' (à choisir avant ta prochaine carrière)'} :</p>${pseudoField('psScreen','OK',"DGClassement.savePseudo('psScreen')")}<p id="psMsg" class="mut" style="margin:6px 0 0"></p></div>`:`<div class="card"><p style="margin:0 0 8px">Pour apparaître aux classements, connecte-toi avec Google. Seuls ton pseudo et le nom de ta joueuse ou de ton joueur seront affichés.</p><button class="btn" onclick="DGCloud.login()">Se connecter avec Google</button></div>`}`);S=sv;
  const asked=curTab;try{const rows=await fetchTop(asked,true);const el=document.getElementById('lbRows');if(el&&asked===curTab)el.innerHTML=rowsHTML(rows,u&&u.uid,asked);}
  catch(e){const el=document.getElementById('lbRows');if(el)el.innerHTML='<p class="mut">Le classement ne répond pas pour l\'instant. Réessaie plus tard.</p>';}}

/* ---------- accueil : boutons ---------- */
const _home=home;home=function(){_home.apply(this,arguments);try{const h=[...document.querySelectorAll('#app h3')].find(x=>/Défi du jour/.test(x.textContent));
  const card=h&&h.closest('.card');if(card&&!document.getElementById('lbBtn'))card.insertAdjacentHTML('beforeend',`<button id="lbBtn" class="btn small sec" onclick="DGClassement.screen('defi')">🏆 Classement du jour</button>`);
  if(!document.getElementById('lbCarBtn')){const nb=[...document.querySelectorAll('#app .btn')].find(b=>/Nouvelle carrière/.test(b.textContent));
    if(nb)nb.insertAdjacentHTML('afterend',`<button id="lbCarBtn" class="btn sec" onclick="DGClassement.screen('s')">🏆 Classements des carrières</button>`);}}catch(e){}};

/* ---------- fin de carrière : envoi et place au classement ---------- */
let PENDING=null;
const placeTxt=i=>`<b>${i+1}${i?'e':'er·e'}</b>`;
const _re=renderEnd;renderEnd=function(){_re.apply(this,arguments);try{if(!S||!S.final||endTab!=='car'||document.getElementById('lbEnd'))return;
  const app=document.getElementById('app');const u=me();const daily=!!S.daily;
  app.insertAdjacentHTML('beforeend',`<div id="lbEnd" class="card"><h3>🏆 ${daily?'Classement du jour':'Classements des carrières'}</h3><p id="lbEndTxt" class="mut">${u?'Envoi de ton résultat…':'Connecte-toi avec Google pour apparaître aux classements.'}</p><button class="btn small sec" onclick="DGClassement.screen('${daily?'defi':'j'}')">Voir le classement</button></div>`);
  if(!u)return;let job;
  if(daily){const mr=S.metaRes||{};const res={n:S.name,v:mr.val||0,sc:S.final.sc,st:mr.stars||0,m:S.mode,g:S.gender};job=()=>sendDaily(res);}
  else{const res={n:S.name,sc:S.final.sc,ti:S.final.ti,m:S.mode,g:S.gender,h:!!S.hard};job=()=>sendCareer(res);}
  PENDING=job;
  if(!pseudo()){const el=document.getElementById('lbEndTxt');el.innerHTML=`Choisis un pseudo pour apparaître au classement (il sera affiché avec le nom de ${S.gender==='f'?'ta joueuse':'ton joueur'}) :`+pseudoField('psEnd','Envoyer',"DGClassement.savePseudo('psEnd',true)");return;}
  job();}catch(e){}};
const endTxt=()=>document.getElementById('lbEndTxt');
function sendDaily(res){const u=me();if(!u)return;
  submit(res).then(async r=>{const el=endTxt();if(!el)return;if(!r.ok){el.textContent='Résultat non envoyé (connexion ?). Réessaie plus tard.';return;}
    try{const rows=await fetchTop('defi',true);const i=rows.findIndex(x=>x.id===u.uid);el.innerHTML=i>=0?`Tu es ${placeTxt(i)} sur ${rows.length>=TOP?'les '+TOP+' premiers':rows.length} aujourd'hui.${r.kept?' (Ton meilleur résultat du jour est conservé.)':''}`:'Résultat envoyé. Tu n\'es pas encore dans les '+TOP+' premiers : retente ta chance demain !';}catch(e){el.textContent='Résultat envoyé.';}
  }).catch(()=>{const el=endTxt();if(el)el.textContent='Résultat non envoyé (connexion ?).';});}
function sendCareer(res){const u=me();if(!u)return;
  submitCareer(res).then(async r=>{const el=endTxt();if(!el)return;if(!r.ok){el.textContent='Résultat non envoyé (connexion ?). Réessaie plus tard.';return;}
    const parts=[];for(const p of ['j','s','m']){try{const rows=await fetchTop(p,true);const i=rows.findIndex(x=>x.id===u.uid);parts.push(`${PER[p].t} : ${i>=0?placeTxt(i):'hors top '+TOP}`);}catch(e){}}
    const kept=['j','s','m'].filter(p=>r.per[p]&&r.per[p].kept).length;
    el.innerHTML=(parts.length?parts.join(' · '):'Résultat envoyé.')+(kept?`<br><span style="font-size:13px">Seule ta meilleure carrière compte : elle reste en place quand celle-ci fait moins bien.</span>`:'');
  }).catch(()=>{const el=endTxt();if(el)el.textContent='Résultat non envoyé (connexion ?).';});}
function savePseudo(id,andSend){const el=document.getElementById(id);if(!el)return;if(!setPseudo(el.value)){const m=document.getElementById('psMsg');if(m&&!andSend)m.textContent='2 caractères minimum.';else el.style.outline='2px solid var(--bad)';return;}
  if(andSend&&PENDING){const t=endTxt();if(t)t.textContent='Envoi de ton résultat…';PENDING();}else{const m=document.getElementById('psMsg');if(m)m.textContent='✅ Pseudo enregistré.';}}

/* ---------- réglages : le pseudo se change aussi dans la rubrique Compte Google ---------- */
const _st=settingsScreen;settingsScreen=function(){_st.apply(this,arguments);try{const u=me();const box=document.getElementById('dgcSet');if(!u||!box||document.getElementById('psSet'))return;
  box.insertAdjacentHTML('beforeend',`<p class="mut" style="margin:10px 0 0">Pseudo aux classements :</p>${pseudoField('psSet','OK',"DGClassement.savePseudo('psSet')")}<p id="psMsg" class="mut" style="margin:6px 0 0"></p>`);}catch(e){}};
window.DGClassement={screen,fetchTop,submit,submitCareer,savePseudo,_sortKey:sortKey,_weekKey:weekKey};
if(!S&&document.querySelector('#app'))home();
})();
