/* ================= v5 : tournois de la Bretagne ================= */
const BZ_MATES={m:['Erwan Le Gall','Yann Kervella','Malo Prigent','Tanguy Le Bras','Gwendal Abgrall','Brieg Jaouen','Loïc Quéré','Maël Le Meur'],f:['Nolwenn Le Gall','Rozenn Kervella','Enora Prigent','Katell Le Bras','Anaïg Abgrall','Maëlle Jaouen','Soizic Quéré','Gwenn Le Meur']};
const OPP_N={Galice:['Xoán Varela','Brais Otero','Iago Castro','Uxía Pena','Antía Rial'],'Galice B':['Xoán Varela','Brais Otero','Iago Castro'],'France':['Julie Le Cog','Hugo Martin','Léa Bernard','Théo Petit'],'Pays-Bas':['Daan Smit','Sem de Vries','Fenna Bakker'],'Allemagne':['Lukas Weber','Jonas Fischer','Lena Wagner'],'Australie':['Jack Murphy','Liam O\'Neill','Chloe Walsh'],'États-Unis':['Ryan Kelly','Megan Byrne','Tom Doyle']};
let T=null;
function oppPlayer(n){const p=OPP_N[n]||['J. Murphy','P. Jansen','L. Weber','K. Andersson','M. Rossi','S. Dubois'];if(n==='France'&&S.gender==='m')return pick(['Hugo Martin','Théo Petit','Lucas Moreau']);return pick(p);}
function campaign(name,pool,place,gwin){
 const opps=shuffle(pool);const g=[{n:'Bretagne',me:1,s:0,pts:0,diff:0}].concat(opps.slice(0,3).map(o=>({n:o[0],s:o[1],pts:0,diff:0})));
 const rest=opps.slice(3).sort((a,b)=>b[1]-a[1]);
 return {tourney:{name,place,gwin,g,rest,k:0,stage:'g',opp:null,year:S.year}};
}
const sStars=v=>'★'.repeat(clamp(Math.round((v-40)/10),1,5))+'☆'.repeat(5-clamp(Math.round((v-40)/10),1,5));
function selStarter(){const r=bzRank();return S.bz.lvl==='A'?r<=1:r<=3;}
function tourIntro(){
 const t=T;D=[];
 const tev=chance(0.6)?pick(TEV.filter(e=>!(S.seen[e.id]>=1&&e.once))):null;
 if(tev){S.seen[tev.id]=1;S.evChoices=tev.c.map(c=>({l:V(c.l),f:c.f,tag:c.tag}));S.evCat='sel';
  show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${esc(t.place)}</div><p>${tev.t()}</p>${S.evChoices.map((c,i)=>{const tm=tagMod(c.tag);return `<button class="opt" onclick="tourEv(${i})">${c.tag?`<span class="tg ${tagCls(c.tag)}">${c.tag}</span>`:''}<b>${c.l}</b></button>`;}).join('')}</div>`);return;}
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year}</div><div class="ttl">🏴 ${esc(t.place)}</div><p>${V(['Le drapeau gwenn ha du monte dans le car. La Bretagne entre dans la compétition, et tu es du voyage.','Valises, crampons, kouign-amann pour la route : la Bretagne part défendre ses couleurs.'])}</p><button class="btn" onclick="tourPre()">Vivre le tournoi</button></div>`);
}
function tourEv(i){D=[];const c=S.evChoices[i];const txt=c.f();const tm=tagMod(c.tag);if(tm>0)fx({moral:3});else if(tm<0)fx({moral:-3});
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(T.name)}</div><p><b>${c.l}</b></p><p>${txt}</p>${D.length?`<div class="delta">${D.join('')}</div>`:''}<button class="btn" onclick="tourPre()">Continuer</button></div>`);}
function curOpp(){const t=T;if(t.stage==='g')return t.g[t.k+1];return t.opp;}
function grpTable(){const rows=T.g.slice().sort((a,b)=>b.pts-a.pts||b.diff-a.diff);return `<table class="tb"><tr><th>#</th><th>Équipe</th><th>Diff</th><th>Pts</th></tr>${rows.map((r,i)=>`<tr class="${r.me?'me':''}"><td>${i+1}</td><td>${r.me?'🏴 ':''}${esc(r.n)}</td><td>${r.diff>0?'+':''}${r.diff}</td><td>${r.pts}</td></tr>`).join('')}</table>`;}
function tourPre(){
 const t=T,o=curOpp();const sp=selPow();const wc=Math.round(clamp(logi((sp-o.s)/9),0.03,0.97)*100);const st=selStarter();
 const stage=t.stage==='g'?`Phase de groupes · Journée ${t.k+1}`:t.stage==='s'?'Demi-finale':'Finale';
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${stage}</div><p class="mut" style="text-align:center">🏟️ ${esc(t.place)}</p>
 <div class="row" style="align-items:center;text-align:center;margin:8px 0"><div style="flex:1"><b>🏴 Bretagne</b><div class="stars">${sStars(sp)}</div></div><div class="mut">contre</div><div style="flex:1"><b>${esc(o.n)}</b><div class="stars">${sStars(o.s)}</div></div></div>
 <p style="text-align:center;font-size:18px">Tes chances de gagner : <b>${wc} %</b></p>${t.stage==='g'?grpTable():''}
 <p class="mut" style="text-align:center">${st?'⭐ Titulaire au coup d\'envoi.':'🪑 Sur le banc au coup d\'envoi, avec de bonnes chances d\'entrer.'}<br>Ton apport : +${Math.max(0.1,(S.niveau-65)*0.12).toFixed(1)} pt</p>
 <button class="btn" onclick="${t.stage==='f'?'tourFinal()':'tourPlay()'}">${t.stage==='f'?'Jouer la finale':'Jouer le match'}</button></div>`);
}
function matchTimeline(sa,sb,oname,mine){
 const ev=[];const mates=BZ_MATES[S.gender];let myG=mine.g,myP=mine.p;
 for(let i=0;i<sa[0];i++){const me=myG>0;if(me)myG--;ev.push({m:ri(2,69),h:me,t:me?`⚽ But de ${esc(S.name)} !`:`⚽ But de ${pick(mates)}`});}
 for(let i=0;i<Math.min(myP,sa[1]);i++)ev.push({m:ri(2,69),h:1,t:`⚪ Point de ${esc(S.name)}`});
 for(let i=0;i<sb[0];i++)ev.push({m:ri(2,69),t:`🥅 But encaissé, ${esc(oppPlayer(oname))}`});
 if(chance(0.5))ev.push({m:ri(5,68),t:pick(['🟨 Carton jaune','Poteau !','⬛ Carton noir : dix minutes à 14','Sauvetage sur la ligne !','Mark spectaculaire au milieu'])});
 return ev.sort((a,b)=>a.m-b.m).map(e=>`<li><span class="mut">${e.m}'</span> ${e.h?`<b style="color:var(--acc)">${e.t}</b>`:e.t}</li>`).join('');
}
function playSelMatch(o,bonus,adj){
 const st=selStarter();const plays=st||chance(0.7);
 const [sa,sb]=gameP(selPow()+(bonus||0),o.s);if(adj){sa[0]+=adj[0];sa[1]+=adj[1];}if(tot(sa)===tot(sb)&&T.stage!=='g'){if(chance(0.5))sa[1]++;else sb[1]++;}
 let mine={g:0,p:0};if(plays){S.bz.caps++;C.caps++;const P=POSd(),f=S.niveau/60*(st?1:0.5);mine={g:Math.min(sa[0],poisson(P.gr*f)),p:Math.min(sa[1],poisson(P.pr*f))};S.st.selG+=mine.g;S.st.selP+=mine.p;[10,25,40,50,75].forEach(m=>{if(S.bz.caps===m)C.hl.push(`🎖️ ${m}e sélection avec la Bretagne !`);});}
 const r=tot(sa)>tot(sb)?1:tot(sa)<tot(sb)?-1:0;
 C.selGames.push(`<div class="res"><span>${esc(T.name)} · Bretagne ${sc(sa)} – ${sc(sb)} ${esc(o.n)}</span><b>${r>0?'<span class="up">V</span>':r<0?'<span class="dn">D</span>':'N'}</b></div>`);
 return {sa,sb,r,mine,plays,st};
}
function tourPlay(){
 const t=T,o=curOpp();const m=playSelMatch(o,0);
 if(t.stage==='g'){const me=t.g[0];const d=tot(m.sa)-tot(m.sb);me.diff+=d;o.diff-=d;if(m.r>0)me.pts+=2;else if(m.r<0)o.pts+=2;else{me.pts++;o.pts++;}
  const [x,y]=t.g.slice(1).filter(z=>z!==o);if(x&&y){const [a,b]=gameP(x.s,y.s);const dd=tot(a)-tot(b);x.diff+=dd;y.diff-=dd;if(dd>0)x.pts+=2;else if(dd<0)y.pts+=2;else{x.pts++;y.pts++;}}}
 const stage=t.stage==='g'?`Phase de groupes · Journée ${t.k+1}`:'Demi-finale';
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${stage}</div><p style="text-align:center" class="mut">🏴 Bretagne · ${esc(o.n)}</p><div class="ttl" style="font-size:32px">${sc(m.sa)} – ${sc(m.sb)}</div>
 <ul class="hl" style="font-size:14px">${matchTimeline(m.sa,m.sb,o.n,m.mine)}</ul>${t.stage==='g'?grpTable():''}
 <p class="mut">${m.plays?(m.st?'Titulaire':'Entré·e en jeu')+` · ${fmt(m.mine.g,m.mine.p)}`:'Resté·e sur le banc tout le match.'}</p><button class="btn" onclick="tourNext(${m.r})">Continuer</button></div>`);
}
function tourNext(r){
 const t=T;
 if(t.stage==='g'){if(t.k<2){t.k++;return tourPre();}
  const rows=t.g.slice().sort((a,b)=>b.pts-a.pts||b.diff-a.diff);const pos=rows.findIndex(x=>x.me);
  if(pos>1){C.hl.push(`${t.name} : éliminé·e·s en poules (${pos+1}e)`);T=null;return runQ();}
  t.stage='s';t.opp={n:t.rest[ri(0,Math.min(2,t.rest.length-1))][0]};t.opp.s=(t.rest.find(x=>x[0]===t.opp.n)||[0,70])[1];return tourPre();}
 if(t.stage==='s'){if(r<=0){C.hl.push(`${t.name} : battu·e·s en demi-finale par ${t.opp.n}`);T=null;return runQ();}
  const left=t.rest.filter(x=>x[0]!==t.opp.n);const f=left[0]||t.g[1];t.stage='f';t.opp={n:f[0]||f.n,s:f[1]||f.s};return tourPre();}
}
function tourFinal(){
 const t=T,o=t.opp;if(t.name==='GAA World Games')S.flags.bigFinal=1;
 showMoment({title:`Finale · ${t.name} · Bretagne – ${o.n}`,place:t.place,final:true,bzh:true,onDone:(ok,dl)=>{
  const mo=MOMC.o||{};const m=playSelMatch(o,dl*8,ok?[mo.g||0,mo.pts||0]:null);T=null;
  if(m.r>0){t.gwin();return `Bretagne ${sc(m.sa)} – ${sc(m.sb)} ${o.n}. Le Bro gozh résonne dans le stade !`;}
  C.hl.push(`${t.name} : finale perdue contre ${o.n}`);return `Défaite ${sc(m.sa)} à ${sc(m.sb)} contre ${o.n}. Les larmes, puis la 3e mi-temps.`;}});
}
const TEV=[
 {id:'t_leak',once:1,t:()=>'La composition d\'équipe a fuité dans la presse avant le premier match. Le sélectionneur fulmine et cherche le coupable. Tu sais que c\'est ton voisin de chambre.',c:[
  {l:'Le dénoncer au sélectionneur',tag:'Patron',f:()=>{S.bz.sb+=4;fx({vest:-6});return 'Le sélectionneur te remercie. Ton voisin de chambre ne te parle plus de tout le tournoi.';}},
  {l:'Se taire',tag:'Collectif',f:()=>{fx({vest:5});return 'Le coupable n\'est jamais trouvé. Ton voisin te doit une fière chandelle, et il le sait.';}}]},
 {id:'t_snore',t:()=>'Ton voisin de chambre ronfle comme une corne de brume de l\'île de Sein. Match demain.',c:[
  {l:'Dormir dans la baignoire',tag:'Sacrifice',f:()=>{fx({forme:-5,vest:3});return 'Dos en vrac, mais l\'équipe rit de ton histoire au petit-déjeuner.';}},
  {l:'Lui coller un bouchon d\'oreille… dans le nez',tag:'Vice',f:()=>{fx({forme:3,vest:-3});return 'Il se réveille en sursaut. Silence total jusqu\'au matin.';}},
  {l:'Demander une autre chambre',tag:'Sobre',f:()=>{fx({forme:4});return 'Le staff te met avec le kiné. Il parle en dormant. De ligaments.';}}]},
 {id:'t_gal',t:()=>'Soirée commune avec la délégation galicienne : gaïta, pulpo et queimada.',c:[
  {l:'Y aller et sortir la bombarde',tag:'Panache',f:()=>{fx({cha:3,vest:4,forme:-6});return 'Duo bombarde-gaïta improvisé à minuit. Les Galiciens vous adorent… jusqu\'au match.';}},
  {l:'Passer une heure et rentrer',tag:'Sobre',f:()=>{fx({vest:2});return 'Juste assez pour la photo souvenir.';}},
  {l:'Rester à l\'hôtel, vidéo des adversaires',tag:'Patient',f:()=>{fx({men:2});C.lb=(C.lb||0)+2;return 'Tu repères que leur gardien relance toujours à gauche.';}}]},
 {id:'t_speech',t:()=>`${S.bz.selector||'Le sélectionneur'} réunit le groupe : « Qui veut prendre la parole avant le premier match ? »`,c:[
  {l:'Prendre la parole',tag:'Patron',f:()=>{fx({cha:3});S.bz.sb+=3;return 'Ton discours en breton et en français fait pleurer le kiné.';}},
  {l:'Laisser les anciens parler',tag:'Collectif',f:()=>{fx({vest:3});return 'Les anciens apprécient.';}}]},
 {id:'t_rain',t:()=>'Le terrain du tournoi est inondé. Les organisateurs proposent de jouer quand même… pardon, kaem.',c:[
  {l:'Parfait, c\'est la météo bretonne',tag:'Audacieux',f:()=>{C.lb=(C.lb||0)+3;fx({moral:3});return 'Pendant que les autres glissent, toi tu nages. Avantage Bretagne.';}},
  {l:'Changer de crampons, en vissés',tag:'Patient',f:()=>{fx({forme:2});return 'Les vissés tiennent. Bonne idée.';}}]}];
