// ---- v12.5 : crédits ----
function creditsScreen(){const sv=S;S=null;show(`<div class="card"><h2>Crédits</h2>
<p><b>Destiny Gouezelek</b>, un jeu de carrière de football gaélique.</p>
<p>Icônes des totems : <a href="https://game-icons.net" target="_blank" rel="noopener" style="color:#f2c14e">game-icons.net</a>, par Lorc, Delapouite et Caro Asercion, sous licence <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener" style="color:#f2c14e">CC BY 3.0</a>. Recolorées et assemblées pour les blasons des clubs.</p>
<button class="btn" onclick="home()">Retour</button></div>`);S=sv;}
{const _h2=home;home=function(){_h2();const app=document.querySelector('#app');if(app&&!document.getElementById('credBtn'))app.insertAdjacentHTML('beforeend',`<p style="text-align:center;margin-top:14px"><a id="credBtn" href="#" onclick="creditsScreen();return false" style="color:inherit;opacity:.6;font-size:13px">Crédits</a></p>`);};}
