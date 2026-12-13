// Lance tous les tests, chacun dans son propre processus (le faux navigateur consomme beaucoup de mémoire).
const {execFileSync}=require('child_process');const path=require('path');
const jobs=[['sim.js','bzh','m','2'],['sim.js','bzh','f','2'],['sim.js','irl','m','2'],['sim.js','irl','f','2'],['defi.js','bzh'],['defi.js','irl'],['reprise.js'],['migration.js'],['fils-rouges.js'],['confort.js'],['classement.js'],['paliers.js']];
let fail=0;for(const [f,...a] of jobs){let r;try{r=JSON.parse(execFileSync('node',[path.join(__dirname,f),...a],{encoding:'utf8',maxBuffer:1e7}).trim().split('\n').pop());}catch(e){r={issues:['plantage : '+String(e.message).slice(0,200)]};}
 const ok=!r.issues.length;if(!ok)fail++;console.log(`${ok?'✅':'❌'} ${f} ${a.join(' ')}${ok?'':' → '+r.issues.join(' | ')}`);}
console.log(fail?`\n${fail} test(s) en échec`:'\nTous les tests passent.');process.exit(fail?1:0);
