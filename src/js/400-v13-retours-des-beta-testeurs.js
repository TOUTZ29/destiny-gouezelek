// ---- v13 : retours des bêta-testeurs ----

/* ---------- 1. Filet de sécurité : jamais de « +3,99999 » à l'écran ---------- */
{const _sh13=show;show=function(h){if(typeof h==='string')h=h.replace(/([>\s(])\+(\d+)\.(\d{3,})/g,(m,p,a,b)=>p+'+'+Math.round(parseFloat(a+'.'+b)));_sh13(h);};}

/* ---------- 2. Sauvegarde de la carrière en cours ---------- */
const RUNK='dg_run';
function runSave(){if(!S||S.final)return;try{localStorage.setItem(RUNK,JSON.stringify({v:13,t:Date.now(),daily,s:JSON.stringify(S,(k,v)=>k==='evChoices'?undefined:v)}));}catch(e){}}
function runGet(){try{const r=JSON.parse(localStorage.getItem(RUNK)||'null');return r&&r.s?r:null;}catch(e){return null;}}
function runClear(){try{localStorage.removeItem(RUNK);}catch(e){}}
{const _ss13=startSeason;startSeason=function(){runSave();return _ss13.apply(this,arguments);};}
{const _fi13=finish;finish=function(){const r=_fi13.apply(this,arguments);runClear();return r;};}
function resumeRun(){const r=runGet();if(!r)return home();try{S=JSON.parse(r.s);}catch(e){runClear();return home();}
 daily=!!r.daily;R=mulberry((Math.random()*2147483647)|0);C=null;T=null;D=[];MOMC=null;SNAP=null;draft={};endTab='car';startSeason();}
function runSummary(r){try{const s=JSON.parse(r.s);let team='';try{const sv=S;S=s;team=S.mode==='irl'?county().n:S.mode==='bzh'&&S.bz&&S.bz.teams?myT().n:S.clubName;S=sv;}catch(e){}
 return {n:s.name,age:s.age,team,g:s.gender};}catch(e){return null;}}
let RUN_OK=0;
function runAsk(fn,lbl){const r=runGet();const sm=r&&runSummary(r);if(!sm||RUN_OK){RUN_OK=0;runClear();return true;}const sv=S;S=null;
 show(`<div class="card"><h2>Une carrière est en cours</h2><p><b>${esc(sm.n)}</b> · ${sm.age} ans${sm.team?' · '+esc(sm.team):''}. ${lbl}, elle sera perdue.</p><button class="btn" onclick="resumeRun()">▶️ Reprendre ma carrière</button><button class="btn sec" onclick="RUN_OK=1;${fn}()">Abandonner et continuer</button><button class="btn small sec" onclick="home()">← Accueil</button></div>`);S=sv;return false;}
{const _nc13=newCareer;newCareer=function(){if(!runAsk('newCareer','Si tu commences une nouvelle carrière'))return;_nc13();};}
{const _sd13=startDaily;startDaily=function(){if(!runAsk('startDaily','Si tu lances le défi du jour'))return;_sd13();};}

/* sauvegarde globale : code à copier ou fichier */
function exportCode(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('dg_'))o[k]=localStorage.getItem(k);}
 return 'DGSAVE1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));}
function importCode(code){code=(code||'').trim().replace(/\s+/g,'');if(!code.startsWith('DGSAVE1.'))throw new Error('format');
 const o=JSON.parse(decodeURIComponent(escape(atob(code.slice(8)))));if(!o||typeof o!=='object'||!Object.keys(o).every(k=>k.startsWith('dg_')))throw new Error('contenu');
 const keep=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('dg_'))keep.push(k);}keep.forEach(k=>localStorage.removeItem(k));
 for(const k in o)localStorage.setItem(k,o[k]);}
function saveScreen(){const sv=S;S=null;show(`<div class="row"><h2>Sauvegarde</h2><button class="btn small sec" onclick="settingsScreen()">← Retour</button></div>
 <div class="card"><h3>📤 Emporter ma progression</h3><p class="mut">Ce code contient tes jetons, ton album, tes badges, ton Panthéon et ta carrière en cours. Garde-le précieusement (notes, mail à toi-même…) pour le recharger sur un autre téléphone ou ordinateur.</p>
 <textarea id="svcode" readonly style="width:100%;height:90px;font:12px monospace;background:var(--card2);color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:8px">${exportCode()}</textarea>
 <div class="grid2"><button class="btn" onclick="copyCode()">📋 Copier le code</button><button class="btn sec" onclick="dlCode()">💾 Télécharger</button></div><p id="svmsg" class="mut"></p></div>
 <div class="card"><h3>📥 Récupérer une progression</h3><p class="mut">Colle ici un code de sauvegarde. Attention : il remplace la progression de cet appareil.</p>
 <textarea id="svin" placeholder="DGSAVE1.…" style="width:100%;height:90px;font:12px monospace;background:var(--card2);color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:8px"></textarea>
 <button class="btn sec" onclick="doImport()">Charger cette sauvegarde</button><p id="svmsg2" class="mut"></p></div>`);S=sv;}
function copyCode(){const t=document.getElementById('svcode');const m=document.getElementById('svmsg');const ok=()=>{m.textContent='✅ Code copié.';};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(ok,()=>{t.select();try{document.execCommand('copy');ok();}catch(e){m.textContent='Sélectionne le code et copie-le à la main.';}});
 else{t.select();try{document.execCommand('copy');ok();}catch(e){m.textContent='Sélectionne le code et copie-le à la main.';}}}
