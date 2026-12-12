/* ============ Bretagne : ligue ============ */
function initBz(club){
 S.bz.teams=(S.gender==='f'?BZH_F:BZH_M).map(a=>({n:a[0],club:a[1],city:a[2],div:a[3],str:a[4]+rf(-3,3)}));
 S.bz.homeClub=club;S.bz.team=entryTeam(club).n;
}
const clubTeams=c=>S.bz.teams.filter(t=>t.club===c).sort((a,b)=>b.str-a.str);
const myT=()=>S.bz.teams.find(t=>t.n===S.bz.team);
const req=t=>(t.str-20)*0.95;
function entryTeam(c){const ts=clubTeams(c);return ts.find(t=>S.niveau>=req(t))||ts[ts.length-1];}
const clubsList=()=>[...new Set((S&&S.gender||draft.gender)==='f'?BZH_F.map(a=>a[1]):BZH_M.map(a=>a[1]))];
function cityOf(c){const a=(S.gender==='f'?BZH_F:BZH_M).find(x=>x[1]===c);return a?a[2]:c;}
function relocateBz(c){S.mode='bzh';S.bz.team=entryTeam(c).n;S.clubName=c;S.clubYears=0;if(c==='Menez Are')S.flags.menez=1;if(S.gender==='m'||true){}}
const divName=d=>S.gender==='f'?'D1 féminine':'D'+d;
const starter=()=>S.status==='T';
function tPow(t,plays){if(t.n!==S.bz.team||!plays)return t.str;return t.str+(S.niveau-50)*(starter()?(S.gender==='f'?0.18:0.25):0.1)+(C.lb||0);}
function gaa(p){return [poisson(clamp(0.5+(p-50)/40,0.15,3)),poisson(clamp(7+(p-50)/5,2,18))];}
const sc=s=>`${s[0]}-${String(s[1]).padStart(2,'0')}`;
const tot=s=>s[0]*3+s[1];
function gameP(pa,pb){const d=pa-pb;return [gaa(55+d*0.6+rf(-10,10)),gaa(55-d*0.6+rf(-10,10))];}
function game(a,b,plays){const [sa,sb]=gameP(tPow(a,plays),tPow(b,plays));return {a,b,sa,sb};}
function rr(teams,double,plays,label){
 const tab=new Map(teams.map(t=>[t.n,{t,pts:0,w:0,d:0,l:0,f:0,a:0}]));
 for(let i=0;i<teams.length;i++)for(let j=i+1;j<teams.length;j++)for(let k=0;k<(double?2:1);k++){
  const h=k?teams[j]:teams[i],aw=k?teams[i]:teams[j];const g=game(h,aw,plays);
  const ra=tab.get(h.n),rb=tab.get(aw.n);const ta=tot(g.sa),tb=tot(g.sb);
  ra.f+=ta;ra.a+=tb;rb.f+=tb;rb.a+=ta;
  if(ta>tb){ra.pts+=4;ra.w++;rb.pts+=1;rb.l++;}else if(tb>ta){rb.pts+=4;rb.w++;ra.pts+=1;ra.l++;}else{ra.pts+=2;rb.pts+=2;ra.d++;rb.d++;}
  if(h.n===S.bz.team||aw.n===S.bz.team)logGame(g,label,plays);
 }
 return [...tab.values()].sort((x,y)=>y.pts-x.pts||(y.f-y.a)-(x.f-x.a)||R()-0.5);
}
function tableHTML(rows,title){return `<div class="mut" style="margin-top:8px">${title}</div><table class="tb"><tr><th>#</th><th>Équipe</th><th>J</th><th>V</th><th>D</th><th>Diff</th><th>Pts</th></tr>${rows.map((r,i)=>`<tr class="${r.t.n===S.bz.team?'me':''}"><td>${i+1}</td><td>${esc(r.t.n)}</td><td>${r.w+r.d+r.l}</td><td>${r.w}</td><td>${r.l}</td><td>${r.f-r.a>0?'+':''}${r.f-r.a}</td><td>${r.pts}</td></tr>`).join('')}</table>`;}
function bzPlays(){return !S.cur.away&&S.cur.injured!=='full';}
function stBzLeague(){
 const cur=S.cur,teams=S.bz.teams;
 teams.forEach(t=>t.str=clamp(t.str+rf(-3,3),28,93));
 const plays=bzPlays();
 if(cur.away)C.hl.push('✈️ Saison loin du club : tu suis les résultats sur le groupe WhatsApp.');
 else if(cur.injured==='full')C.hl.push('🩹 Saison blanche : rééducation, et beaucoup de crêpes à la buvette.');
 else if(cur.injured==='half')C.hl.push('🩹 Blessé·e une partie de la saison.');
 const me=myT();const myDiv=me.div;const tables=[];let champ=null;
 if(S.gender==='f'){
  const all=teams.filter(t=>t.div===1);const rows=rr(all,false,plays,'Champ.');tables.push(tableHTML(rows,'D1 féminine · phase régulière'));
  C.myRank=rows.findIndex(r=>r.t===me)+1;
  const f4=rows.slice(0,4).map(r=>r.t);C.f4=f4;C.tables=tables;
  return;
 }
 const promo=[],releg=[];
 for(const dv of [1,2,3]){
  const dt=teams.filter(t=>t.div===dv).sort((a,b)=>b.str-a.str);if(!dt.length)continue;
  if(dv===1&&dt.length>=8){
   const g1=[dt[0],dt[3],dt[4],dt[7]],g2=[dt[1],dt[2],dt[5],dt[6]];
   const r1=rr(g1,false,plays,'Poule'),r2=rr(g2,false,plays,'Poule');
   const cupT=[r1[0].t,r1[1].t,r2[0].t,r2[1].t],shT=[r1[2].t,r1[3].t,r2[2].t,r2[3].t];
   const rc=rr(cupT,true,plays,'Groupe titre'),rs=rr(shT,true,plays,'Bouclier');
   champ=rc[0].t;releg.push(rs[3].t);
   if(dv===myDiv){tables.push(tableHTML(rc,'D1 · groupe Coupe (titre)'),tableHTML(rs,'D1 · groupe Bouclier'));
    if(cupT.includes(me)){C.myRank=rc.findIndex(r=>r.t===me)+1;C.hl.push(champ===me?`🏆 Champion de Bretagne avec ${esc(me.n)} !`:`D1 : ${C.myRank}e du groupe Coupe · titre pour ${esc(champ.n)}`);}
    else{const p=rs.findIndex(r=>r.t===me);C.myRank=5+p;if(p===0){S.tr.shield++;S.rep+=2;C.hl.push(`🛡️ Vainqueur du Bouclier avec ${esc(me.n)}`);}else C.hl.push(`D1 : ${p+1}e du groupe Bouclier`);}
   }
  } else {
   const rows=rr(dt,dv===3,plays,divName(dv));
   if(dv>1)promo.push(rows[0].t);
   if(dv===2&&teams.some(t=>t.div===3))releg.push(rows[rows.length-1].t);
   if(dv===myDiv){tables.push(tableHTML(rows,divName(dv)));const p=rows.findIndex(r=>r.t===me);C.myRank=p+1;C.hl.push(p===0?`🏆 Champion de ${divName(dv)} avec ${esc(me.n)} !`:`${divName(dv)} : ${p+1}e place avec ${esc(me.n)}`);if(p===0){S.tr['div'+dv]++;S.rep+=3;}}
  }
 }
 promo.forEach(t=>{t.div--;if(t===me){C.promoted=1;C.hl.push(`⬆️ Montée en ${divName(t.div)} ! ${V(PROMO10)}`);}});
 releg.forEach(t=>{t.div++;if(t===me)C.hl.push(`⬇️ Descente en ${divName(t.div)}. ${V(RELEG10)}`);});
 if(champ===me){S.tr.bzhChamp++;S.rep+=5;C.champ=1;}
 C.tables=tables;
}
function stBzF4(){ // phase finale féminine
 if(S.gender!=='f'||!C.f4)return;const plays=bzPlays();const me=myT();const f4=C.f4;
 const ko=(a,b,lbl)=>{let g=game(a,b,plays);if(tot(g.sa)===tot(g.sb))g.sa[1]++;if(a===me||b===me)logGame(g,lbl,plays);return tot(g.sa)>tot(g.sb)?a:b;};
 if(!f4.includes(me)){const w=ko(ko(f4[0],f4[3],''),ko(f4[1],f4[2],''),'');C.hl.push(`Championnat : ${C.myRank}e de la phase régulière · titre pour ${esc(w.n)}`);return;}
 const opp=f4.indexOf(me);const pair=[[0,3],[1,2]];const myPair=pair.find(p=>p.includes(opp));const other=pair.find(p=>p!==myPair);
 const sf=ko(f4[myPair[0]],f4[myPair[1]],'Demie');const w2=ko(f4[other[0]],f4[other[1]],'');
 if(sf!==me){C.hl.push(`Championnat : éliminée en demi-finale · ${C.myRank}e de la phase régulière`);return;}
 return {moment:{title:'Finale du championnat de Bretagne',place:'Naoned / Nantes',final:true,opp:w2.n,onDone:(ok,dl)=>{
  let [sa,sb]=gameP(tPow(me,plays)+dl*15,w2.str);if(tot(sa)===tot(sb))sa[1]+=ok?1:-1;
  C.games.push(`<div class="res"><span>Finale · ${esc(me.n)} ${sc(sa)} – ${sc(sb)} ${esc(w2.n)}</span><b>${tot(sa)>tot(sb)?'<span class="up">V</span>':'<span class="dn">D</span>'}</b></div>`);addClub(1,plays);
  if(tot(sa)>tot(sb)){S.tr.bzhChamp++;S.rep+=5;C.champ=1;C.hl.push(`🏆 Championne de Bretagne avec ${esc(me.n)} !`);return `Victoire ${sc(sa)} à ${sc(sb)} ! Championnes de Bretagne !`;}
  C.hl.push(`Finale du championnat perdue contre ${esc(w2.n)}`);return `Défaite ${sc(sa)} à ${sc(sb)}. Si près…`;}}};
}
function stBzEuroClub(){
 if(!C.champ)return;const plays=bzPlays();let r=0;const rn=['quarts','demies','finale'];
 for(;r<2;r++){addClub(1,plays);if(!chance(logi((tPow(myT(),plays)-rf(60,88))/9))){C.hl.push(`Championnat d'Europe des clubs (GAA Europe) : battu·e en ${rn[r]}`);return;}}
 return {moment:{title:'Finale du championnat d\'Europe des clubs',place:pick(['Maastricht','Luxembourg','Copenhague','Leuven']),final:true,onDone:(ok,dl)=>{addClub(1,plays);
  if(chance(clamp(logi((tPow(myT(),plays)-82)/9)+dl,0.05,0.95))){S.tr.euroClub++;S.rep+=8;C.hl.push('🏆 Champion·ne d\'Europe des clubs (GAA Europe) !');return 'Les Bretons sur le toit de l\'Europe des clubs !';}
  C.hl.push('Championnat d\'Europe des clubs : finale perdue');return 'Finale perdue. Mais quel parcours.';}}};
}
function stBzCup(){
 const plays=bzPlays();const me=myT();const pool=S.bz.teams.filter(t=>t!==me);const rn=['huitièmes','quarts','demies','finale'];let r=0;
 for(;r<3;r++){const o=r>=1?pick(pool.filter(t=>t.div===1)):pick(pool);let g=game(me,o,plays);if(tot(g.sa)===tot(g.sb))g.sa[1]+=chance(0.5)?1:-1;logGame(g,'Coupe BZH',plays);if(tot(g.sa)<tot(g.sb)){C.cupRound=r;C.hl.push(`Coupe de Bretagne : sortie en ${rn[r]}`);return;}}
 C.cupRound=3;const o=pool.filter(t=>t.div===1).sort((a,b)=>b.str-a.str)[ri(0,3)];
 if(C.moments>=3||!plays){let g=game(me,o,plays);if(tot(g.sa)===tot(g.sb))g.sa[1]++;logGame(g,'Finale Coupe',plays);if(tot(g.sa)>tot(g.sb)){S.tr.bzhCup++;S.rep+=3;C.hl.push('🏆 Coupe de Bretagne !');}else C.hl.push('Coupe de Bretagne : finale perdue');return;}
 return {moment:{title:'Finale de la Coupe de Bretagne',place:pick(['Liffré','Vannes','Brest','Rennes','Lorient']),final:true,opp:o.n,onDone:(ok,dl)=>{
  let [sa,sb]=gameP(tPow(me,plays)+dl*15,o.str);if(tot(sa)===tot(sb))sa[1]+=ok?1:-1;
  C.games.push(`<div class="res"><span>Finale Coupe · ${esc(me.n)} ${sc(sa)} – ${sc(sb)} ${esc(o.n)}</span><b>${tot(sa)>tot(sb)?'<span class="up">V</span>':'<span class="dn">D</span>'}</b></div>`);addClub(1,plays);
  if(tot(sa)>tot(sb)){S.tr.bzhCup++;S.rep+=3;C.hl.push('🏆 Coupe de Bretagne !');return `Victoire ${sc(sa)} à ${sc(sb)} contre ${esc(o.n)} ! La Coupe est à vous !`;}
  C.hl.push(`Coupe de Bretagne : finale perdue contre ${esc(o.n)}`);return `Défaite ${sc(sa)} à ${sc(sb)} contre ${esc(o.n)}.`;}}};
}
/* --- équipe de Bretagne --- */
function bzScore(){let d=0;if(S.mode==='bzh'&&S.bz.teams){const t=myT();d=S.gender==='f'?0:t.div===1?2:t.div===2?-3:-8;}
 const note=S.lastNote==null?0:(S.lastNote-6.6)*5;return S.niveau+d+(S.status==='T'?2:-4)+clamp(note,-6,6)+((S.bz.sb||50)-50)/6+(S.bz.caps>=10?2:0);}
