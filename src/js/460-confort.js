// ---- Confort de jeu : astuces de première carrière, nouveautés, signaler un bug, accessibilité ----

/* ---------- Accessibilité : taille du texte, animations réduites, contraste renforcé ---------- */
const UIK='dg_ui';
function uiGet(){try{return Object.assign({z:1,calm:0,hc:0},JSON.parse(localStorage.getItem(UIK)||'{}'));}catch(e){return {z:1,calm:0,hc:0};}}
function uiSet(k,v){const u=uiGet();u[k]=v;try{localStorage.setItem(UIK,JSON.stringify(u));}catch(e){}uiApply();}
function uiApply(){const u=uiGet(),b=document.body;if(!b)return;document.documentElement.style.setProperty('--z',String(u.z||1));
 b.classList.toggle('ui-calm',!!u.calm);b.classList.toggle('ui-hc',!!u.hc);b.classList.toggle('ui-zoom',(u.z||1)!==1);}
(function(){const st=document.createElement('style');st.textContent=`
body.ui-zoom #app{zoom:var(--z);width:calc(100% / var(--z));box-sizing:border-box}
button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.btn,.opt{min-height:44px}
body.ui-hc{--mut:#d3e6dc;--line:#4f8a6d}
body.ui-hc .card{border-color:#4f8a6d}
body.ui-calm *,body.ui-calm *::before,body.ui-calm *::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition:none!important}}
.tip{border:1px solid var(--acc);background:linear-gradient(180deg,rgba(242,193,78,.12),rgba(242,193,78,.04));position:relative}
.tip b.tt{display:block;color:var(--acc);font:700 12px Inter;letter-spacing:1.4px;text-transform:uppercase;margin-bottom:4px}
.tip .x{position:absolute;top:8px;right:10px;background:none;border:0;color:var(--mut);font-size:18px;cursor:pointer;min-height:auto}
.seg{display:flex;gap:6px;margin:6px 0 10px}.seg button{flex:1;margin:0}.seg .on{outline:2px solid var(--acc)}`;document.head.appendChild(st);})();
uiApply();