async function dlCode(){const txt=exportCode();const name='destiny-gouezelek-sauvegarde-'+todayKey()+'.txt';const m=document.getElementById('svmsg');
 try{if(window.claude&&window.claude.downloads&&window.claude.downloads.save){await window.claude.downloads.save({filename:name,data:new Blob([txt],{type:'text/plain'})});m.textContent='✅ Fichier enregistré.';return;}}catch(e){}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);m.textContent='✅ Fichier téléchargé.';}
function doImport(){const m=document.getElementById('svmsg2');const v=document.getElementById('svin').value;const b=[...document.querySelectorAll('#app button')].find(x=>/Charger cette/.test(x.textContent));
 if(b&&!b.dataset.c){b.dataset.c=1;b.textContent='Touche encore pour confirmer';return;}
 try{importCode(v);m.textContent='✅ Sauvegarde chargée !';setTimeout(home,600);}catch(e){m.textContent='❌ Ce code ne semble pas valide. Vérifie qu\'il est complet.';if(b){delete b.dataset.c;b.textContent='Charger cette sauvegarde';}}}
{const _st13=settingsScreen;settingsScreen=function(){_st13();const c=document.querySelector('#app .card');if(c)c.insertAdjacentHTML('afterend',`<div class="card"><h3>💾 Sauvegarde</h3><p class="mut">Ta progression est enregistrée sur cet appareil, dans ce navigateur. La carrière en cours est sauvegardée au début de chaque saison. En navigation privée, tout s'efface à la fermeture.</p><button class="btn" onclick="saveScreen()">Emporter ou récupérer ma progression</button></div>`);};}

/* ---------- 3. Lycéen·ne jusqu'à 18 ans ---------- */
JOBS.push({k:'lyceen',n:'Lycéen',nf:'Lycéenne',d:'Cours la semaine, matchs le week-end.',fx:{},tr:0,hidden:1});
{const _cc13=createCareer;createCareer=function(){const job=draft.job;_cc13();if(!S||!job||job==='lyceen')return;
 const j=JOBS.find(x=>x.k===job);if(j)for(const k in j.fx)S[k]=clamp(S[k]-j.fx[k],0,99);S.flags.jobLater=job;S.job='lyceen';recalc();};}
{const _ss13b=startSeason;startSeason=function(){if(S&&S.flags&&S.flags.jobLater&&S.age>=18&&S.job==='lyceen'){const k=S.flags.jobLater;delete S.flags.jobLater;S.job=k;const j=JOBS.find(x=>x.k===k);
  if(j)for(const q in j.fx)S[q]=clamp(S[q]+j.fx[q],0,99);recalc();S.flags.jobStart=jobName();}
 const r=_ss13b.apply(this,arguments);if(S&&S.flags&&S.flags.jobStart&&C&&C.hl){C.hl.unshift(`🎓 ${S.mode==='irl'?'Leaving Cert':'Bac'} en poche ! Ta vie d'adulte commence : ${S.flags.jobStart.toLowerCase()}.`);delete S.flags.jobStart;}return r;};}

/* ---------- 6. Choix aléatoire à chaque étape + club au hasard récompensé ---------- */
const RND_CLUB_RW=20;
function pickRnd(){const st=STEPS[stepIdx];const i=Math.floor(Math.random()*curOpts.length);pickOpt(i);if(st.k==='team')draft._rndTeam=1;}
{const _po13=pickOpt;pickOpt=function(i){if(STEPS[stepIdx]&&STEPS[stepIdx].k==='team')draft._rndTeam=0;return _po13(i);};}
{const _rr13=randomRest;randomRest=function(){if(draft.team==null)draft._rndTeam=1;return _rr13();};}
{const _rs13=renderStep;renderStep=function(){_rs13();const st=STEPS[stepIdx];const b=[...document.querySelectorAll('#app button')].find(x=>/Tout aléatoire/.test(x.textContent));
 if(b)b.insertAdjacentHTML('beforebegin',st.k==='team'?`<button class="btn" onclick="pickRnd()">🎲 ${draft.mode==='irl'?'Comté':'Club'} au hasard <span style="opacity:.8">· +${RND_CLUB_RW} 🪙 en fin de carrière</span></button>`:`<button class="btn sec" onclick="pickRnd()">🎲 Au hasard pour cette étape</button>`);};}
{const _cc13b=createCareer;createCareer=function(){_cc13b();if(S&&!S.daily&&draft._rndTeam)S.flags.rndClub=1;};}
{const _fi13b=finish;finish=function(){const first=S&&!S.saved;const r=_fi13b.apply(this,arguments);
 if(first&&S.flags&&S.flags.rndClub&&!S.daily){const m=meta();m.tokens+=RND_CLUB_RW;saveMeta(m);if(S.metaRes){S.metaRes.gain=(S.metaRes.gain||0)+RND_CLUB_RW;(S.metaRes.newly=S.metaRes.newly||[]).push([{e:'🎲',n:S.origin==='irl'?'Comté tiré au hasard':'Club tiré au hasard'},RND_CLUB_RW]);}}return r;};}

/* ---------- 7. Petit signe joueur / joueuse ---------- */
{const _sh13b=show;show=function(h){_sh13b(h);if(!S||!S.gender)return;const sg=S.gender==='f'?'♀':'♂';
 document.querySelectorAll('#app .nm, #app .cc-name').forEach(el=>{if(!el.querySelector('.sx'))el.insertAdjacentHTML('beforeend',` <span class="sx" title="${S.gender==='f'?'Joueuse':'Joueur'}" style="font-size:.7em;opacity:.65;font-weight:400">${sg}</span>`);});};}

