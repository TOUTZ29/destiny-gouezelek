/* ============ RNG & helpers ============ */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
let R=mulberry((Math.random()*2147483647)|0);
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const rf=(a,b)=>a+R()*(b-a);
const pick=a=>a[Math.floor(R()*a.length)];
const V=a=>Array.isArray(a)?pick(a):a;
const chance=p=>R()<p;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const logi=x=>1/(1+Math.exp(-x));
function poisson(l){if(l<=0)return 0;let L=Math.exp(-l),k=0,p=1;do{k++;p*=R();}while(p>L);return k-1;}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $app=document.getElementById('app');
function show(h){$app.innerHTML=h;try{window.scrollTo(0,0);}catch(e){}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function load(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dateSeed(){let h=2166136261;for(const ch of 'dg'+todayKey()){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
