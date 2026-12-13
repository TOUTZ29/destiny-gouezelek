// Défi du jour : chaque objectif a trois paliers croissants pour chaque côté où il peut tomber.
const {open}=require('./lib');const w=open();const issues=[];
const r=JSON.parse(w.eval(`JSON.stringify(DOBJ.map(o=>({n:o.n,bzh:o.irl?null:objT(o,'bzh'),irl:o.bzh?null:objT(o,'irl')})))`));
for(const o of r)for(const m of ['bzh','irl']){const t=o[m];if(t===null)continue;if(!Array.isArray(t)||t.length!==3||!(t[0]>0&&t[0]<t[1]&&t[1]<t[2]))issues.push(`${o.n} (${m}) : paliers invalides ${JSON.stringify(t)}`);}
issues.push(...w.errors);console.log(JSON.stringify({issues}));
