/* Destiny Gouezelek : connexion Google (Firebase Auth) et sauvegarde en ligne (Firestore, API REST).
   Rien n'est chargé chez Google tant que le joueur n'a pas cliqué sur « Se connecter avec Google ». */
(function(){
'use strict';
const CFG={
  apiKey:"AIzaSyC9cbZ0EaRjiOlSGfaN13S4nOMJhqMSr1Y",
  authDomain:(/(^|\.)destinygouezelek\.com$/.test(location.hostname)?location.hostname:"destiny-gouezelek.firebaseapp.com"), // connexion relayée par le site (voir worker.js)
  projectId:"destiny-gouezelek",
  storageBucket:"destiny-gouezelek.firebasestorage.app",
  messagingSenderId:"312369558026",
  appId:"1:312369558026:web:59bf4fb7cb849cf5a425f3"
};
const FBV='10.12.2';
const FLAG='dgc_cloud',LAST='dgc_last',HASH='dgc_hash';
let A=null,auth=null,user=null,syncT=null,state='off',err='',busy=false;
const ls={get:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},set:(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}},del:k=>{try{localStorage.removeItem(k);}catch(e){}}};
const url=()=>`https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents/users/${user.uid}`;
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h>>>0);};
const onHome=()=>!S&&document.querySelector('#app .btn')&&/Nouvelle carrière/.test(document.getElementById('app').textContent);

async function load(){if(A)return A;
  const app=await import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-app.js`);
  A=await import(`https://www.gstatic.com/firebasejs/${FBV}/firebase-auth.js`);
  auth=A.getAuth(app.initializeApp(CFG));auth.languageCode='fr';
  A.onAuthStateChanged(auth,u=>{user=u;if(u){state='sync';firstSync();}else{state='off';}refresh();});
  return A;}

async function cloudGet(){const t=await user.getIdToken();const r=await fetch(url(),{headers:{Authorization:'Bearer '+t}});
  if(r.status===404)return null;if(!r.ok)throw new Error('lecture '+r.status);const j=await r.json();const f=j.fields||{};
  return f.data?{data:f.data.stringValue,updated:+(f.updated&&f.updated.integerValue||0)}:null;}
async function cloudPut(){if(!user)return;const code=exportCode();const now=Date.now();const t=await user.getIdToken();
  const r=await fetch(url(),{method:'PATCH',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:{data:{stringValue:code},updated:{integerValue:String(now)},v:{integerValue:'1'}}})});
  if(!r.ok)throw new Error('écriture '+r.status);ls.set(LAST,String(now));ls.set(HASH,hash(code));state='ok';err='';refresh();}
async function cloudDel(){if(!user)return;const t=await user.getIdToken();const r=await fetch(url(),{method:'DELETE',headers:{Authorization:'Bearer '+t}});if(!r.ok&&r.status!==404)throw new Error('suppression '+r.status);}

function localHas(){try{const m=JSON.parse(ls.get('dg_meta')||'null');return !!((m&&m.careers>0)||ls.get('dg_run'));}catch(e){return false;}}
function summary(code){try{const o=JSON.parse(decodeURIComponent(escape(atob(code.slice(8)))));const m=JSON.parse(o.dg_meta||'{}');const p=JSON.parse(o.dg_pantheon||'[]');
  return `${m.careers||0} carrière${(m.careers||0)>1?'s':''} · ${m.tokens||0} 🪙 · meilleur score ${p[0]?p[0].sc:0}`;}catch(e){return '?';}}

async function firstSync(){if(busy)return;busy=true;
  try{const c=await cloudGet();const local=exportCode();
    if(!c){await cloudPut();}
    else if(c.data===local){ls.set(LAST,String(c.updated));ls.set(HASH,hash(local));state='ok';}
    else if(!localHas()){importCode(c.data);ls.set(LAST,String(c.updated));ls.set(HASH,hash(c.data));state='ok';if(onHome())home();}
    else if(String(c.updated)===ls.get(LAST)){await cloudPut();}
    else if(hash(local)===ls.get(HASH)){importCode(c.data);ls.set(LAST,String(c.updated));ls.set(HASH,hash(c.data));state='ok';if(onHome())home();}
    else{state='conflict';conflictScreen(c);}
  }catch(e){state='err';err=e.message;}
  busy=false;refresh();}

function conflictScreen(c){const sv=S;S=null;
  show(`<div class="card"><h2>☁️ Deux sauvegardes différentes</h2><p>Ton compte Google et cet appareil n'ont pas la même progression. Laquelle veux-tu garder ?</p>
  <div class="card" style="background:var(--card2)"><b>📱 Cet appareil</b><p class="mut">${summary(exportCode())}</p><button class="btn" onclick="DGCloud.keepLocal()">Garder celle de cet appareil</button></div>
  <div class="card" style="background:var(--card2)"><b>☁️ Compte Google</b><p class="mut">${summary(c.data)}</p><button class="btn sec" onclick="DGCloud.keepCloud()">Récupérer celle du compte</button></div>
  <p class="mut">L'autre sera remplacée.</p></div>`);S=sv;DGCloud._c=c;}

