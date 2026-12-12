// ---- Sauvegardes versionnées : chaque format a un numéro, et les anciennes sauvegardes sont converties automatiquement ----
const GAME_VERSION='1.0.0-beta.1';
const SAVE_V=1;            // format actuel des sauvegardes (à augmenter à chaque changement de format, avec une migration)
const SAVE_VK='dg_save_v';
/* Chaque migration fait passer les données du format n au format n+1. Elle ne doit jamais rien effacer d'utile. */
const MIGRATIONS={
 1:()=>{ // format 0 (avant 1.0) -> 1 : on vérifie que la méta a tous ses champs, et on écarte une carrière en cours illisible
  try{const m=JSON.parse(localStorage.getItem('dg_meta')||'null');if(m){
   m.tokens=Math.max(0,Math.round(+m.tokens||0));['owned','badges','eq','rows'].forEach(k=>{if(!Array.isArray(m[k]))m[k]=[];});
   if(!m.album||typeof m.album!=='object')m.album={};localStorage.setItem('dg_meta',JSON.stringify(m));}}catch(e){}
  try{const r=JSON.parse(localStorage.getItem('dg_run')||'null');if(r&&(!r.s||typeof r.s!=='string'))localStorage.removeItem('dg_run');else if(r&&r.s)JSON.parse(r.s);}catch(e){localStorage.removeItem('dg_run');}
 }
};
function saveVersion(){try{return +localStorage.getItem(SAVE_VK)||0;}catch(e){return SAVE_V;}}
function migrateSaves(){let v=saveVersion();if(v>SAVE_V)return; // sauvegarde venue d'une version plus récente : on n'y touche pas
 while(v<SAVE_V){const f=MIGRATIONS[v+1];try{if(f)f();}catch(e){}v++;try{localStorage.setItem(SAVE_VK,String(v));}catch(e){}}}
migrateSaves();
/* un code de sauvegarde ou une synchro venue d'un autre appareil peut être d'un format plus ancien : on le convertit aussitôt */
{const _ic=importCode;importCode=function(c){const r=_ic(c);migrateSaves();return r;};}
/* numéro de version visible dans les réglages */
{const _st=settingsScreen;settingsScreen=function(){_st.apply(this,arguments);const app=document.getElementById('app');if(app&&!document.getElementById('gver'))app.insertAdjacentHTML('beforeend',`<p id="gver" class="mut" style="text-align:center;font-size:12px">Destiny Gouezelek · version ${GAME_VERSION}</p>`);};}
