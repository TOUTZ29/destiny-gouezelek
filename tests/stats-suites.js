// Mesure (pas un test) : combien de « Suite » d'histoire par carrière, et lesquelles.
const {open,newCareer,playToEnd}=require('./lib');const [,,mode,gender,n]=process.argv;const out=[];
for(let i=0;i<(+n||3);i++){const w=open();newCareer(w,mode,gender);let last='';const seen=[];
 playToEnd(w,{onScreen:app=>{const k=app.querySelector('.card.ev .kick');const t=k&&k.textContent;if(t&&t!==last){last=t;if(/Suite/.test(t))seen.push(t.replace('↪️ Suite · ',''));}}});
 out.push({n:seen.length,seen,seasons:w.eval('S.log.length')});}
console.log(JSON.stringify(out));
