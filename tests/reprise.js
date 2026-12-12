// Reprise : on quitte la page en pleine carrière, on revient, « Reprendre ma carrière » permet de finir.
const {open,newCareer,playToEnd}=require('./lib');const issues=[];
let w=open();newCareer(w,'bzh','m');let saved=null;
playToEnd(w,{maxSteps:400,onScreen:(app,ww)=>{if(!saved&&ww.eval('S&&S.age>=22'))saved={dg_run:ww.localStorage.getItem('dg_run'),dg_meta:ww.localStorage.getItem('dg_meta')||'{}'};}});
if(!saved||!saved.dg_run)issues.push('pas de sauvegarde en cours de carrière');
else{const w2=open(saved);w2.eval('home()');const b=[...w2.document.querySelectorAll('#app button')].find(b=>/Reprendre ma carrière/.test(b.textContent));
 if(!b)issues.push('bouton Reprendre absent');else{b.click();if(!playToEnd(w2))issues.push('reprise non terminée');issues.push(...w2.errors);}}
console.log(JSON.stringify({issues}));