/* ---------- 4. Scénarios de match : plus de variété ---------- */
Object.assign(SCEN,{
 derniere:{grp:['att','mid'],txt:'Dernière action du match, un point de retard. Le ballon arrive dans tes mains à 40 mètres, l\'arbitre a déjà le sifflet aux lèvres.',opts:[
  {l:'Tenter les deux points derrière l\'arc',tag:'Audacieux',a:['tec'],b:.3,win:.45,pts:2,ok:['Le ballon plane une éternité… et passe. DEUX POINTS, victoire au buzzer !','De la folie pure. Ça passe, le banc envahit le terrain.'],ko:['Trop court. Le gardien capte et l\'arbitre siffle la fin.','Ça frôle le poteau. Le silence est terrible.']},
  {l:'Assurer le point de l\'égalisation',tag:'Sobre',a:['tec','men'],b:.62,win:.22,pts:1,ok:['Point propre, égalité arrachée. Tout le monde respire.','Pas de folie : le point, et le match nul.'],ko:['Même le point facile s\'échappe. La pression a gagné.','Contré au dernier moment.']},
  {l:'Foncer vers les buts pour le goal',tag:'Risqué',a:['phy'],b:.28,win:.5,g:1,ok:['Tu traverses tout le monde. GOAL à la dernière seconde !','Épaule en avant, frappe sous la barre. Le stade explose.'],ko:['Tu es pris en sandwich. Fin du match.','Ballon arraché, l\'arbitre siffle.']},
  {l:'Servir le coéquipier mieux placé',tag:'Collectif',a:['men'],b:.6,win:.28,ok:['Passe parfaite, ton coéquipier égalise. Il court vers toi pour célébrer.','Tu as vu ce que personne n\'avait vu. Point du copain, match sauvé.'],ko:['Passe interceptée. Rideau.','Ton coéquipier ne s\'y attendait pas. Ballon perdu.']}]},
 contre3:{grp:['att','mid'],txt:'Contre-attaque éclair : vous êtes trois contre deux défenseurs, et c\'est toi qui as le ballon.',opts:[
  {l:'Fixer et décaler au dernier moment',tag:'Collectif',a:['men','tec'],b:.6,win:.25,ok:['Tu fixes, tu décales : point dans un fauteuil.','Le décalage parfait, comme à l\'entraînement.'],ko:['Tu décales trop tôt, le défenseur coupe.','Ta passe part derrière ton coéquipier.']},
  {l:'Feinter la passe et y aller seul·e',tag:'Ruse',a:['tec','men'],b:.42,win:.32,g:1,ok:['Les deux défenseurs suivent ta feinte. Boulevard, GOAL.','Tout le monde attend la passe. GOAL en solo.'],ko:['Personne ne mord à ta feinte. Contré.','Trop gourmand·e : le ballon est perdu.']},
  {l:'Frapper vite pour un point',tag:'Sobre',a:['tec'],b:.65,win:.15,pts:1,ok:['Pas de fioriture : point.','Point vite fait, bien fait.'],ko:['Précipité, le ballon passe à côté.','Ta frappe manque de tout.']},
  {l:'Accélérer et percuter',tag:'Risqué',a:['phy'],b:.35,win:.35,g:1,ok:['Tu prends la vitesse, personne ne suit. GOAL !','Percussion plein axe, frappe croisée. GOAL.'],ko:['Le défenseur te sèche net. Faute pour eux.','Tu glisses au moment de frapper.']}]},
 gardienav:{grp:['att'],txt:'Le gardien adverse est sorti loin de sa ligne pour couper une passe. Il est à 30 mètres de son but, et le ballon tombe dans tes mains.',opts:[
  {l:'Le lob immédiat, de loin',tag:'Panache',a:['tec'],b:.32,win:.4,g:1,ok:['Le lob retombe dans le but vide. Le stade se lève comme un seul homme.','Un lob de 35 mètres. On en parlera encore à Noël.'],ko:['Trop long, sur la barre transversale.','Le défenseur revenu sur la ligne dégage de la tête.']},
  {l:'Prendre le point, sans risque',tag:'Sobre',a:['tec'],b:.75,win:.12,pts:1,ok:['Le point, tranquille. Le coach approuve.','Simple et efficace.'],ko:['Même seul·e, tu rates le point. Incompréhensible.','Le vent dévie le ballon.']},
  {l:'Courir jusqu\'au but vide',tag:'Risqué',a:['phy'],b:.45,win:.35,g:1,ok:['Course de 30 mètres, but vide, GOAL.','Tu sprintes plus vite que le gardien. GOAL.'],ko:['Le gardien revient et te fauche. Rien sifflé.','Rattrapé·e à 5 mètres de la ligne.']},
  {l:'Attendre le soutien et jouer à deux',tag:'Patient',a:['men'],b:.55,win:.2,pts:1,ok:['Tu temporises, ton coéquipier arrive : point facile.','Patience. Point.'],ko:['Le temps d\'attendre, la défense est replacée.','Trop attendu : le gardien est revenu.']}]},
 poteau:{grp:['att','mid'],txt:'La frappe de ton coéquipier heurte le poteau. Le ballon rebondit au milieu de la mêlée, juste devant toi.',opts:[
  {l:'Reprendre de volée',tag:'Panache',a:['tec'],b:.35,win:.35,g:1,ok:['Volée immédiate, petit filet. GOAL !','Le ballon ne touche pas le sol. GOAL de reflexe.'],ko:['La volée part dans la tribune.','Tu rates complètement le ballon. Ça arrive.']},
  {l:'Contrôler et jouer en retrait',tag:'Sang-froid',a:['men'],b:.6,win:.18,pts:1,ok:['Contrôle, remise, point. Le calme au milieu du chaos.','Tu ralentis tout. Point.'],ko:['Le contrôle est trop long, ballon perdu.','Un défenseur surgit et dégage.']},
  {l:'Se jeter dans la mêlée',tag:'Sacrifice',a:['phy'],b:.45,win:.28,g:1,ok:['Tu te jettes, tu pousses le ballon du bout des doigts. GOAL !','Au milieu des crampons, tu marques. Tu saignes un peu, c\'est pas grave.'],ko:['Tu prends un coup de genou. Ballon dégagé.','Faute sur le gardien, coup franc pour eux.']},
  {l:'Réclamer un penalty en tombant',tag:'Vice',a:['cha'],b:.35,win:.25,ok:['L\'arbitre siffle ! Ton coéquipier transforme.','Tu tombes avec art. Penalty… converti.'],ko:['L\'arbitre te demande de te relever. Le public siffle.','Carton jaune pour simulation.']}]},
 kopress:{grp:['gk'],txt:'Les adversaires pressent tout en haut : chaque coéquipier proche est marqué. Tu as le ballon pour le kick-out et le chrono tourne.',opts:[
  {l:'Kick-out long par-dessus le pressing',tag:'Audacieux',a:['tec'],b:.45,win:.25,ok:['Ballon de 60 mètres, ton milieu le capte. Le pressing est cassé.','Long, haut, parfait. Contre-attaque !'],ko:['Capté par leur milieu. Point dans la foulée.','Trop long : sortie de but.']},
  {l:'Court sur le seul arrière démarqué',tag:'Sang-froid',a:['men'],b:.55,win:.2,ok:['Tu repères le trou de souris. Possession gardée.','Passe courte, glaciale. Le pressing n\'a servi à rien.'],ko:['Interception juste devant ton but. Catastrophe.','Ton arrière glisse sur la passe.']},
  {l:'Feinter long puis jouer court',tag:'Bluff',a:['men','tec'],b:.45,win:.25,ok:['Ils reculent tous. Tu joues court, tranquille.','La feinte casse le pressing en deux.'],ko:['Personne n\'a cru ta feinte.','Tu feintes si bien que ton équipe aussi recule.']},
  {l:'Organiser à la voix avant de jouer',tag:'Patron',a:['cha'],b:.55,win:.18,ok:['Tu replaces tout le monde. Kick-out sûr.','Ta voix remet de l\'ordre. Possession.'],ko:['Trop long à organiser : l\'arbitre te pénalise.','Ils pressent pendant que tu parles.']}]},
 unvsun:{grp:['gk'],txt:'Leur attaquant est lancé seul vers ton but. Plus personne entre lui et toi.',opts:[
  {l:'Sortir au-devant pour fermer l\'angle',tag:'Audacieux',a:['phy'],b:.45,win:.3,ok:['Tu te jettes dans ses pieds. Ballon capté !','Sortie parfaite, il ne voit plus le but.'],ko:['Il te lobe tranquillement. But.','Il te contourne. But.']},
  {l:'Rester sur ta ligne et attendre',tag:'Sang-froid',a:['men'],b:.45,win:.3,ok:['Il tire, tu ne bouges qu\'au dernier moment. Arrêt réflexe !','Tu restes debout. Il tire sur toi.'],ko:['Frappe en pleine lucarne. Imparable.','Il prend son temps et ajuste.']},
  {l:'Le pousser vers le côté',tag:'Patient',a:['men','phy'],b:.5,win:.25,ok:['Tu l\'écartes, l\'angle se ferme, il ne prend qu\'un point.','Il finit trop excentré. Frappe à côté.'],ko:['Il ne se laisse pas pousser. But.','Tu recules trop. But.']},
  {l:'Lui parler pour le déconcentrer',tag:'Bluff',a:['cha'],b:.35,win:.28,ok:['« Tu vas rater. » Il rate.','Il entend ta voix et hésite. Ballon capté.'],ko:['Il ne t\'entend même pas. But.','Il te fait un clin d\'œil en marquant.']}]},
 solostar:{grp:['def'],txt:'Leur star part en solo, il fait rebondir le ballon et accélère droit sur toi. Le banc adverse est debout.',opts:[
  {l:'Le tacle au moment du rebond',tag:'Sang-froid',a:['tec','men'],b:.48,win:.25,ok:['Tu attends le rebond et tu chipes le ballon. Propre.','Tacle chirurgical au moment parfait.'],ko:['Tu tacles un poil trop tôt. Faute, point pour eux.','Il change de main et te passe.']},
  {l:'L\'épaule, de toutes tes forces',tag:'Risqué',a:['phy'],b:.38,win:.3,ok:['Le choc résonne jusqu\'à la buvette. Il perd le ballon.','Il rebondit sur toi comme sur un mur.'],ko:['Carton noir. Dix minutes à regarder les autres.','Il esquive, tu tombes tout·e seul·e.']},
  {l:'Reculer et attendre de l\'aide',tag:'Patient',a:['men'],b:.55,win:.18,ok:['Tu temporises, ton coéquipier revient : ballon récupéré.','À deux, vous l\'étouffez.'],ko:['Il ne te laisse pas le temps. Point.','Trop reculé : il frappe et marque.']},
  {l:'Le provoquer pour qu\'il s\'énerve',tag:'Vice',a:['cha','men'],b:.4,win:.25,ok:['Il s\'énerve, te repousse : faute pour vous.','Il perd ses moyens. Ballon perdu pour lui.'],ko:['Il reste calme et marque. Toi, tu as l\'air malin.','L\'arbitre te met un jaune.']}]},
 cartonnoir:{grp:['def','mid'],txt:'Carton noir pour un coéquipier : vous jouez à un de moins pendant dix minutes, avec deux points d\'avance.',opts:[
  {l:'Resserrer le bloc et défendre bas',tag:'Patient',a:['men'],b:.6,win:.18,ok:['Vous fermez tout. Dix minutes sans encaisser.','Bloc compact, ils s\'épuisent.'],ko:['Ils trouvent le trou. Point, puis but.','À force de reculer, vous craquez.']},
  {l:'Courir pour deux',tag:'Sacrifice',a:['phy'],b:.45,win:.25,ok:['Tu fais le travail de deux. Ils ne passent pas.','Tes poumons brûlent, mais l\'avance tient.'],ko:['Crampe à la 8e minute. Ils en profitent.','Tu es partout… et donc nulle part.']},
  {l:'Garder le ballon, ralentir le jeu',tag:'Sobre',a:['tec'],b:.55,win:.2,ok:['Possession, passes courtes, chrono qui tourne.','Ils ne voient plus le ballon.'],ko:['L\'arbitre siffle tenue de balle.','Ballon perdu en plein milieu.']},
  {l:'Gratter des fautes pour casser le rythme',tag:'Malin',a:['men','cha'],b:.45,win:.22,ok:['Chaque arrêt de jeu est une petite victoire.','Ils s\'agacent, vous tenez.'],ko:['L\'arbitre perd patience : coup franc pour eux.','Carton jaune. À 13 maintenant.']}]},
 remontada:{grp:['mid','att'],txt:'Cinq points de retard, dix minutes à jouer. Le coach te regarde : c\'est maintenant ou jamais.',opts:[
  {l:'Chercher le goal coûte que coûte',tag:'Risqué',a:['phy','tec'],b:.32,win:.4,g:1,ok:['GOAL ! Il ne reste plus que deux points. Le stade y croit.','Frappe sous la barre. La remontada est lancée.'],ko:['Contré, contre-attaque, point pour eux. C\'est fini.','Le gardien sort la parade du match.']},
  {l:'Un point à la fois, sans paniquer',tag:'Patient',a:['men'],b:.55,win:.25,pts:1,ok:['Point. Puis un autre. Le doute change de camp.','Pas à pas, vous revenez.'],ko:['Trop lent : le chrono gagne.','Ils gèrent tranquillement.']},
  {l:'Haranguer l\'équipe, tout le monde devant',tag:'Patron',a:['cha'],b:.5,win:.3,ok:['Tes mots réveillent tout le monde. Trois points d\'affilée !','L\'équipe se transforme. Ça revient.'],ko:['Personne ne suit. Vous laissez des boulevards.','L\'énergie retombe vite.']},
  {l:'Les deux points de loin, comme une évidence',tag:'Audacieux',a:['tec'],b:.3,win:.38,pts:2,ok:['DEUX POINTS de 45 mètres. Il ne reste plus rien.','Une frappe qui change tout.'],ko:['Trop loin, trop court.','Le vent pousse le ballon à côté.']}]},
 boue:{grp:['att','mid','def'],txt:'Le terrain est un champ de boue après trois jours de pluie bretonne. Le ballon colle au sol et pèse trois kilos.',opts:[
  {l:'Jouer au pied, court et simple',tag:'Sobre',a:['tec'],b:.6,win:.18,pts:1,ok:['Passes courtes, appuis sûrs. Point.','Pendant que les autres glissent, toi tu joues.'],ko:['Le ballon s\'arrête net dans une flaque.','Tu glisses au moment de frapper.']},
  {l:'Tout dans le combat',tag:'Sacrifice',a:['phy'],b:.5,win:.22,ok:['Tu gagnes tous les duels dans la boue. Ballon récupéré.','Couvert·e de boue de la tête aux pieds, mais vainqueur.'],ko:['Tu finis allongé·e dans la boue. Ballon perdu.','Le duel tourne au catch. Faute contre toi.']},
  {l:'Frapper de loin pendant qu\'ils pataugent',tag:'Audacieux',a:['tec'],b:.32,win:.32,pts:2,ok:['Frappe lourde, le ballon passe. Deux points !','Pendant qu\'ils pataugent, tu tentes. Et ça rentre.'],ko:['Le ballon trempé n\'avance pas.','Ta frappe meurt à 20 mètres.']},
  {l:'Laisser glisser l\'adversaire, puis piquer',tag:'Malin',a:['men'],b:.45,win:.25,ok:['Ton adversaire glisse tout·e seul·e. Tu récupères et tu marques un point.','Tu laisses la boue faire le travail.'],ko:['C\'est toi qui glisses. Ironie.','Tu attends, il attend aussi. Rien.']}]},
 aerien:{grp:['def','gk'],txt:'Long ballon aérien dans le petit rectangle. Trois attaquants sautent avec toi.',opts:[
  {l:'Capter à deux mains, au plus haut',tag:'Audacieux',a:['phy'],b:.45,win:.25,ok:['Tu montes plus haut que tout le monde. Capté !','Les deux mains, au sommet. Le danger est écarté.'],ko:['Le ballon glisse entre tes doigts. But.','Bousculé·e en l\'air, tu lâches tout.']},
  {l:'Boxer loin du but',tag:'Sobre',a:['phy','men'],b:.6,win:.18,ok:['Coup de poing sec, ballon à 30 mètres.','Pas joli, mais efficace.'],ko:['Ton poing touche à peine le ballon.','Le ballon retombe sur un attaquant. Point.']},
  {l:'Bloquer ton attaquant, laisser passer',tag:'Ruse',a:['men'],b:.45,win:.22,ok:['Ton attaquant ne saute même pas. Ballon dehors.','Bloc discret, efficace.'],ko:['Le ballon tombe pile sur un autre. But.','Faute sifflée. Penalty.']},
  {l:'Crier « À moi ! » pour tout le monde',tag:'Patron',a:['cha'],b:.55,win:.2,ok:['Tout le monde s\'écarte, tu captes tranquille.','Ta voix règle tout.'],ko:['Deux coéquipiers se percutent devant toi.','Personne ne t\'a entendu.']}]},
 coequipier:{grp:['mid','def'],txt:'Ton coéquipier reste au sol après un choc. L\'adversaire continue de jouer, l\'arbitre laisse l\'avantage.',opts:[
  {l:'Sortir le ballon en touche',tag:'Collectif',a:['men'],b:.7,win:.1,ok:['Fair-play. Le public applaudit, l\'adversaire te rend le ballon.','Le geste juste. Tout le monde l\'a vu.'],ko:['L\'adversaire ne rend pas le ballon. Point pour eux.','Le geste est beau, mais le coach râle.']},
  {l:'Couper l\'action, quitte à faire faute',tag:'Sacrifice',a:['phy'],b:.5,win:.2,ok:['Faute tactique, jeu arrêté. Ton coéquipier est soigné.','Tu prends un jaune, mais l\'équipe respire.'],ko:['Carton noir. Dix minutes dehors.','Penalty sifflé contre toi.']},
  {l:'Continuer et défendre à fond',tag:'Sang-froid',a:['men','tec'],b:.45,win:.25,ok:['Tu récupères le ballon et tu sors le jeu proprement.','Concentré·e malgré tout. Ballon récupéré.'],ko:['À un de moins, vous craquez. Point.','Tu es distrait·e. Ils passent.']},
  {l:'Interpeller l\'arbitre',tag:'Patron',a:['cha'],b:.45,win:.18,ok:['L\'arbitre arrête le jeu. Respect.','Ton autorité calme tout le monde.'],ko:['« Occupe-toi de jouer. » Jaune pour contestation.','L\'arbitre ne t\'écoute pas.']}]},
 quarante5:{grp:['att','mid'],txt:'Le ballon est sorti derrière leur ligne : « 45 » pour vous. L\'arbitre te tend le ballon.',opts:[
  {l:'Frapper directement entre les perches',tag:'Sang-froid',a:['tec'],b:.48,win:.22,pts:1,ok:['Ça passe pile au milieu. Point.','Frappe parfaite, le drapeau blanc se lève.'],ko:['Le ballon tombe juste avant les perches.','Ça fuit à droite.']},
  {l:'Jouer court pour garder le ballon',tag:'Patient',a:['men'],b:.65,win:.12,ok:['Remise courte, possession, et le point vient trois passes plus tard.','Pas de risque, le ballon reste chez vous.'],ko:['Passe courte interceptée.','Ton coéquipier ne bouge pas. Ballon perdu.']},
  {l:'Long ballon dans la boîte pour un goal',tag:'Risqué',a:['tec','phy'],b:.32,win:.35,ok:['Ballon flottant, mêlée, GOAL de ton pivot !','Centre parfait, but de la tête.'],ko:['Le gardien capte sans trembler.','Ballon dégagé, contre-attaque.']},
  {l:'Faire semblant de frapper, puis passer',tag:'Bluff',a:['men'],b:.45,win:.22,pts:1,ok:['Feinte de frappe, passe, point d\'un coéquipier libre.','Toute la défense saute pour rien.'],ko:['Personne n\'y croit. Ballon perdu.','L\'arbitre siffle : il fallait jouer.']}]}
});
/* plus de variété dans la mise en situation */
const ACT13={att:['Le ballon arrive dans tes mains à 35 mètres des perches.','Tu reçois le ballon dos au but, un défenseur colle à ton maillot.','Un mark au milieu, et le ballon finit dans tes mains, côté gauche.','Ton coéquipier te sert en pleine course, à l\'angle des 20 mètres.'],
 def:['Leur meilleur attaquant fonce droit sur toi.','Le ballon tombe dans ta zone et deux attaquants arrivent à pleine vitesse.','Leur pivot te tourne autour depuis le début du match. Il réclame le ballon.','Le ballon est perdu au milieu : tu es le ou la dernière en défense.'],
 mid:['Le ballon tombe dans ta zone, en plein cœur du jeu.','Le kick-out monte haut au-dessus du milieu de terrain.','Tu récupères un ballon qui traînait, tout le terrain s\'ouvre devant toi.','Ton équipe est acculée : il faut ressortir le ballon proprement.'],
 gk:['Tout se joue sur toi.','Le ballon arrive dans ta surface, le stade retient son souffle.','Tu as le ballon pour le kick-out, le coach te fait des grands gestes.','Leur attaquant a l\'air sûr de lui. Toi aussi, normalement.']};