function schedule(){if(!user||state==='conflict')return;clearTimeout(syncT);syncT=setTimeout(()=>{cloudPut().catch(e=>{state='err';err=e.message;refresh();});},2500);}

async function login(){err='';ls.set(FLAG,'1');try{await load();const p=new A.GoogleAuthProvider();
  try{await A.signInWithPopup(auth,p);}catch(e){if(/popup-blocked|operation-not-supported|cancelled-popup/.test(e.code||''))await A.signInWithRedirect(auth,p);else if(!/popup-closed/.test(e.code||''))throw e;}
}catch(e){state='err';err=(e.code||e.message||'').replace('auth/','');refresh();}}
async function logout(){try{if(A)await A.signOut(auth);}catch(e){}ls.del(FLAG);user=null;state='off';refresh();}
async function wipe(btn){if(btn&&!btn.dataset.c){btn.dataset.c=1;btn.textContent='Touche encore pour confirmer';return;}
  try{await cloudDel();}catch(e){}ls.del(LAST);ls.del(HASH);await logout();settingsScreen();}

/* ---------- affichage ---------- */
function first(){const n=user&&(user.displayName||user.email||'');return n.split(' ')[0];}
function bar(){if(state==='off'&&!user)return `<div class="card" style="padding:12px 14px"><div class="row" style="align-items:center;gap:10px"><span style="font-size:14px">☁️ Garde ta progression sur tous tes appareils</span><button class="btn small" onclick="DGCloud.login()">Se connecter avec Google</button></div>${err?`<p class="mut" style="margin:6px 0 0">Connexion impossible (${err}).</p>`:''}</div>`;
  const t={sync:'synchronisation…',ok:'progression sauvegardée',err:'sauvegarde en attente',conflict:'choix à faire'}[state]||'';
  return `<div class="mut" style="text-align:center;font-size:13px;margin:-4px 0 10px">☁️ ${first()?first()+' · ':''}${t}${state==='conflict'?' · <a href="#" onclick="DGCloud.resolve();return false" style="color:var(--acc)">voir</a>':''}</div>`;}
function refresh(){if(onHome()){const old=document.getElementById('dgcBar');if(old)old.outerHTML=`<div id="dgcBar">${bar()}</div>`;}
  const st=document.getElementById('dgcSet');if(st)st.innerHTML=setInner();}
function setInner(){if(!user)return `<p class="mut">Connecte-toi avec ton compte Google pour retrouver ta progression sur ton téléphone, ta tablette et ton ordinateur. Seule ta progression de jeu est enregistrée.</p><button class="btn" onclick="DGCloud.login()">Se connecter avec Google</button>${err?`<p class="mut">Connexion impossible (${err}).</p>`:''}`;
  return `<div class="kv"><span>Compte</span><b>${(user.email||first()).replace(/</g,'&lt;')}</b></div><div class="kv"><span>État</span><b>${{sync:'Synchronisation…',ok:'À jour ✅',err:'En attente ⚠️',conflict:'Choix à faire'}[state]||''}</b></div>${err?`<p class="mut">${err}</p>`:''}
  <div class="grid2"><button class="btn sec" onclick="DGCloud.syncNow()">Synchroniser</button><button class="btn sec" onclick="DGCloud.logout()">Se déconnecter</button></div>
  <button class="btn small sec" onclick="DGCloud.wipe(this)">🗑️ Supprimer ma sauvegarde en ligne</button>`;}

const _home=home;home=function(){_home.apply(this,arguments);const app=document.getElementById('app');const hdr=app.firstElementChild;
  if(hdr&&!document.getElementById('dgcBar'))hdr.insertAdjacentHTML('afterend',`<div id="dgcBar">${bar()}</div>`);};
const _set=settingsScreen;settingsScreen=function(){_set.apply(this,arguments);const c=document.querySelector('#app .card');
  if(c)c.insertAdjacentHTML('afterend',`<div class="card"><h3>☁️ Compte Google</h3><div id="dgcSet">${setInner()}</div></div>`);};
const _sm=saveMeta;saveMeta=function(){const r=_sm.apply(this,arguments);schedule();return r;};
const _rs=runSave;runSave=function(){const r=_rs.apply(this,arguments);schedule();return r;};
const _fi=finish;finish=function(){const r=_fi.apply(this,arguments);schedule();return r;};

window.DGCloud={login,logout,wipe,user:()=>user,
  syncNow:()=>{state='sync';refresh();firstSync();},
  keepLocal:async()=>{state='sync';try{await cloudPut();}catch(e){state='err';err=e.message;}home();},
  keepCloud:()=>{const c=DGCloud._c;if(c){importCode(c.data);ls.set(LAST,String(c.updated));ls.set(HASH,hash(c.data));state='ok';}home();},
  resolve:()=>{if(DGCloud._c)conflictScreen(DGCloud._c);},
  _test:{setUser:u=>{user=u;},firstSync,schedule,state:()=>state}};

if(onHome())home();
if(ls.get(FLAG)==='1')load().then(()=>A.getRedirectResult(auth).catch(()=>{})).catch(()=>{});
})();
