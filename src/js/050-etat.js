/* ============ État ============ */
let S=null,C=null,daily=false,draft={},stepIdx=0,curOpts=[],D=[],endTab='car',MOMC=null;
const G=(m,f,g)=>((g||(S&&S.gender))==='f')?f:m;
const CUP=()=>((S?S.gender:draft.gender)==='f')?{sam:'Brendan Martin Cup',tail:'Mary Quinn Cup',foty:'Joueuse de l\'année',yfoty:'Jeune joueuse de l\'année',afl:'AFLW'}:{sam:'Sam Maguire',tail:'Tailteann Cup',foty:'Footballer of the Year',yfoty:'Young Footballer of the Year',afl:'AFL'};
const county=()=>S.county?CTY(S.county):null;
const tier=c=>(S.gender==='f'?c.tf:c.tm);
const POSd=()=>POS.find(p=>p.k===S.pos);
const posName=()=>{const p=POSd();return S.gender==='f'&&p.nf?p.nf:p.n;};
const jobD=()=>JOBS.find(x=>x.k===S.job);
const jobName=()=>{const j=jobD();return S.gender==='f'&&j.nf?j.nf:j.n;};
const thr=()=>53+tier(county())*5-(S.rep>70?2:0)+(S.origin==='bzh'?14:0);
const celt=()=>S.mode==='bzh'||S.mode==='fra';
const has=t=>S.traits.includes(t);
function recalc(){const w=POSd().w;S.niveau=clamp(S.tec*w[0]+S.phy*w[1]+S.men*w[2]+S.cha*w[3],10,99);}
function tagMod(tag){if(!tag||!S.temp)return 0;const t=TEMPS[S.temp];return t.carry.includes(tag)?1:t.cost.includes(tag)?-1:0;}
const ch=(p,tag)=>chance(clamp(p+tagMod(tag)*TMK_EV+EV_SHIFT+(typeof momBonus==='function'?momBonus():0),0.03,0.97));
function fx(o){
 for(let k in o){let v=o[k];if(!v)continue;
  if(k==='niveau'){const w=POSd().w;const idx=[0,1,2].sort((a,b)=>w[b]-w[a]).slice(0,2);idx.forEach(i=>fx({[['tec','phy','men'][i]]:v}));continue;}
  if(k==='physique')k='phy';
  if(k==='potentiel'){S.potentiel=clamp(S.potentiel+v,40,99);for(const a in S.potA)S.potA[a]=clamp(S.potA[a]+v,30,99);}
  else{if(Math.abs(v)>=3)v=Math.round(v*rf(0.65,1.35));S[k]=clamp(S[k]+v,0,99);}
  D.push(`<span class="${v>0?'up':'dn'}">${v>0?'+':''}${v} ${LBL[k]}</span>`);
 }
 recalc();
}
function addTrait(k){if(has(k))return;S.traits.push(k);D.push(`<span class="vi">${TRAITS[k].e} Trait : ${TRAITS[k].n}</span>`);}
const traitName=k=>TRAITS[k].n;
