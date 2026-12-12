// Astuces de première carrière, nouveautés pour les anciens joueurs, réglages d'accessibilité, rapport de bug.
const {open,newCareer,playToEnd}=require('./lib');const issues=[];
// 1. Nouveau joueur : des astuces apparaissent, pas de « Quoi de neuf »
const w=open();w.eval('home()');if(w.document.getElementById('newsCard'))issues.push('nouveautés montrées à un nouveau joueur');
newCareer(w,'bzh','f');const tips=new Set();playToEnd(w,{onScreen:app=>{app.querySelectorAll('.tip[id^=tip_]').forEach(t=>tips.add(t.id));}});
if(tips.size<4)issues.push('trop peu d\'astuces : '+[...tips].join(','));
// 2. Ancien joueur, ancienne version : le « Quoi de neuf » s'affiche puis disparaît
const w2=open({dg_meta:JSON.stringify({careers:4,tokens:10,owned:[],badges:[],eq:[]}),dg_save_v:'1'});w2.eval('home()');
if(!w2.document.getElementById('newsCard'))issues.push('pas de Quoi de neuf pour un ancien joueur');w2.eval('newsDone();home()');if(w2.document.getElementById('newsCard'))issues.push('Quoi de neuf revient après fermeture');
// 3. Réglages : accessibilité et bug
w2.eval('settingsScreen()');const t=w2.document.getElementById('app').textContent;['Confort de lecture','Contraste renforcé','Signaler un bug','Quoi de neuf','version'].forEach(x=>{if(!t.includes(x))issues.push('réglage absent : '+x);});
w2.eval("uiSet('z',1.3)");if(!w2.document.body.classList.contains('ui-zoom'))issues.push('taille du texte non appliquée');
w2.eval("bugOpen('bug')");const r=w2.document.getElementById('bugtxt');if(!r||!/Version : 1\./.test(r.value))issues.push('rapport de bug incomplet');
issues.push(...w.errors,...w2.errors);console.log(JSON.stringify({tips:[...tips],issues}));
