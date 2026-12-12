// ---- v16 : défier un ami (même départ, mêmes situations, deux trajectoires) ----
let CHAL=null;            // défi en cours de lecture ou de jeu
const CH_KEY='dg_chal';   // défi relevé en cours (survit à un rechargement)
function b64e(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function b64d(t){t=String(t||'').trim().replace(/^.*[#?&]defi=/,'').replace(/\s+/g,'').replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return JSON.parse(decodeURIComponent(escape(atob(t))));}
function chSeed(){return (Math.random()*2147483647)|0;}
function applyPerkList(list){(list||[]).forEach(k=>{if(k==='scouted')S.rep+=15;if(k==='gift')S.tec+=4;if(k==='gem'){S.potentiel=clamp(S.potentiel+6,0,99);for(const a in S.potA)S.potA[a]=clamp(S.potA[a]+6,0,99);}if(k==='leader')S.traits.push('capitaine');if(k==='titanium')S.traits.push('incassable');if(k==='vision')S.traits.push('precoce');if(k==='chouchen')S.traits.push('eternel');});S.perks=(list||[]).slice();}

/* chaque carrière garde sa graine et son profil de départ, pour pouvoir être rejouée par un ami */
{const _cc16=createCareer;createCareer=function(){
 const play=CHAL&&CHAL.play;const seed=play?CHAL.s:chSeed();R=mulberry(seed);
 const d0={gender:draft.gender,mode:draft.mode,team:draft.team,pos:draft.pos,ado:draft.ado,mentor:draft.mentor,job:draft.job,dream:draft.dream};
 if(play){const keep=daily;daily=true;draft._rr=1;try{_cc16();}finally{daily=keep;}
  S.daily=false;delete S.dobj;applyPerkList(CHAL.p);S.hard=!!CHAL.h;recalc();S.lastOvr=S.niveau;
  if(S.hard){EV_SHIFT=-0.13;TRIDE.ne=0.25;}else{EV_SHIFT=-0.06;TRIDE.ne=0.17;}
  S.chal={from:CHAL.r,code:CHAL.code};try{localStorage.setItem(CH_KEY,CHAL.code);}catch(e){}
  const pill=document.querySelector('#app .card');if(pill)pill.insertAdjacentHTML('afterbegin',`<p class="pill" style="margin:0 0 8px">⚔️ Défi de ${esc(CHAL.r.n)} : même départ, à toi d'écrire la suite</p>`);
 }else _cc16();
 if(S){S.cseed=seed;S.d0=d0;}};}
/* la saison 1 repart d'une graine dérivée : les mêmes choix donnent les mêmes situations, quels que soient les contrats tirés */
{const _ss16=startSeason;startSeason=function(){if(S&&S.cseed!=null&&!S.flags.cseeded){R=mulberry((S.cseed^0x5bd1e995)>>>0);S.flags.cseeded=1;}return _ss16.apply(this,arguments);};}

function chResult(){const h=S.hist.map(x=>Math.round(x.o));const pal=palmares().filter(x=>x[0]>0);
 return {n:S.name,g:S.gender,sc:S.final.sc,ti:S.final.ti,rc:rarity(S.final.sc)[1],pk:Math.round(Math.max(S.niveau,...h)),se:S.log.length,
  ap:S.st.clApps+S.st.cApps,pt:(S.st.clG+S.st.cG+S.st.selG)*3+S.st.clP+S.st.cP+S.st.selP,ca:S.bz.caps||S.countyYears||0,tt:pal.reduce((a,x)=>a+x[0],0),
  pl:pal.slice(0,3).map(x=>x[0]+'× '+x[1]),h,ho:S.holo?1:0};}
function chMake(){return {v:1,s:S.cseed,d:S.d0,p:S.perks||[],h:S.hard?1:0,r:chResult()};}
function chLink(code){const base=/^https?:/.test(location.protocol)&&!/claudeusercontent|claude\.ai/.test(location.host)?location.origin+location.pathname:'https://destinygouezelek.com/';return base+'#defi='+code;}

/* ---------- écrans ---------- */
const CH_ROWS=[['sc','Score héritage'],['pk','Niveau au sommet'],['tt','Titres'],['ca','Sélections / saisons inter-comtés'],['ap','Matchs joués'],['pt','Points marqués'],['se','Saisons']];
function chChart(a,b){const W=320,H=120,all=[...a.h,...b.h];if(all.length<2)return '';const mn=Math.min(...all)-2,mx=Math.max(...all)+2,n=Math.max(a.h.length,b.h.length);
 const pts=h=>h.map((o,i)=>`${(i/(n-1)*W).toFixed(1)},${(H-(o-mn)/(mx-mn)*H).toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 ${W} ${H+4}" style="width:100%;height:auto"><polyline points="${pts(a.h)}" fill="none" stroke="#f2c14e" stroke-width="2.5"/><polyline points="${pts(b.h)}" fill="none" stroke="#6cc3ee" stroke-width="2.5" stroke-dasharray="6 4"/></svg>
 <p class="mut" style="font-size:12px;margin:2px 0 0"><span style="color:#f2c14e">━ ${esc(a.n)}</span> &nbsp; <span style="color:#6cc3ee">┅ ${esc(b.n)}</span> · niveau saison après saison</p>`;}
function chCompareHTML(me,fr){const win=me.sc>fr.sc?1:me.sc<fr.sc?-1:0;
 const cell=(v,o)=>`<b style="${v>o?'color:var(--acc)':''}">${v}</b>`;
 return `<div class="card" style="border:1px solid var(--acc)"><h3>⚔️ ${esc(me.n)} contre ${esc(fr.n)}</h3>
 <p style="font-size:18px;margin:4px 0 12px">${win>0?`🏆 <b>${esc(me.n)}</b> l'emporte !`:win<0?`🏆 <b>${esc(fr.n)}</b> l'emporte !`:'🤝 Égalité parfaite. Rejouez la belle !'}</p>
 <div class="kv" style="font-size:13px"><span></span><span><b>${esc(me.n)}</b> · <b>${esc(fr.n)}</b></span></div>
 ${CH_ROWS.map(([k,l])=>`<div class="kv"><span>${l}</span><span>${cell(me[k],fr[k])} · ${cell(fr[k],me[k])}</span></div>`).join('')}
 <div class="kv"><span>Rareté</span><span>${rarity(me.sc)[0]} · ${rarity(fr.sc)[0]}</span></div>
 <div style="margin-top:10px">${chChart(me,fr)}</div>
 <p class="mut" style="margin-top:8px"><b>${esc(me.n)}</b> : ${esc(me.ti)}${me.pl.length?' · '+esc(me.pl.join(', ')):''}<br><b>${esc(fr.n)}</b> : ${esc(fr.ti)}${fr.pl.length?' · '+esc(fr.pl.join(', ')):''}</p></div>`;}
function chShareHTML(code,label,txt){const link=chLink(code);return `<input id="chlink" readonly value="${esc(link)}" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:var(--txt);font:12px monospace">
 <div class="grid2"><button class="btn" onclick="chShare(${esc(JSON.stringify(txt))})">📤 ${label}</button><button class="btn sec" onclick="chCopy()">📋 Copier le lien</button></div><p id="chmsg" class="mut"></p>`;}
function chCopy(){const t=document.getElementById('chlink');const m=document.getElementById('chmsg');const ok=()=>m.textContent='✅ Lien copié. Colle-le dans un message à ton ami·e.';
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(ok,()=>{t.select();try{document.execCommand('copy');ok();}catch(e){m.textContent='Sélectionne le lien et copie-le.';}});else{t.select();try{document.execCommand('copy');ok();}catch(e){}}}
function chShare(txt){const url=document.getElementById('chlink').value;if(navigator.share){navigator.share({title:'Destiny Gouezelek',text:txt,url}).catch(()=>{});}else chCopy();}

/* fin de carrière : proposer le défi, ou montrer le duel si c'était un défi relevé */
{const _re16=renderEnd;renderEnd=function(){_re16.apply(this,arguments);try{if(!S||!S.final||S.daily||endTab!=='car'||S.cseed==null)return;const app=document.getElementById('app');if(app.querySelector('#chEnd'))return;
 const me=chResult();let html='';
 if(S.chal&&S.chal.from){const fr=S.chal.from;const back=b64e({...b64d(S.chal.code),r2:me});
  html=chCompareHTML(me,fr)+`<div class="card"><h3>📨 Envoyer ta réponse à ${esc(fr.n)}</h3><p class="mut">${esc(fr.n)} verra le duel complet en ouvrant ce lien.</p>${chShareHTML(back,'Envoyer ma réponse',`J'ai relevé ton défi sur Destiny Gouezelek : ${me.sc} points contre ${fr.sc}. Regarde le duel !`)}</div>`;
  try{localStorage.removeItem(CH_KEY);}catch(e){}}
 else{const code=b64e(chMake());html=`<div class="card"><h3>⚔️ Défier un ami</h3><p class="mut">Ton ami·e démarre avec exactement le même profil, les mêmes stats et les mêmes premières situations. À chaque choix différent, vos destins se séparent. À la fin, vous comparez vos deux trajectoires.</p>${chShareHTML(code,'Envoyer le défi',`Je te défie sur Destiny Gouezelek ! Même départ que moi, ${me.sc} points à battre. Fais mieux 😏`)}</div>`;}
 app.insertAdjacentHTML('beforeend',`<div id="chEnd">${html}</div>`);}catch(e){}};}

/* réception d'un défi ou d'une réponse */
function chOpen(code){let o;try{o=b64d(code);}catch(e){return false;}if(!o||o.v!==1||!o.r||o.s==null||!o.d)return false;CHAL={...o,code:typeof code==='string'?String(code).replace(/^.*[#?&]defi=/,'').trim():b64e(o)};
 const sv=S;S=null;
 if(o.r2){show(`<div class="row"><h2>⚔️ Résultat du défi</h2><button class="btn small sec" onclick="CHAL=null;home()">← Accueil</button></div>${chCompareHTML(o.r,o.r2)}
  <button class="btn" onclick="CHAL.play=1;chStart()">🔁 Rejouer ce même départ</button>`);S=sv;return true;}
 const r=o.r,d=o.d;const team=d.mode==='irl'?(CTY(d.team)||{n:d.team}).n:d.team;const pos=(POS.find(x=>x.k===d.pos)||{}).n||'';
 show(`<div class="card" style="text-align:center;border:1px solid var(--acc)"><div style="font-size:44px">⚔️</div><h2 style="margin:4px 0">${esc(r.n)} te défie !</h2>
 <p>Même départ que ${r.g==='f'?'elle':'lui'} : ${d.gender==='f'?'joueuse':'joueur'} · ${esc(pos)} · ${esc(team)}${o.p&&o.p.length?' · '+o.p.length+' atout(s)':''}${o.h?' · 🔥 Mode Légende':''}.</p>
 <div class="kpis"><div class="kpi"><b>${r.sc}</b><span>Score à battre</span></div><div class="kpi"><b>${r.pk}</b><span>Niveau max</span></div><div class="kpi"><b>${r.tt}</b><span>Titres</span></div></div>
 <p class="mut">${esc(r.ti)}</p><button class="btn" onclick="CHAL.play=1;chStart()">Relever le défi</button><button class="btn small sec" onclick="CHAL=null;home()">Plus tard</button></div>`);S=sv;return true;}
function chStart(){if(!CHAL)return home();if(typeof runAsk==='function'&&!runAsk('chStart','Si tu relèves ce défi'))return;S=null;daily=false;draft={...CHAL.d,_rr:1};stepIdx=STEPS.length;nameScreen();}
function chPaste(){const sv=S;S=null;show(`<div class="row"><h2>⚔️ Relever un défi</h2><button class="btn small sec" onclick="home()">← Retour</button></div>
 <div class="card"><p class="mut">Colle ici le lien (ou le code) reçu de ton ami·e.</p><textarea id="chin" style="width:100%;height:90px;box-sizing:border-box;font:12px monospace;background:var(--card2);color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:8px"></textarea>
 <button class="btn" onclick="if(!chOpen(document.getElementById('chin').value))document.getElementById('chpm').textContent='❌ Ce lien ne ressemble pas à un défi valide.'">Ouvrir le défi</button><p id="chpm" class="mut"></p></div>`);S=sv;}
{const _ho16=home;home=function(){_ho16.apply(this,arguments);const cb=document.getElementById('credBtn');if(cb&&!document.getElementById('chBtn'))cb.insertAdjacentHTML('beforebegin',`<a id="chBtn" href="#" onclick="chPaste();return false" style="color:inherit;opacity:.85;font-size:13px">⚔️ Relever un défi</a> · `);};}
/* un nouveau départ normal annule le défi en attente */
{const _nc16=newCareer;newCareer=function(){CHAL=null;return _nc16.apply(this,arguments);};}
{const _sd16=startDaily;startDaily=function(){CHAL=null;return _sd16.apply(this,arguments);};}
/* ouverture par lien : https://…/#defi=… */
(function(){try{const h=location.hash||'';if(/defi=/.test(h)){const c=h.replace(/^.*defi=/,'');history.replaceState&&history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{if(!chOpen(c))home();},0);}}catch(e){}})();
