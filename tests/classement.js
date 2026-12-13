// Classement du défi du jour (site) : envoi du résultat d'un joueur connecté, lecture publique, bouton sur l'accueil.
const {open,playToEnd}=require('./lib');const fs=require('fs');const path=require('path');const issues=[];
const w=open();const add=f=>{const s=w.document.createElement('script');s.textContent=fs.readFileSync(path.join(__dirname,'..',f),'utf8');w.document.body.appendChild(s);};
const db={};const calls=[];
w.fetch=async(url,opt={})=>{calls.push((opt.method||'GET')+' '+url.replace(/^.*documents/,''));const m=opt.method||'GET';
 const ok=(o)=>({ok:true,status:200,json:async()=>o});
 if(/:runQuery$/.test(url)){const rows=Object.entries(db).sort((a,b)=>b[1].k-a[1].k).map(([id,f])=>({document:{name:'x/scores/'+id,fields:{p:{stringValue:f.p||'Rivalou'},n:{stringValue:f.n},v:{integerValue:String(f.v)},sc:{integerValue:String(f.sc)},st:{integerValue:String(f.st)},g:{stringValue:f.g}}}}));return ok(rows);}
 const id=url.split('/').pop();if(/\/daily\//.test(url)){if(m==='GET')return db[id]?ok({fields:{k:{integerValue:String(db[id].k)}}}):{ok:false,status:404,json:async()=>({})};
  if(m==='PATCH'){const f=JSON.parse(opt.body).fields;db[id]={p:f.p&&f.p.stringValue,n:f.n.stringValue,v:+f.v.integerValue,sc:+f.sc.integerValue,st:+f.st.integerValue,k:+f.k.integerValue,g:f.g.stringValue};return ok({});}}
 return {ok:false,status:404,json:async()=>({})};};
add('cloud.js');add('classement.js');
db.rival={n:'Rival Test',v:1,sc:10,st:0,k:100010,g:'m'};
w.eval("DGCloud._test.setUser({uid:'moi',email:'x',displayName:'X',getIdToken:async()=>'tok'});home()");
if(!w.document.getElementById('lbBtn'))issues.push('bouton Classement absent de l\'accueil');
w.eval('startDaily()');w.document.getElementById('nm').value='Soazig Test';w.eval('createCareer()');
playToEnd(w);
if(!w.document.getElementById('psEnd'))issues.push('pseudo non demandé');else{w.document.getElementById('psEnd').value='Toutz29';w.eval("DGClassement.savePseudo('psEnd',true)");}
setTimeout(()=>{if(!db.moi)issues.push('résultat non envoyé');else if(db.moi.n!=='Soazig Test'||db.moi.p!=='Toutz29')issues.push('mauvais nom ou pseudo envoyé');
 const t=(w.document.getElementById('lbEndTxt')||{}).textContent||'';if(!/Tu es|Résultat envoyé/.test(t))issues.push('place non affichée : '+t);
 w.eval('DGClassement.screen()');setTimeout(()=>{const txt=w.document.getElementById('app').textContent;if(!/Rivalou/.test(txt)||!/Toutz29/.test(txt)||!/avec Soazig Test/.test(txt))issues.push('classement incomplet : '+txt.slice(0,200));
  issues.push(...w.errors);console.log(JSON.stringify({db,issues}));process.exit(0);},200);},600);
