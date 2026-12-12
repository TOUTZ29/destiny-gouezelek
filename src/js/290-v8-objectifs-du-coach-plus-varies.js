/* ================= v8 : objectifs du coach plus variés ================= */
function setObjective(){
 const o=[];const nt=(6.3+Math.min(1.0,(S.age-16)*0.06)).toFixed(1);const P=POSd();const st=S.status==='T';
 o.push({t:`Note de saison ≥ ${nt}`,ok:()=>C.note>=+nt});
 if(!st)o.push({t:`Gagner ta place : au moins ${S.mode==='irl'?10:6} matchs joués en club`,ok:()=>C.clApps>=(S.mode==='irl'?10:6)});
 if(P.grp==='att'||P.grp==='mid'){const tg=Math.max(8,Math.round((P.gr*3+P.pr)*(st?11:7)*(S.niveau/65)));o.push({t:`Marquer au moins ${tg} points en club (un but = 3)`,ok:()=>C.clG*3+C.clP>=tg});}
 if(S.mode==='bzh'&&(P.grp==='def'||P.grp==='gk'))o.push({t:'Faire partie de la meilleure défense de ton championnat… ou presque (top 3)',ok:()=>C.myRank&&C.myRank<=3});
 if(S.mode==='irl'&&S.selected){o.push({t:`Aller au moins en demi-finale provinciale avec ${county().n}`,ok:()=>C.prov>=1});}
 else if(S.mode==='irl')o.push({t:`Gagner le championnat de comté avec ${S.clubName}`,ok:()=>!!C.clubWin});
 if(S.mode==='irl'&&!S.selected&&S.age>=18)o.push({t:`Être appelé·e en équipe de ${county().n}`,ok:()=>!!C.inCounty});
 if(S.mode==='irl'&&S.selected){C.as0=S.aw.allstar||0;if(S.niveau>=76)o.push({t:'Être nommé·e All-Star',ok:()=>(S.aw.allstar||0)>C.as0});if(tier(county())>=3)o.push({t:`Gagner le titre du ${county().prov}`,ok:()=>C.prov>=3});o.push({t:`Jouer au moins 8 matchs avec ${county().n}`,ok:()=>C.apps>=8});}
 if(S.mode==='bzh'){const t=myT(),d=t.div;
  o.push({t:S.gender==='f'?'Finir dans le top 4 de D1':d===1?'Finir dans le groupe Coupe de D1 (top 4)':`Finir dans le top 3 de ${divName(d)}`,ok:()=>C.myRank&&C.myRank<=(S.gender==='f'||d===1?4:3)});
  o.push({t:'Atteindre les demi-finales de la Coupe de Bretagne',ok:()=>C.cupRound>=2});
  if(t.str>=62)o.push({t:'Ramener un trophée : championnat ou Coupe de Bretagne',ok:()=>!!(C.champ||C.cupRound>=3)});
  if(RIVALS&&RIVALS[t.club])o.push({t:'Gagner au moins un derby',ok:()=>C.dw>=1});
  if(d>1)o.push({t:'Jouer la montée',ok:()=>C.myRank&&C.myRank<=2});
  if(!S.bz.everA&&S.age>=20&&(S.bz.rank||999)<=45&&chance(0.5))o.push({t:'Être appelé·e en équipe de Bretagne',ok:()=>!!C.selected});}
 const pool=o.filter(x=>x.t!==S.lastObj);const r=pick(pool.length?pool:o);S.lastObj=r.t;return r;
}
