// ---- v15 : soutenir le jeu (don + Pack Supporter cosmétique) ----
/* Liens à renseigner : laisse vide pour masquer le bouton correspondant. */
var SUP_CFG={don:'https://ko-fi.com/destinygouezelek',pack:'https://ko-fi.com/s/d2c92f11e0',prix:'3 €'};
/* Empreintes des codes valides (le code lui-même n'apparaît pas dans le jeu). */
const SUP_HASH=['t8tq32.17nbhdd'];
const SUPK='dg_supporter';
const SUP_CGV='https://destinygouezelek.com/cgv.html';
function supHash(c){return hashStr(c).toString(36)+'.'+hashStr('dg|'+c+'|gw').toString(36);}
function supNorm(c){return String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^(KALON)(\w{4})(\w{4})$/,'$1-$2-$3');}
function isSup(){try{return localStorage.getItem(SUPK)==='1';}catch(e){return false;}}
const SUP_FRAME={k:'sup',e:'💚',n:'Cadre Supporter',d:'Liseré vert et or, cœur brodé et ruban « Supporter ». Merci !',p:0};
const SUP_THEME={k:'sup',e:'💚',n:'Kalon (Supporter)',d:'Vert émeraude et or, comme un soir de finale. Merci !',p:0};
function supApply(){if(!isSup())return;if(!FRAMES.find(f=>f.k==='sup'))FRAMES.push(SUP_FRAME);if(!THEMES.find(t=>t.k==='sup'))THEMES.push(SUP_THEME);
 const m=meta();let ch=false;if(!m.owned.includes('sup')){m.owned.push('sup');ch=true;}if(ch)saveMeta(m);}
{const _sh15=shopScreen;shopScreen=function(){supApply();_sh15.apply(this,arguments);document.querySelectorAll('#app .card').forEach(c=>{if(/Supporter\)|Cadre Supporter/.test(c.textContent)){const p=c.querySelector('.pill');if(p)p.textContent='💚 Pack';}});};}
function supUnlock(code){const c=supNorm(code);if(!SUP_HASH.includes(supHash(c)))return false;try{localStorage.setItem(SUPK,'1');}catch(e){}supApply();
 const m=meta();if(!m.badges.includes('supporter')){m.badges.push('supporter');saveMeta(m);}return true;}
if(!BADGES.find(b=>b[0]==='supporter'))BADGES.push(['supporter','💚','Supporter','Soutenir le jeu avec le Pack Supporter',s=>isSup(),1,1]);
supApply();

(function(){const st=document.createElement('style');st.textContent=`
.ccard.fr-sup{border:3px solid transparent;background-clip:padding-box;position:relative;box-shadow:0 0 0 3px #f2c14e,0 0 0 6px #0f6b3e,0 10px 30px rgba(15,107,62,.45)}
.ccard.fr-sup::before{content:'💚';position:absolute;top:10px;right:12px;font-size:20px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.ccard.fr-sup::after{content:'SUPPORTER';position:absolute;bottom:-11px;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#0f6b3e,#1f8f55);color:#f2c14e;font:700 11px/1 Oswald,Impact,sans-serif;letter-spacing:3px;padding:5px 14px;border-radius:20px;border:1.5px solid #f2c14e}
body.th-sup{background:radial-gradient(circle at 50% -10%,#1c6b45,#0a2a1b 55%,#06170f) fixed;--acc:#f2c14e}
body.th-sup .card{background:rgba(10,42,27,.82);border-color:rgba(242,193,78,.25)}
body.th-sup .btn:not(.sec){background:linear-gradient(180deg,#f2c14e,#d9a530);color:#1b1a19}
.sup-heart{display:inline-block;animation:supb 1.6s ease-in-out infinite}@keyframes supb{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}`;document.head.appendChild(st);})();