const SIT13=['Égalité','Un point de retard','Un point d\'avance','Match serré','Deux points de retard','Trois points d\'avance à tenir','Score de parité','Ils viennent d\'égaliser'];
const WX13=['Le vent souffle fort de la mer. ','Une petite pluie fine tombe depuis le coup d\'envoi. ','Le soleil est rasant et éblouit tout le monde. ','La pelouse est grasse et glissante. ','Un brouillard léger tombe sur le terrain. ','',''];
{const _smo13=showMoment;showMoment=function(m){_smo13(m);const card=document.querySelector('#app .card.ev p');if(!card)return;const P=POSd();
 let h=card.innerHTML;const base={att:'Le ballon arrive dans tes mains à 35 mètres des perches.',def:'Leur meilleur attaquant fonce droit sur toi.',mid:'Le ballon tombe dans ta zone, en plein cœur du jeu.',gk:'Tout se joue sur toi.'}[P.grp];
 if(base&&h.includes(base))h=h.replace(base,pick(ACT13[P.grp]));
 if(!m.final)h=h.replace(/\. (Égalité|Un point de retard|Un point d'avance|Un point d’avance|Match serré)\. /,()=>'. '+pick(SIT13)+'. ');
 const w=pick(WX13);if(w)h=h.replace(/^(.*?minute\.)/,'$1 '+w.trim());card.innerHTML=h;};}

/* plus de situations pendant les matchs de sélection et de coupe */
MATCHC.push(
 {k:'vent13',g:'any',t:"Le vent tourne d'un coup à la mi-temps : vous l'aviez dans le dos, vous l'avez maintenant en pleine face.",o:[
  {l:"Jouer bas et au pied",tag:'Patient',a:['tec'],b:.55},{l:"Courir plus que l'adversaire",tag:'Sacrifice',a:['phy'],b:.5},{l:"Profiter des fautes qu'ils commettent",tag:'Malin',a:['men'],b:.48}]},
 {k:'public13',g:'any',t:"Le public adverse te siffle à chaque ballon depuis le début.",o:[
  {l:"Les faire taire avec un geste technique",tag:'Panache',a:['tec'],b:.42},{l:"Ignorer et jouer simple",tag:'Sobre',a:['men'],b:.6},{l:"Leur sourire, ça les énerve encore plus",tag:'Bluff',a:['cha'],b:.48}]},
 {k:'cap13',g:'any',t:"Votre capitaine sort sur blessure. Tout le monde se tourne vers toi.",o:[
  {l:"Prendre le brassard et parler",tag:'Patron',a:['cha'],b:.5},{l:"Montrer l'exemple, sans un mot",tag:'Sacrifice',a:['phy','men'],b:.52},{l:"Laisser le plus ancien s'en charger",tag:'Collectif',a:['men'],b:.6}]},
 {k:'contre13',g:['att','mid'],t:"Ballon récupéré à 70 mètres de leur but, et toute leur équipe est montée.",o:[
  {l:"Sprinter seul·e jusqu'au bout",tag:'Risqué',a:['phy'],b:.4},{l:"Jouer vite en une-deux",tag:'Collectif',a:['tec','men'],b:.55},{l:"Ralentir et attendre le soutien",tag:'Patient',a:['men'],b:.55}]},
 {k:'gkpress13',g:['gk'],t:"Ils pressent tout en haut sur chaque kick-out. Ton coach te crie de trouver une solution.",o:[
  {l:"Kick-out long par-dessus",tag:'Audacieux',a:['tec'],b:.45},{l:"Passe courte au millimètre",tag:'Sang-froid',a:['men'],b:.5},{l:"Feinter et relancer à la main",tag:'Ruse',a:['men','tec'],b:.45}]},
 {k:'duel13',g:['def'],t:"Leur pivot fait deux têtes de plus que toi. Il réclame tous les ballons hauts.",o:[
  {l:"Le devancer devant, toujours",tag:'Audacieux',a:['phy'],b:.45},{l:"Le gêner au saut, sans faute",tag:'Sang-froid',a:['men','phy'],b:.5},{l:"Le chambrer jusqu'à ce qu'il craque",tag:'Vice',a:['cha'],b:.42}]}
);

/* ---------- 5. Feuilles de match : coupe, finales et moments décisifs ---------- */
function oppScorer(on){if(OPP_N[on])return oppPlayer(on);const N=NAMES[S.mode==='irl'?'irl':'bzh']||NAMES.irl;return pick(N[S.gender])+' '+pick(N.s);}
const deN=n=>/^[AEIOUYÀÂÉÈÊÎÔÛÆŒÁÍÓÚaeiouyéèêáíóú]/.test(String(n))?"d'"+n:'de '+n;
function matesFor(){if(S.mode==='bzh'||S.mode==='fra')return BZ_MATES[S.gender];const N=NAMES[S.mode]||NAMES.irl;if(!S.flags.mates){const out=[];for(let i=0;i<8;i++)out.push(pick(N[S.gender])+' '+pick(N.s));S.flags.mates=out;}return S.flags.mates;}
function matchTimeline(sa,sb,oname,mine){
 const dur=gameMin(),mn=()=>ri(1,dur-1);const ev=[];const mates=matesFor();let myG=mine.g,myP=mine.p;
 for(let i=0;i<sa[0];i++){const me=myG>0;if(me)myG--;ev.push({m:mn(),h:me,t:me?`⚽ But ${deN(esc(S.name))} !`:`⚽ But ${deN(pick(mates))}`});}
 const myPts=Math.min(myP,sa[1]);for(let i=0;i<myPts;i++)ev.push({m:mn(),h:1,t:`⚪ Point ${deN(esc(S.name))}`});
 const rest=sa[1]-myPts;if(rest>0){const sh=shuffle(mates).slice(0,3);const cnt={};for(let i=0;i<rest;i++){const n=sh[i%sh.length];cnt[n]=(cnt[n]||0)+1;}ev.push({m:dur+1,sum:1,t:'⚪ Autres points : '+Object.entries(cnt).map(([n,c])=>`${esc(n)} (${c})`).join(', ')});}
 for(let i=0;i<sb[0];i++)ev.push({m:mn(),t:`🥅 But encaissé, ${esc(oppScorer(oname))}`});
 const extras=['🟨 Carton jaune',`⬛ Carton noir : ${dur<=30?'cinq':'dix'} minutes à ${S.mode==='irl'?14:8}`,'Poteau !','Sauvetage sur la ligne !','Mark spectaculaire au milieu','🔁 Changement : le coach fait tourner','🩹 Arrêt de jeu pour un joueur au sol','🎯 Coup franc manqué de peu'];
 const nx=chance(0.6)?ri(1,2):0;shuffle(extras).slice(0,nx).forEach(t=>ev.push({m:mn(),t}));
 return ev.sort((a,b)=>a.m-b.m).map(e=>e.sum?`<li class="mut">${e.t}</li>`:`<li><span class="mut">${e.m}'</span> ${e.h?`<b style="color:var(--acc)">${e.t}</b>`:e.t}</li>`).join('');
}
function sheetHTML(home,away,sa,sb,mine){return `<details class="sheet" style="margin:10px 0;background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:8px 12px"><summary style="cursor:pointer;font-weight:600">📋 Feuille de match · ${esc(home)} ${sc(sa)} – ${sc(sb)} ${esc(away)}</summary><ul class="hl" style="font-size:14px;margin:8px 0 0">${matchTimeline(sa,sb,away,mine)}</ul></details>`;}
function extraMine(ok,o){const P=POSd();const st=S.status==='T';const base={att:[1,3],mid:[0,2],def:[0,1],gk:[0,0]}[P.grp]||[0,1];
 let p=st?ri(base[0],base[1]):ri(0,Math.min(1,base[1]));let g=P.grp==='att'&&st&&chance(0.12)?1:0;if(S.niveau<55){p=Math.min(p,1);g=0;}return {p,g};}
function addMine(x,tgt){if(!x.p&&!x.g)return;if(tgt==='sel'){S.st.selP+=x.p;S.st.selG+=x.g;}else if(tgt==='c'){C.p+=x.p;C.g+=x.g;S.st.cP+=x.p;S.st.cG+=x.g;}else{C.clP+=x.p;C.clG+=x.g;S.st.clP+=x.p;S.st.clG+=x.g;}}
let LASTG=null;
const GAMEP0=gameP;gameP=function(a,b){const r=GAMEP0(a,b);LASTG={sa:r[0],sb:r[1]};return r;};
{const _mp13=momentPick;momentPick=function(i){const m=MOMC&&MOMC.m;const o=MOMC&&MOMC.opts&&MOMC.opts[i];LASTG=null;_mp13(i);
 try{if(!m||!o)return;const out=document.querySelector('#app .outcome');if(!out)return;const win=out.classList.contains('up');
  let sa,sb;if(LASTG&&(tot(LASTG.sa)>tot(LASTG.sb))===win){sa=LASTG.sa;sb=LASTG.sb;}else{for(let k=0;k<30;k++){const r=GAMEP0(60,60);sa=r[0];sb=r[1];if(tot(sa)!==tot(sb)&&(tot(sa)>tot(sb))===win)break;}if(tot(sa)===tot(sb)){if(win)sa[1]++;else sb[1]++;}}
const momOk=C.mok&&MOMC&&MOMC.o===o&&D.join('').includes('class="up"');
  const mine={p:0,g:0};if(momOk&&o){mine.p+=o.pts||0;mine.g+=o.g||0;}const ex=extraMine(win,o);mine.p+=ex.p;mine.g+=ex.g;
  mine.p=Math.min(mine.p,sa[1]);mine.g=Math.min(mine.g,sa[0]);
  const tgt=m.bzh?'sel':S.mode==='irl'&&C.inCounty?'c':'cl';addMine({p:Math.max(0,mine.p-((momOk&&o.pts)||0)),g:Math.max(0,mine.g-((momOk&&o.g)||0))},tgt);
  let home=S.mode==='irl'?(C.inCounty?county().n:S.clubName):(m.bzh?'Bretagne':(S.bz&&S.bz.teams?myT().n:S.clubName));let away=m.opp||'';
  if(!away){const mt=String(m.title).match(/·\s*(.+?)\s+[–-]\s+(.+)$/);if(mt){home=mt[1];away=mt[2];}else away='Adversaire';}
  out.insertAdjacentHTML("afterend",sheetHTML(home,away,sa,sb,mine));}catch(e){}};}
{const _cp13=cupPlay;cupPlay=function(b){LASTG=null;const c=T,o=c.opps[c.r];_cp13(b);try{if(!LASTG)return;const sa=LASTG.sa,sb=LASTG.sb;const mine=c.plays?extraMine(tot(sa)>tot(sb)):{p:0,g:0};mine.p=Math.min(mine.p,sa[1]);mine.g=Math.min(mine.g,sa[0]);addMine(mine,'cl');
 const ttl=document.querySelector('#app .card.ev .ttl');if(ttl)ttl.insertAdjacentHTML('afterend',sheetHTML(c.me.n,o.n,sa,sb,mine).replace('<details ','<details open '));}catch(e){}};}

/* ---------- accueil : reprendre la carrière ---------- */
{const _ho13=home;home=function(){_ho13();const r=runGet();if(!r)return;const s=runSummary(r);if(!s)return;const app=document.getElementById('app');const hero=app.querySelector('.btn');
 const html=`<div class="card" style="border:1px solid var(--acc)"><div class="row" style="align-items:center"><div><div class="mut" style="font-size:12px;letter-spacing:1px;text-transform:uppercase">Carrière en cours${r.daily?' · défi du jour':''}</div><b>${esc(s.n)}</b> <span class="mut">${s.g==='f'?'♀':'♂'} · ${s.age} ans${s.team?' · '+esc(s.team):''}</span></div></div><button class="btn" onclick="resumeRun()">▶️ Reprendre ma carrière</button></div>`;
 const first=app.querySelector('.card');if(first)first.insertAdjacentHTML('beforebegin',html);else app.insertAdjacentHTML('afterbegin',html);};}
