// Les fils rouges apparaissent bien : sur 3 carrières, au moins 6 « Suite » d'histoire au total, sans texte cassé.
const {open,newCareer,playToEnd}=require('./lib');const issues=[];let total=0;
for(const [m,g] of [['bzh','m'],['irl','f'],['bzh','f']]){const w=open();newCareer(w,m,g);let last='';
 playToEnd(w,{onScreen:app=>{const k=app.querySelector('.card.ev .kick');const t=k&&k.textContent;if(t&&t!==last){last=t;if(/Suite/.test(t))total++;if(/undefined|null|NaN/.test(t))issues.push('étiquette cassée : '+t);}}});
 issues.push(...w.errors);}
if(total<6)issues.push('trop peu de suites : '+total);console.log(JSON.stringify({total,issues:[...new Set(issues)]}));