function supLink(url,label,cls){return url?`<a class="btn ${cls||''}" href="${url}" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none">${label}</a>`:'';}
function supportScreen(){const sv=S;S=null;const sup=isSup();
 show(`<div class="row"><h2>💚 Soutenir le jeu</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 ${sup?`<div class="card" style="border:1px solid #f2c14e;text-align:center"><div style="font-size:40px" class="sup-heart">💚</div><h3>Trugarez vras !</h3><p>Ton Pack Supporter est actif. Le cadre et le thème t'attendent dans la boutique.</p><button class="btn" onclick="shopScreen()">🛒 Aller à la boutique</button></div>`:''}
 <div class="card"><p>Destiny Gouezelek est gratuit, sans publicité, fait par des passionné·e·s de foot gaélique. Un petit coup de pouce aide à payer le site et à continuer d'ajouter des histoires.</p></div>
 ${SUP_CFG.don?`<div class="card"><h3>☕ Offrir un café</h3><p class="mut">Le montant que tu veux, une seule fois. Rien à débloquer : juste un grand merci.</p>${supLink(SUP_CFG.don,'☕ Faire un don')}</div>`:''}
 ${sup?'':`<div class="card"><h3>💚 Pack Supporter${SUP_CFG.prix?' · '+SUP_CFG.prix:''}</h3><p class="mut">Que de la décoration : aucun avantage dans le jeu, promis.</p>
  <div class="kv"><span>💚 Cadre Supporter</span><b>liseré vert et or</b></div><div class="kv"><span>🎨 Thème Kalon</span><b>émeraude et or</b></div><div class="kv"><span>🏅 Badge</span><b>Supporter</b></div>
  ${SUP_CFG.pack?supLink(SUP_CFG.pack,'Obtenir le Pack Supporter'):'<p class="mut"><i>Bientôt disponible.</i></p>'}
  ${SUP_CFG.pack?`<p class="mut" style="font-size:12px;margin-top:6px">Le code est livré tout de suite après le paiement : en achetant, tu demandes cette livraison immédiate et tu renonces au droit de rétractation. <a href="${SUP_CGV}" target="_blank" rel="noopener" style="color:var(--acc)">Conditions de vente</a></p>`:''}
  <p class="mut" style="margin-top:10px">Après l'achat, tu reçois un code à saisir ici :</p>
  <input id="supcode" placeholder="KALON-XXXX-XXXX" autocomplete="off" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:var(--txt);font:600 16px monospace;text-transform:uppercase">
  <button class="btn sec" onclick="supTry()">Activer mon pack</button><p id="supmsg" class="mut"></p></div>`}
 <p class="mut" style="text-align:center;font-size:12px">Les paiements sont gérés par un service externe : le jeu ne voit jamais tes coordonnées bancaires.</p>`);S=sv;}
function supTry(){const v=document.getElementById('supcode').value;const msg=document.getElementById('supmsg');
 if(supUnlock(v)){msg.textContent='';if(typeof celebrate==='function'){try{celebrate(['💚 Pack Supporter activé !','Trugarez vras !']);}catch(e){}}supportScreen();}
 else msg.textContent='❌ Ce code ne fonctionne pas. Vérifie les tirets et les lettres.';}

/* accueil : lien discret à côté des crédits */
{const _ho15=home;home=function(){_ho15.apply(this,arguments);const cb=document.getElementById('credBtn');
 if(cb&&!document.getElementById('supBtn'))cb.insertAdjacentHTML('beforebegin',`<a id="supBtn" href="#" onclick="supportScreen();return false" style="color:inherit;opacity:.85;font-size:13px">${isSup()?'💚 Supporter':'💚 Soutenir le jeu'}</a> · `);};}
/* fin de carrière : petit encart, une carrière sur deux seulement, jamais pour les supporters */
{const _re15=renderEnd;renderEnd=function(){_re15.apply(this,arguments);try{if(isSup()||endTab!=='car'||!(SUP_CFG.don||SUP_CFG.pack))return;const m=meta();if((m.careers||0)%2)return;
 const app=document.getElementById('app');if(app.querySelector('#supEnd'))return;
 app.insertAdjacentHTML('beforeend',`<div id="supEnd" class="card" style="text-align:center;border:1px dashed rgba(242,193,78,.5)"><p style="margin:0 0 8px">Tu as aimé cette carrière ? Le jeu est gratuit et sans pub.</p><button class="btn small sec" onclick="supportScreen()">💚 Soutenir Destiny Gouezelek</button></div>`);}catch(e){}};}
/* réglages : accès au pack */
{const _st15=settingsScreen;settingsScreen=function(){_st15.apply(this,arguments);const c=document.querySelector('#app .card');
 if(c)c.insertAdjacentHTML('afterend',`<div class="card"><h3>💚 Pack Supporter</h3><p class="mut">${isSup()?'Actif. Trugarez vras !':'Tu as un code ? Active-le ici.'}</p><button class="btn sec" onclick="supportScreen()">${isSup()?'Voir':'Entrer un code ou soutenir le jeu'}</button></div>`);};}
/* après une synchronisation ou un import, réappliquer le pack */
{const _ic15=importCode;importCode=function(c){const r=_ic15(c);supApply();return r;};}