function bzRank(){const sc=bzScore();return clamp(Math.round(Math.exp((94-sc)/5)*1.2),1,200);}
function bzLevel(){if(S.age<20||S.cur.away||S.cur.injured==='full'||S.bz.retired)return null;const r=bzRank();S.bz.rank=r;S.bz.det=r<=18;if(r<=(S.gender==='f'?2:1))return 'A';if(r<=6)return 'B';return null;}
function selPow(){return (S.bz.lvl==='A'?66:54)+Math.max(0,S.niveau-72)*0.35+(S.bz.captain?2:0)+(C.lb||0)*0.5;}
function selGame(o,label){const [sa,sb]=gameP(selPow(),o[1]);addSel(1);const r=tot(sa)>tot(sb)?1:tot(sa)<tot(sb)?-1:0;C.selGames.push(`<div class="res"><span>${label} · Bretagne ${sc(sa)} – ${sc(sb)} ${o[0]}</span><b>${r>0?'<span class="up">V</span>':r<0?'<span class="dn">D</span>':'N'}</b></div>`);return r;}
function addSel(n){const P=POSd(),f=S.niveau/60;for(let i=0;i<n;i++){S.bz.caps++;C.caps++;const p=poisson(P.pr*f),g=poisson(P.gr*f);S.st.selP+=p;S.st.selG+=g;
 [10,25,40,50,75].forEach(m=>{if(S.bz.caps===m)C.hl.push(`🎖️ ${m}e sélection avec la Bretagne !`);});}}
