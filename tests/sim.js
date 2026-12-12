// Carrières complètes au hasard : aucune erreur, aucun « undefined », aucun nombre à rallonge à l'écran.
const {open,newCareer,playToEnd}=require('./lib');const [,,mode,gender,n]=process.argv;const issues=[];const scores=[];
for(let i=0;i<(+n||2);i++){const w=open();newCareer(w,mode,gender);
 const ok=playToEnd(w,{onScreen:app=>{const t=app.textContent;if(/undefined|NaN|\[object/.test(t))issues.push('texte cassé : '+(t.match(/.{0,40}(undefined|NaN|\[object).{0,20}/)||[''])[0]);if(/\d+\.\d{4,}/.test(t))issues.push('nombre à rallonge : '+t.match(/.{0,20}\d+\.\d{4,}.{0,10}/)[0]);}});
 if(!ok)issues.push('carrière non terminée');issues.push(...w.errors);scores.push(w.eval('S.final&&S.final.sc'));}
console.log(JSON.stringify({mode,gender,scores,issues:[...new Set(issues)].slice(0,8)}));
