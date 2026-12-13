// Classements (site) : défi du jour et meilleures carrières (jour, semaine, mois). Faux serveur Firestore en mémoire.
const {open,playToEnd,newCareer}=require('./lib');const fs=require('fs');const path=require('path');const issues=[];
const w=open();const add=f=>{const s=w.document.createElement('script');s.textContent=fs.readFileSync(path.join(__dirname,'..',f),'utf8');w.document.body.appendChild(s);};
const db={};// clé : chemin de collection, puis id
const val=v=>v.integerValue!==undefined?+v.integerValue:v.booleanValue!==undefined?v.booleanValue:v.stringValue;
const enc=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='number'?{integerValue:String(v)}:typeof v==='boolean'?{booleanValue:v}:{stringValue:v}]));
w.fetch=async(url,opt={})=>{const m=opt.method||'GET';const ok=o=>({ok:true,status:200,json:async()=>o});const p=url.replace(/^.*documents\//,'');
 if(/:runQuery$/.test(p)){const c=p.replace(/:runQuery$/,'')+'/scores';const q=JSON.parse(opt.body).structuredQuery;const f=q.orderBy[0].field.fieldPath;
  const rows=Object.entries(db[c]||{}).sort((a,b)=>b[1][f]-a[1][f]).slice(0,q.limit).map(([id,d])=>({document:{name:c+'/'+id,fields:enc(d)}}));return ok(rows);}
 const i=p.lastIndexOf('/');const c=p.slice(0,i),id=p.slice(i+1);
 if(m==='GET')return db[c]&&db[c][id]?ok({fields:enc(db[c][id])}):{ok:false,status:404,json:async()=>({})};
 if(m==='PATCH'){const f=JSON.parse(opt.body).fields;(db[c]=db[c]||{})[id]=Object.fromEntries(Object.entries(f).map(([k,v])=>[k,val(v)]));return ok({});}
 return {ok:false,status:404,json:async()=>({})};};
add('cloud.js');add('classement.js');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const wk=w.eval('DGClassement._weekKey(new Date(2026,11,13))'),wk2=w.eval('DGClassement._weekKey(new Date(2027,0,1))'),wk3=w.eval('DGClassement._weekKey(new Date(2026,0,1))');
 if(wk!=='2026-S50'||wk2!=='2026-S53'||wk3!=='2026-S01')issues.push('semaine ISO fausse : '+[wk,wk2,wk3]);
 const today=w.eval('todayKey()');db[`daily/${today}/scores`]={rival:{p:'Rivalou',n:'Rival Test',v:1,sc:10,st:0,k:100010,g:'m'}};
 w.eval("DGCloud._test.setUser({uid:'moi',email:'x',displayName:'X',getIdToken:async()=>'tok'});home()");
 if(!w.document.getElementById('lbBtn'))issues.push('bouton Classement du jour absent de l\'accueil');
 if(!w.document.getElementById('lbCarBtn'))issues.push('bouton Classements des carrières absent de l\'accueil');
 if(/Ta carrière est écrite/.test(w.document.getElementById('app').textContent))issues.push('astuce de fin affichée sur l\'accueil');
 // 1. défi du jour
 w.eval('startDaily()');w.document.getElementById('nm').value='Soazig Test';w.eval('createCareer()');playToEnd(w);
 if(!w.document.getElementById('psEnd'))issues.push('pseudo non demandé');else{w.document.getElementById('psEnd').value='Toutz29';w.eval("DGClassement.savePseudo('psEnd',true)");}
 await wait(500);const dd=(db[`daily/${today}/scores`]||{}).moi;
 if(!dd)issues.push('défi : résultat non envoyé');else if(dd.n!=='Soazig Test'||dd.p!=='Toutz29')issues.push('défi : mauvais nom ou pseudo');
 if(Object.keys(db).some(k=>/^best\//.test(k)))issues.push('un défi du jour compte dans le classement des carrières');
 w.eval("DGClassement.screen('defi')");await wait(200);let txt=w.document.getElementById('app').textContent;
 if(!/Rivalou/.test(txt)||!/Toutz29/.test(txt)||!/avec Soazig Test/.test(txt))issues.push('classement du défi incomplet : '+txt.slice(0,200));
 // 2. carrière normale : envoyée dans les trois périodes
 w.eval('home()');newCareer(w,'bzh','f','Maiwenn Test');playToEnd(w);await wait(800);
 const sc=w.eval('S.final.sc');const keys=Object.keys(db).filter(k=>/^best\//.test(k));
 if(keys.length!==3)issues.push('carrière : attendu 3 périodes, obtenu '+keys.join(','));
 for(const k of keys){const d=db[k].moi;if(!d||d.sc!==sc||d.n!=='Maiwenn Test'||d.p!=='Toutz29'||!d.ti)issues.push('carrière mal enregistrée dans '+k);}
 const et=(w.document.getElementById('lbEndTxt')||{}).textContent||'';if(!/Jour : .*Semaine : .*Mois :/.test(et))issues.push('places non affichées : '+et);
 // 3. une carrière moins bonne ne remplace pas la meilleure
 for(const k of keys)db[k].moi.sc=99999;
 w.eval('home()');newCareer(w,'irl','m','Ciaran Test');playToEnd(w);await wait(800);
 for(const k of keys)if(db[k].moi.sc!==99999)issues.push('meilleure carrière écrasée dans '+k);
 w.eval("DGClassement.screen('s')");await wait(200);txt=w.document.getElementById('app').textContent;
 if(!/Toutz29/.test(txt)||!/Maiwenn Test/.test(txt))issues.push('classement de la semaine incomplet : '+txt.slice(0,200));
 issues.push(...w.errors);console.log(JSON.stringify({issues}));process.exit(0);
})();