function stBzSel(){
 const lvl=S.bz.lvl;if(lvl&&S.cur.susp){C.hl.push('🟥 Suspendu·e : pas de sélection de Bretagne cette saison.');return;}if(!lvl||S.cur.away||S.cur.injured==='full'){return;}
 C.selected=1;C.hl.push(lvl==='A'?`🧥 Équipe de Bretagne${S.bz.captain?' (capitaine)':''}`:'🧥 Bretagne B');
 if(S.year%2===1){addSel(ri(2,3));C.hl.push('🧥 Pas de championnat d\'Europe cette année : matchs amicaux et tournoi de Pâques avec la Bretagne.');return;}
 if(lvl==='A')return campaign(S.gender==='f'?'Euro féminin':'Championnat d\'Europe',EURO_A,pick(['Vannes','Dublin','Maastricht','Saint-Jacques-de-Compostelle','Luxembourg']),()=>{S.tr.euroSel++;S.rep+=10;C.hl.push('🏆 CHAMPION·NE·S D\'EUROPE avec la Bretagne !');});
 return campaign('Euro · Division 2',EURO_B,pick(['Vannes','Leuven','Copenhague']),()=>{S.tr.euroB++;S.rep+=5;C.hl.push('🏆 Titre européen de Division 2 avec la Bretagne B !');});
}
function stBzWG(){
 if(S.bz.lvl!=='A'||S.year%3!==2||S.cur.away||S.cur.injured==='full'||S.cur.susp)return;S.flags.wgPlayed=1;
 return campaign('GAA World Games',WG,pick(['Croke Park, Dublin','Derry','Galway','Cork']),()=>{S.tr.world++;S.rep+=14;C.hl.push('🌍 VAINQUEURS DES GAA WORLD GAMES avec la Bretagne !');});
}
function postSeasonBz(){
 if(S.mode!=='bzh')return;
 const me=myT(),ts=clubTeams(me.club);
 const up=ts.find(t=>t.str>me.str+1&&S.niveau>=req(t));
 if(up){S.bz.team=up.n;C.hl.push(`⬆️ Tu passes en ${esc(up.n)} la saison prochaine.`);return;}
 const down=ts.filter(t=>t.str<me.str).find(t=>S.niveau<req(me)-10);
 if(down&&S.age>=30){S.bz.team=down.n;C.hl.push(`↘️ Le coach te propose ${esc(down.n)} pour finir en douceur.`);}
}
function stFra(){
 const cur=S.cur;if(cur.away){C.hl.push('✈️ Saison loin du club.');return;}
 const plays=cur.injured!=='full';if(!plays){C.hl.push('🩹 Saison blanche.');return;}
 addClub(ri(8,11),true);const p=50+(S.niveau-45)*0.5+rf(-10,10)+(C.lb||0);
 if(chance(logi((p-62)/8))){S.tr.fraChamp++;S.rep+=4;C.hl.push('🏆 Champion·ne de France avec ton club parisien');}else C.hl.push(`Championnat de France : ${ri(2,6)}e place`);
}