/* ---------- Astuces de la première carrière ---------- */
const TIPK='dg_tips';
const TIPS={
 creation:{t:'Ton point de départ',x:'Chaque étape façonne ton joueur ou ta joueuse : poste, club, adolescence, mentor, métier et rêve. Pas d\'inspiration ? Le bouton 🎲 choisit au hasard.'},
 scout:{t:'Tes stats',x:'Technique, Physique, Mental et Charisme évoluent avec l\'âge, tes choix et tes résultats. Le potentiel, c\'est ton plafond caché : il peut bouger, dans les deux sens.'},
 objectif:{t:'L\'objectif du coach',x:'Chaque saison, le coach te fixe un objectif. Le réussir fait grimper sa confiance, et ta place de titulaire avec.'},
 choix:{t:'Les choix et les tempéraments',x:'La couleur d\'un choix indique sa famille de tempérament. Si elle correspond au tien, tes chances de réussite augmentent, sans jamais être garanties. Aucun choix n\'est « le bon » d\'avance.'},
 moment:{t:'Moment décisif',x:'Un match se joue sur cette action. Tes stats, ta forme et ton tempérament pèsent sur le résultat. Après coup, ouvre la feuille de match 📋 pour voir les marqueurs.'},
 suite:{t:'Une suite',x:'Tes choix d\'avant reviennent te chercher. Les fils rouges courent sur plusieurs saisons : ce que tu as décidé il y a trois ans compte maintenant.'},
 fin:{t:'Ta carrière est écrite',x:'Le score héritage résume ta carrière ; sa rareté remplit ton album. Tu gagnes des jetons pour la boutique, et tu peux défier un·e ami·e sur le même départ ⚔️.'}
};
function tipsSeen(){try{return JSON.parse(localStorage.getItem(TIPK)||'[]');}catch(e){return [];}}
function tipDone(k){const s=tipsSeen();if(!s.includes(k)){s.push(k);try{localStorage.setItem(TIPK,JSON.stringify(s));}catch(e){}}const el=document.getElementById('tip_'+k);if(el)el.remove();}
function tipsOn(){return uiGet().tips!==0;}
function tipShow(k){if(!tipsOn()||tipsSeen().includes(k))return;let first=true;try{first=(meta().careers||0)<(k==='fin'?2:1);}catch(e){}if(!first&&k!=='suite'&&k!=='moment')return;
 const app=document.getElementById('app');if(!app||document.getElementById('tip_'+k))return;const T=TIPS[k];
 const html=`<div class="card tip" id="tip_${k}" role="note"><button class="x" aria-label="Fermer l'astuce" onclick="tipDone('${k}')">×</button><b class="tt">💡 ${T.t}</b><p style="margin:0 0 8px">${T.x}</p><button class="btn small sec" onclick="tipDone('${k}')">Compris</button></div>`;
 const ev=app.querySelector('.card.ev,.card.hero');if(ev)ev.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('afterbegin',html);}
{const _sh=show;show=function(h){_sh(h);try{const app=document.getElementById('app'),H=app.innerHTML;
 if(/Tout aléatoire/.test(H))tipShow('creation');
 else if(/Commencer la carrière/.test(H))tipShow('scout');
 else if(/Objectif fixé par le coach/.test(H))tipShow('objectif');
 else if(S&&S.final&&/Score héritage/.test(H))tipShow('fin');
 else if(/↪️ Suite/.test(H))tipShow('suite');
 else if(/momentPick\(/.test(H))tipShow('moment');
 else if(/choose\(/.test(H)&&/class="tg /.test(H))tipShow('choix');}catch(e){}};}

/* ---------- Quoi de neuf ---------- */
const NEWSK='dg_news';
const CHANGELOG=[
 {v:'1.0.0-beta.2',d:'décembre 2026',items:[
  '🏆 Classements : le défi du jour, et les meilleures carrières du jour, de la semaine et du mois.',
  '🎯 Défi du jour : paliers d\'étoiles recalés (3 étoiles, c\'est désormais un vrai exploit), adaptés au côté Bretagne ou Irlande.',
  '☁️ Connexion Google réparée sur Brave, Safari et les navigateurs qui bloquent les cookies tiers.']},
 {v:'1.0.0-beta.1',d:'décembre 2026',items:[
  '🧵 Fils rouges : sept histoires en trois épisodes qui reviennent au fil de ta carrière.',
  '⚔️ Défie un·e ami·e sur exactement le même départ, puis comparez vos deux trajectoires.',
  '☁️ Connexion Google pour retrouver ta progression sur tous tes appareils.',
  '💚 Soutiens le jeu : un don, ou le Pack Supporter (cadre et thème, que de la déco).',
  '💡 Astuces pendant ta première carrière, et réglages d\'accessibilité (taille du texte, animations, contraste).',
  '🐞 Un bug ? Signale-le en deux clics depuis les Réglages.']}
];
function newsHTML(all){const list=all?CHANGELOG:CHANGELOG.slice(0,1);return list.map(c=>`<p style="margin:10px 0 4px"><b>Version ${c.v}</b> <span class="mut">· ${c.d}</span></p><ul style="margin:0;padding-left:18px">${c.items.map(i=>`<li style="margin:4px 0">${i}</li>`).join('')}</ul>`).join('');}
function newsSeen(){try{return localStorage.getItem(NEWSK);}catch(e){return GAME_VERSION;}}
function newsDone(){try{localStorage.setItem(NEWSK,GAME_VERSION);}catch(e){}const el=document.getElementById('newsCard');if(el)el.remove();}
function newsScreen(){const sv=S;S=null;show(`<div class="row"><h2>🆕 Quoi de neuf</h2><button class="btn small sec" onclick="settingsScreen()">← Retour</button></div><div class="card">${newsHTML(true)}</div>`);S=sv;newsDone();}
{const _ho=home;home=function(){_ho.apply(this,arguments);try{if(newsSeen()===GAME_VERSION)return;let veteran=false;try{veteran=(meta().careers||0)>0;}catch(e){}
 if(!veteran){newsDone();return;}  // un nouveau joueur n'a pas besoin des nouveautés
 const app=document.getElementById('app');if(document.getElementById('newsCard'))return;const hero=app.querySelector('.card');
 const html=`<div class="card tip" id="newsCard"><button class="x" aria-label="Fermer" onclick="newsDone()">×</button><b class="tt">🆕 Quoi de neuf</b>${newsHTML(false)}<button class="btn small sec" style="margin-top:8px" onclick="newsDone()">Super, on joue</button></div>`;
 if(hero)hero.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('afterbegin',html);}catch(e){}};}

/* ---------- Signaler un bug ou donner son avis ----------
   Les retours partent dans un formulaire Google, qui garde l'adresse de l'auteur cachée et range tout dans un tableau.
   BUG_FORM : adresse du formulaire (…/viewform) et identifiants « entry.… » de ses trois questions, tirés du lien prérempli.
   Tant que l'adresse est vide, le jeu prépare un message à copier et renvoie vers le contact des mentions légales. */
var BUG_FORM={url:'https://docs.google.com/forms/d/e/1FAIpQLSfLVkQ2T3HYaAfxmd56CBTkehkTddMQ3gTemPkJZ44i_Xon1Q/viewform',type:'entry.463181773',msg:'entry.45318846',info:'entry.470170104'};
function bugContext(){let ctx='';try{ctx=S?`${S.mode==='irl'?'Irlande':'Bretagne'} · ${S.gender==='f'?'joueuse':'joueur'} · ${S.age} ans${S.final?' · carrière terminée':''}`:'accueil';}catch(e){}
 const scr=((document.getElementById('app')||{}).textContent||'').replace(/\s+/g,' ').trim().slice(0,160);
 return `Version : ${GAME_VERSION}\nPartie : ${ctx}\nÉcran : ${scr}\nAppareil : ${navigator.userAgent}`;}
function bugReport(kind){return `${kind==='bug'?'🐞 Bug':'💡 Avis'} Destiny Gouezelek\n${kind==='bug'?'Ce qui s\'est passé :\n\nCe que j\'attendais :\n':'Mon avis :\n'}\n---\n${bugContext()}`;}
function bugFormUrl(kind){const f=BUG_FORM;if(!f.url)return '';const q=[];
 if(f.type)q.push(f.type+'='+encodeURIComponent(kind==='bug'?'Bugs':'Avis'));
 if(f.info)q.push(f.info+'='+encodeURIComponent(bugContext().slice(0,1500)));
 return f.url+(f.url.includes('?')?'&':'?')+'usp=pp_url'+(q.length?'&'+q.join('&'):'');}
function bugOpen(kind){const u=bugFormUrl(kind);if(u){window.open(u,'_blank','noopener');return;}
 const rep=bugReport(kind);const sv=S;S=null;
 show(`<div class="row"><h2>${kind==='bug'?'🐞 Signaler un bug':'💡 Donner mon avis'}</h2><button class="btn small sec" onclick="settingsScreen()">← Retour</button></div>
 <div class="card"><p>Complète ce message, copie-le et envoie-le à l'adresse de contact indiquée dans les <a href="https://destinygouezelek.com/mentions-legales.html" target="_blank" rel="noopener" style="color:var(--acc)">mentions légales</a>. Les infos techniques en bas aident beaucoup à corriger.</p>
 <textarea id="bugtxt" style="width:100%;height:200px;box-sizing:border-box;font:13px Inter;background:var(--card2);color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:10px">${esc(rep)}</textarea>
 <button class="btn" onclick="const t=document.getElementById('bugtxt');t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>this.textContent='✅ Copié',()=>{try{document.execCommand('copy');this.textContent='✅ Copié';}catch(e){}})">📋 Copier le message</button></div>`);S=sv;}

/* ---------- Réglages : accessibilité, astuces, nouveautés, contact ---------- */
{const _st=settingsScreen;settingsScreen=function(){_st.apply(this,arguments);const u=uiGet();const c=document.querySelector('#app .card');if(!c)return;
 const zb=(z,l)=>`<button class="btn small sec ${Math.abs((u.z||1)-z)<.01?'on':''}" aria-pressed="${Math.abs((u.z||1)-z)<.01}" onclick="uiSet('z',${z});settingsScreen()">${l}</button>`;
 const tg=(k,l,d,on)=>`<label class="kv" style="cursor:pointer"><span>${l}<br><span class="mut">${d}</span></span><input type="checkbox" ${on?'checked':''} onchange="uiSet('${k}',this.checked?1:0)" style="width:22px;height:22px"></label>`;
 c.insertAdjacentHTML('afterend',`<div class="card"><h3>👁️ Confort de lecture</h3><p class="mut" style="margin:0">Taille du texte</p><div class="seg">${zb(1,'A')}${zb(1.15,'A+')}${zb(1.3,'A++')}</div>
  ${tg('hc','Contraste renforcé','Textes secondaires plus lumineux',u.hc)}${tg('calm','Animations réduites','Moins de mouvements à l\'écran',u.calm)}${tg('tips','Astuces','Bulles d\'aide pendant la première carrière',u.tips!==0)}
  <button class="btn small sec" onclick="try{localStorage.removeItem('${TIPK}')}catch(e){};this.textContent='✅ Les astuces reviendront'">Revoir les astuces</button></div>
  <div class="card"><h3>💬 Un souci, une idée ?</h3><p class="mut">Les infos utiles (version, écran, appareil) sont jointes automatiquement.</p>
  <div class="grid2"><button class="btn sec" onclick="bugOpen('bug')">🐞 Signaler un bug</button><button class="btn sec" onclick="bugOpen('avis')">💡 Donner mon avis</button></div>
  <button class="btn small sec" onclick="newsScreen()">🆕 Quoi de neuf</button></div>`);};}
