// Une ancienne sauvegarde (format 0, champs manquants) est convertie sans perte ; une carrière en cours abîmée est écartée sans planter.
const {open}=require('./lib');const issues=[];
const w=open({dg_meta:JSON.stringify({tokens:'120',owned:['une'],careers:3}),dg_run:'{"v":13,"s":"{abîmé"}'});
const m=JSON.parse(w.localStorage.getItem('dg_meta'));if(m.tokens!==120||!Array.isArray(m.badges)||!m.owned.includes('une')||m.careers!==3)issues.push('méta mal convertie');
if(w.localStorage.getItem('dg_run'))issues.push('carrière abîmée gardée');if(w.localStorage.getItem('dg_save_v')!=='1')issues.push('version non notée');
issues.push(...w.errors);console.log(JSON.stringify({issues}));
