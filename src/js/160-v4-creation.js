/* ================= v4 : création ================= */
function createCareer(){
 const nm=(document.getElementById('nm').value||'').trim()||randName();
 const base=draft.mode==='irl'?ri(38,46):ri(32,40);
 S={name:nm,gender:draft.gender,mode:draft.mode,origin:draft.mode,pos:draft.pos,ado:draft.ado,mentor:draft.mentor,job:draft.job,dream:draft.dream,daily,
  age:16,year:2027,tec:base+ri(-7,7),phy:base+ri(-7,7),men:base+ri(-7,7),cha:base+ri(-7,7),niveau:0,potentiel:Math.round(POT0[0]+Math.pow(R(),POT0[2])*POT0[1]),
  discipline:ri(45,65),rep:draft.mode==='irl'?ri(10,22):ri(8,18),coach:ri(45,60),vest:ri(45,60),forme:ri(65,80),moral:ri(55,70),boulot:ri(10,22),vie:ri(45,60),
  temp:null,style:null,traits:[],status:'T',lastOvr:0,hist:[],perks:[],
  county:draft.mode==='irl'?draft.team:null,clubName:draft.mode==='irl'?pick(PARISH):draft.team,clubStr:ri(1,5),clubYears:0,
  selected:false,everSelected:false,countyYears:0,captain:false,retiredCounty:false,
  bz:{caps:0,lvl:null,everA:false,everB:false,captain:0,retired:0,teams:null,sb:50,selector:null},
  derby:{tw:0,tl:0,seasons:0,lostSeasons:0},
  afl:{active:false,left:0,games:0,seasons:0},cur:{},seen:{},flags:{},log:[],
  st:{cApps:0,cG:0,cP:0,clApps:0,clG:0,clP:0,selG:0,selP:0},
  tr:{sam:0,tail:0,prov:0,league:0,clubCounty:0,clubProv:0,clubAI:0,minor:0,u20:0,irules:0,bzhChamp:0,bzhCup:0,shield:0,div2:0,div3:0,euroClub:0,euroSel:0,euroB:0,world:0,fraChamp:0,aflPrem:0},
  aw:{allstar:0,foty:0,yfoty:0,samCaptain:0,poy:0,teamYear:0,ypoy:0,topScorer:0}};
 S.potA={};['tec','phy','men','cha'].forEach(a=>S.potA[a]=clamp(S.potentiel+ri(-8,6),45,99));
 [ADO.find(a=>a.k===S.ado),MENTOR.find(a=>a.k===S.mentor),JOBS.find(a=>a.k===S.job)].forEach(o=>{for(const k in o.fx)S[k]=clamp(S[k]+o.fx[k],0,99);});
 if(S.mentor==='diwan')S.traits.push('bretonnant');
 if(!daily){const m=meta();S.perks=m.eq.slice();S.perks.forEach(k=>{if(k==='scouted')S.rep+=15;if(k==='gift')S.tec+=4;if(k==='gem'){S.potentiel=clamp(S.potentiel+6,0,99);for(const a in S.potA)S.potA[a]=clamp(S.potA[a]+6,0,99);}if(k==='leader')S.traits.push('capitaine');if(k==='titanium')S.traits.push('incassable');if(k==='vision')S.traits.push('precoce');if(k==='chouchen')S.traits.push('eternel');});}
 recalc();S.lastOvr=S.niveau;S.holo=R()<1/15;
 const pool=NAMES[S.mode];S.rival={n:pick(pool[S.gender])+' '+pick(pool.s),ovr:S.niveau+rf(-2,5),pot:ri(72,95),hist:[]};
 S.rivalParish=pick(PARISH.filter(x=>x!==S.clubName));
 if(S.mode==='bzh'){initBz(draft.team);if(draft.team==='Menez Are')S.flags.menez=1;}
 if(daily)S.dobj=dailyObj(S.mode).n;
 scout();
}
