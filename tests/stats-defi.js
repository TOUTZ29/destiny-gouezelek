// Mesure (pas un test) : valeurs des objectifs du défi du jour sur des profils du jour tirés au hasard (choix au hasard).
const {open,playToEnd}=require('./lib');const [,,n,s0]=process.argv;const out=[];
for(let i=0;i<(+n||3);i++){const w=open();w.eval(`dateSeed=()=>${(+s0||1)*1000+i};startDaily()`);w.document.getElementById('nm').value='Test';w.eval('createCareer()');
 if(!playToEnd(w)){continue;}
 out.push(w.eval('({m:S.mode,o:S.origin,v:DOBJ.map(o=>(o.bzh&&S.mode!=="bzh")||(o.irl&&S.mode!=="irl")?null:o.v())})'));w.close();}
console.log(JSON.stringify(out));
