/* ================= v7 : situations de match (tournois et coupes) ================= */
const MATCHC=[
 {k:'mi_temps',min:'Mi-temps',g:'any',t:"Mi-temps. Le vestiaire est silencieux, le coach cherche ses mots.",o:[
  {l:"Prendre la parole",tag:'Patron',a:['cha'],b:.5},{l:"Remonter le moral du plus jeune",tag:'Collectif',a:['cha','men'],b:.55},{l:"Se taire et se concentrer",tag:'Sobre',a:['men'],b:.55}]},
 {k:'pluie',g:'any',t:"Une averse de grêle s'abat sur le terrain à la 20e. Le ballon pèse une tonne.",o:[
  {l:"Jouer au sol, passes courtes",tag:'Patient',a:['tec'],b:.55},{l:"Jouer long, laisser glisser",tag:'Risqué',a:['phy'],b:.45},{l:"Profiter que l'autre équipe râle",tag:'Malin',a:['men'],b:.5}]},
 {k:'kickout',g:['mid','def'],t:"Kick-out adverse, longue chandelle au milieu. Quatre bras se lèvent.",o:[
  {l:"Sauter plus haut que tout le monde",tag:'Audacieux',a:['phy'],b:.45},{l:"Attendre la deuxième balle",tag:'Patient',a:['men'],b:.55},{l:"Gêner discrètement le sauteur",tag:'Vice',a:['phy','men'],b:.5}]},
 {k:'solo',g:['att','mid'],t:"Ballon dans tes mains, couloir ouvert devant toi. Trente mètres jusqu'aux perches.",o:[
  {l:"Solo, rebond, solo, frappe",tag:'Panache',a:['tec'],b:.4},{l:"Hand pass au soutien",tag:'Collectif',a:['men'],b:.6},{l:"Feinte de frappe, crochet",tag:'Ruse',a:['tec','men'],b:.45}]},
 {k:'deux_pts',g:['att','mid'],t:"Ballon à 42 mètres, plein axe, derrière l'arc. Le banc crie « TIRE ! ».",o:[
  {l:"Tenter les deux points",tag:'Audacieux',a:['tec'],b:.38},{l:"Rentrer d'un mètre pour le point sûr",tag:'Sobre',a:['tec'],b:.62},{l:"Chercher l'ailier seul",tag:'Collectif',a:['men'],b:.5}]},
 {k:'goal_chance',g:['att'],t:"Face au gardien, angle fermé, un défenseur sur le dos.",o:[
  {l:"Frapper fort au premier poteau",tag:'Risqué',a:['phy','tec'],b:.38},{l:"Lober le gardien",tag:'Panache',a:['tec'],b:.33},{l:"Assurer le point par-dessus",tag:'Sobre',a:['tec'],b:.66}]},
 {k:'contre',g:['def','mid'],t:"Contre-attaque adverse, deux contre un. Tu es seul·e.",o:[
  {l:"Temporiser jusqu'au repli",tag:'Patient',a:['men'],b:.52},{l:"Plonger sur le porteur",tag:'Risqué',a:['phy'],b:.4},{l:"Faute tactique, carton noir assumé",tag:'Vice',a:['men'],b:.7}]},
 {k:'marquage',g:['def'],t:"Leur meilleur attaquant demande le ballon à chaque action. Le coach te le confie.",o:[
  {l:"Marquage à la culotte",tag:'Sacrifice',a:['phy'],b:.48},{l:"Couper les lignes de passe",tag:'Malin',a:['men'],b:.5},{l:"Le chambrer pour le sortir du match",tag:'Bluff',a:['cha'],b:.42}]},
 {k:'gk_penalty',g:['gk'],t:"Penalty contre vous. Le tireur pose le ballon, te fixe, sourit.",o:[
  {l:"Plonger tôt côté fort",tag:'Risqué',a:['phy'],b:.33},{l:"Rester debout jusqu'au bout",tag:'Sang-froid',a:['men'],b:.38},{l:"Faire des grands bras sur la ligne",tag:'Bluff',a:['cha'],b:.35}]},
 {k:'gk_relance',g:['gk'],t:"Kick-out pour vous. Leur pressing est très haut.",o:[
  {l:"Kick-out court sur le défenseur",tag:'Patient',a:['tec'],b:.55},{l:"Longue chandelle au milieu",tag:'Audacieux',a:['phy'],b:.45},{l:"Kick-out rapide avant qu'ils se placent",tag:'Malin',a:['men'],b:.48}]},
 {k:'arbitre',g:'any',t:"L'arbitre siffle tout contre vous depuis le début. Le banc bouillonne.",o:[
  {l:"Aller lui parler calmement",tag:'Patron',a:['cha'],b:.45},{l:"Faire comme si de rien n'était",tag:'Sobre',a:['men'],b:.55},{l:"Jouer la provocation pour qu'{il} compense",tag:'Malin',a:['men','cha'],b:.4}]},
 {k:'fin',min:"69'",g:'any',t:"Dernières minutes. Un point d'écart. Le stade est debout.",o:[
  {l:"Garder le ballon, faire tourner",tag:'Patient',a:['tec'],b:.55},{l:"Tout jeter vers l'avant",tag:'Risqué',a:['phy'],b:.42},{l:"Organiser l'équipe à la voix",tag:'Patron',a:['cha'],b:.5}]},
 {k:'blessure',min:"15'",g:'any',t:"Coup reçu à la cuisse à la 15e. Ça tire, mais tu peux courir.",o:[
  {l:"Serrer les dents et rester",tag:'Sacrifice',a:['phy'],b:.45},{l:"Demander le changement",tag:'Sobre',a:['men'],b:.7},{l:"Jouer en marchant et attendre ta chance",tag:'Malin',a:['men'],b:.45}]},
 {k:'mark',g:['att','mid'],t:"Mark capté aux 20 mètres. Le temps s'arrête.",o:[
  {l:"Point tranquille",tag:'Sobre',a:['tec'],b:.75},{l:"Jouer vite et chercher le goal",tag:'Risqué',a:['phy','tec'],b:.33},{l:"Servir le coéquipier lancé",tag:'Collectif',a:['men'],b:.55}]},
 {k:'debut',min:"1'",g:'any',t:"Coup d'envoi. Premier ballon pour toi après dix secondes.",o:[
  {l:"Le jouer simple pour entrer dans le match",tag:'Sobre',a:['tec'],b:.65},{l:"Provoquer tout de suite",tag:'Panache',a:['tec','phy'],b:.42},{l:"Un gros contact pour marquer le territoire",tag:'Vice',a:['phy'],b:.48}]}
];

const STARS_BZ=['Erwan Kerhervé','Gwenaël Le Du','Yannick Tanguy','Loïc Le Moal','Ronan Caradec','Tugdual Riou','Kévin Le Floc\'h','Mikael Guillou','Nolwenn Caradec','Soazig Le Du','Morgane Riou','Anna Le Moal'];
MATCHC.push(
 {k:'star',g:'any',t:c=>`${c.star}, leur meilleur élément, fait la loi depuis le coup d'envoi. Tout passe par ses mains.`,o:[
  {l:"Le provoquer pour le sortir du match",tag:'Bluff',a:['cha'],b:.42},{l:"Doubler le marquage avec un coéquipier",tag:'Collectif',a:['men'],b:.52},{l:"L'ignorer et jouer ton propre jeu",tag:'Sobre',a:['tec'],b:.5}]},
 {k:'mene',g:'any',t:c=>`Vous êtes menés de quatre points par ${c.opp} à l'heure de jeu. Le public commence à siffler.`,o:[
  {l:"Accélérer, jouer plus vite",tag:'Risqué',a:['phy'],b:.42},{l:"Réduire l'écart point par point",tag:'Patient',a:['tec'],b:.52},{l:"Hausser le ton sur le terrain",tag:'Patron',a:['cha'],b:.45}]},
 {k:'avance',g:'any',t:c=>`Vous menez de cinq points. ${c.opp} pousse de plus en plus fort.`,o:[
  {l:"Garder le ballon et user le chrono",tag:'Patient',a:['tec'],b:.55},{l:"Chercher le goal qui tue",tag:'Audacieux',a:['tec','phy'],b:.4},{l:"Resserrer et défendre en bloc",tag:'Collectif',a:['men'],b:.5}]},
 {k:'vent',g:'any',t:"Gros vent de face en première mi-temps. Les ballons longs reviennent en boomerang.",o:[
  {l:"Jouer à la main, tout au sol",tag:'Patient',a:['tec'],b:.55},{l:"Tirer quand même, le vent tournera",tag:'Risqué',a:['tec'],b:.38},{l:"Défendre et attendre la mi-temps",tag:'Sobre',a:['men'],b:.52}]},
 {k:'jeune',g:'any',t:"Le petit jeune de l'équipe vient de rater trois ballons faciles. {Il} ne regarde plus personne.",o:[
  {l:"Lui donner le prochain ballon",tag:'Collectif',a:['cha'],b:.5},{l:"Lui crier dessus pour le réveiller",tag:'Patron',a:['cha'],b:.4},{l:"Compenser en courant pour deux",tag:'Sacrifice',a:['phy'],b:.48}]},
 {k:'public',g:'any',t:c=>`Les supporters de ${c.opp} t'ont pris pour cible. Chaque ballon que tu touches est sifflé.`,o:[
  {l:"Leur répondre par un point",tag:'Panache',a:['tec'],b:.45},{l:"Faire mine de ne rien entendre",tag:'Sobre',a:['men'],b:.55},{l:"Leur faire un petit geste",tag:'Vice',a:['cha'],b:.4}]},
 {k:'fatigue',g:'any',t:"70e minute. Tes jambes brûlent, le coach regarde son banc.",o:[
  {l:"Faire signe que tout va bien",tag:'Sacrifice',a:['phy'],b:.45},{l:"Demander à sortir pour l'équipe",tag:'Collectif',a:['men'],b:.65},{l:"Te placer pour économiser tes courses",tag:'Malin',a:['men'],b:.5}]},
 {k:'gk_tir',g:['gk'],t:c=>`${c.star} arme une frappe à bout portant.`,o:[
  {l:"Sortir à sa rencontre",tag:'Audacieux',a:['phy'],b:.42},{l:"Rester sur ta ligne",tag:'Patient',a:['men'],b:.45},{l:"Plonger sur ses pieds",tag:'Sacrifice',a:['phy'],b:.4}]},
 {k:'gk_cri',g:['gk'],t:"Ta défense se fait prendre dans le dos à chaque ballon long.",o:[
  {l:"Monter jouer libéro",tag:'Risqué',a:['phy','tec'],b:.4},{l:"Réorganiser la ligne à la voix",tag:'Patron',a:['cha'],b:.52},{l:"Relancer vite pour soulager",tag:'Malin',a:['men'],b:.48}]},
 {k:'def_duel',g:['def'],t:c=>`${c.star} te prend de vitesse sur l'aile, ballon en main.`,o:[
  {l:"L'accompagner vers la ligne",tag:'Patient',a:['men'],b:.52},{l:"Tenter l'arrachage",tag:'Risqué',a:['phy'],b:.4},{l:"Faute intelligente",tag:'Vice',a:['men'],b:.6}]},
 {k:'att_frappe',g:['att'],t:c=>`Le gardien de ${c.opp} avance d'un mètre à chaque frappe. Tu as remarqué.`,o:[
  {l:"Le lober à la prochaine occasion",tag:'Panache',a:['tec'],b:.38},{l:"Frapper sous la barre",tag:'Risqué',a:['tec'],b:.4},{l:"Prévenir tes coéquipiers",tag:'Collectif',a:['men'],b:.55}]},
 {k:'mid_tempo',g:['mid'],t:"Le match s'endort. Personne ne prend d'initiative au milieu.",o:[
  {l:"Prendre le jeu à ton compte",tag:'Patron',a:['tec','cha'],b:.45},{l:"Accélérer avec une course en profondeur",tag:'Audacieux',a:['phy'],b:.42},{l:"Laisser l'adversaire s'énerver",tag:'Patient',a:['men'],b:.52}]}
);
const OKT=["Ça passe ! Le banc se lève.","Exactement ce qu'il fallait. Le match bascule un peu de votre côté.","Bien vu. Le coach serre le poing.","Réussi. Tes coéquipiers te tapent dans le dos."];
const KOT=["Raté. L'adversaire en profite.","Ça ne marche pas cette fois. Le coach soupire.","Mauvais choix au mauvais moment.","Ça tourne mal. Tu t'en voudras ce soir."];
let MC=null;
function matchChoice(kick,next){
 const g=POSd().grp;S.mrec=S.mrec||[];let pool=MATCHC.filter(x=>(x.g==='any'||x.g.includes(g))&&!S.mrec.includes(x.k));if(!pool.length){S.mrec=[];pool=MATCHC.filter(x=>x.g==='any'||x.g.includes(g));}
 const s=pick(pool);S.mrec=[s.k,...S.mrec].slice(0,16);const opts=shuffle(s.o);MC={s,opts,next,kick};const cx={opp:(T&&T.opp&&T.opp.n)||(T&&T.opps&&T.opps[T.r].n)||(T&&T.g&&T.g[T.k+1]&&T.g[T.k+1].n)||'l\'adversaire',star:T&&T.g?oppPlayer((T.opp&&T.opp.n)||(T.g[T.k+1]||{}).n):pick(STARS_BZ)};const txt=typeof s.t==='function'?s.t(cx):s.t;
 show(header()+`<div class="card ev bzh"><div class="kick">${kick}</div><div class="ttl" style="font-size:18px">⏱️ ${s.min||ri(8,62)+"'"}</div><p>${txt}</p>${opts.map((o,i)=>{const tm=tagMod(o.tag);return `<button class="opt" onclick="matchPick(${i})"><span class="tg ${tagCls(o.tag)}">${o.tag}</span><b>${o.l}</b></button>`;}).join('')}</div>`);
}
function matchPick(i){
 const {opts,next,kick}=MC,o=opts[i];const am=o.a.reduce((s,a)=>s+S[a],0)/o.a.length;const tm=tagMod(o.tag);
 const ok=chance(clamp(o.b+(am-60)/110+tm*TMK_MOM+MOM_SHIFT+momBonus()+(S.moral-55)/300,0.06,0.94));S.traj=(S.traj||0)+(ok?0.35:-0.25);D=[];fx(ok?{moral:2}:{moral:-2});
 const tl=tm>0?(ok?TEMPS[S.temp].e+" Ton tempérament t'a porté.":"Fidèle à ta nature… pas cette fois."):tm<0?(ok?'Réussi malgré ton tempérament.':'Pas vraiment ton genre, et ça s\'est senti.'):'';
 const att=ok&&am>=64?`💡 Ton ${LBL[o.a[0]].toLowerCase()} a pesé.`:!ok&&am<55?`💡 Ton ${LBL[o.a[0]].toLowerCase()} t'a manqué.`:'';
 MC.bonus=ok?5:-4;
 show(header()+`<div class="card ev bzh"><div class="kick">${kick}</div><p><b>${o.l}</b></p><p>${pick(ok?OKT:KOT)}</p>${tl?`<p class="mut">${tl}</p>`:''}${att?`<p class="mut">${att}</p>`:''}${D.length?`<div class="delta">${D.join('')}</div>`:''}<button class="btn" onclick="MC.next(MC.bonus)">Voir le résultat</button></div>`);
}
/* tournois de la Bretagne : un choix par match */
function tourPre(){
 const t=T,o=curOpp();const sp=selPow();const wc=Math.round(clamp(logi((sp-o.s)/9),0.03,0.97)*100);const st=selStarter();
 const stage=t.stage==='g'?`Phase de groupes · Journée ${t.k+1}`:t.stage==='s'?'Demi-finale':'Finale';t.kick=`🧥 ${esc(t.name)} · ${stage}`;
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${stage}</div><p class="mut" style="text-align:center">🏟️ ${esc(t.place)}</p>
 <div class="row" style="align-items:center;text-align:center;margin:8px 0"><div style="flex:1"><b>🏴 Bretagne</b><div class="stars">${sStars(sp)}</div></div><div class="mut">contre</div><div style="flex:1"><b>${esc(o.n)}</b><div class="stars">${sStars(o.s)}</div></div></div>
 <p style="text-align:center;font-size:18px">Tes chances de gagner : <b>${wc} %</b></p>${t.stage==='g'?grpTable():''}
 <p class="mut" style="text-align:center">${st?"⭐ Titulaire au coup d'envoi.":"🪑 Sur le banc au coup d'envoi, avec de bonnes chances d'entrer."}<br>Ton apport : +${Math.max(0.1,(S.niveau-65)*0.12).toFixed(1)} pt</p>
 <button class="btn" onclick="${t.stage==='f'?'tourFinal()':(t.stage==='s'||t.k===2)?'matchChoice(T.kick,b=>tourPlay(b))':'tourPlay(0)'}">${t.stage==='f'?'Jouer la finale':'Jouer le match'}</button></div>`);
}
function tourPlay(b){
 const t=T,o=curOpp();const m=playSelMatch(o,b||0);
 if(t.stage==='g'){const me=t.g[0];const d=tot(m.sa)-tot(m.sb);me.diff+=d;o.diff-=d;if(m.r>0)me.pts+=2;else if(m.r<0)o.pts+=2;else{me.pts++;o.pts++;}
  const [x,y]=t.g.slice(1).filter(z=>z!==o);if(x&&y){const [a,bb]=gameP(x.s,y.s);const dd=tot(a)-tot(bb);x.diff+=dd;y.diff-=dd;if(dd>0)x.pts+=2;else if(dd<0)y.pts+=2;else{x.pts++;y.pts++;}}}
 const stage=t.stage==='g'?`Phase de groupes · Journée ${t.k+1}`:'Demi-finale';
 show(header()+`<div class="card ev bzh"><div class="kick">🧥 ${esc(t.name)} ${t.year} · ${stage}</div><p style="text-align:center" class="mut">🏴 Bretagne · ${esc(o.n)}</p><div class="ttl" style="font-size:32px">${sc(m.sa)} – ${sc(m.sb)}</div>
 <ul class="hl" style="font-size:14px">${matchTimeline(m.sa,m.sb,o.n,m.mine)}</ul>${t.stage==='g'?grpTable():''}
 <p class="mut">${m.plays?(m.st?'Titulaire':'Entré·e en jeu')+` · ${fmt(m.mine.g,m.mine.p)}`:'Resté·e sur le banc tout le match.'}</p><button class="btn" onclick="tourNext(${m.r})">Continuer</button></div>`);
}
/* Coupe de Bretagne : les matchs à élimination directe se vivent */
function stBzCup(){
 const plays=bzPlays();const me=myT();const pool=S.bz.teams.filter(t=>t!==me);
 let g=game(me,pick(pool),plays);if(tot(g.sa)===tot(g.sb))g.sa[1]+=chance(0.5)?1:-1;logGame(g,'Coupe BZH',plays);
 if(tot(g.sa)<tot(g.sb)){C.cupRound=0;C.hl.push('Coupe de Bretagne : sortie en huitièmes');return;}
 const d1=pool.filter(t=>t.div===1).sort((a,b)=>a.str-b.str);const opps=[pick(pool),pick(d1.slice(0,Math.max(1,d1.length-2))),d1[d1.length-1-ri(0,2)]];
 if(!plays||S.cur.away||S.cur.injured){for(let r=0;r<3;r++){let x=game(me,opps[r],plays);if(tot(x.sa)===tot(x.sb))x.sa[1]+=chance(0.5)?1:-1;logGame(x,'Coupe BZH',plays);if(tot(x.sa)<tot(x.sb)){C.cupRound=r+1;C.hl.push('Coupe de Bretagne : éliminé·e·s');return;}}S.tr.bzhCup++;S.rep+=2;C.hl.push('🏆 Coupe de Bretagne !');return;}
 {let x=game(me,opps[0],plays);if(tot(x.sa)===tot(x.sb))x.sa[1]+=chance(0.5)?1:-1;logGame(x,'Coupe BZH',plays);if(tot(x.sa)<tot(x.sb)){C.cupRound=1;C.hl.push('Coupe de Bretagne : sortie en quarts');return;}}
 return {cup:{me,opps,r:1,plays,place:pick(['Liffré','Vannes','Brest','Rennes','Lorient','Pontivy','Carhaix'])}};
}
const CUPR=['Quart de finale','Demi-finale','Finale'];
function cupPre(){
 const c=T,o=c.opps[c.r];const p=tPow(c.me,c.plays);const wc=Math.round(clamp(logi((p-o.str)/9),0.03,0.97)*100);const kick=c.kick=`🏆 Coupe de Bretagne ${S.year} · ${CUPR[c.r]}`;
 show(header()+`<div class="card ev"><div class="kick">${kick}</div>${c.r===2?`<p class="mut" style="text-align:center">🏟️ ${esc(c.place)}</p>`:''}
 <div class="row" style="align-items:center;text-align:center;margin:8px 0"><div style="flex:1"><b>${esc(c.me.n)}</b><div class="stars">${sStars(p)}</div></div><div class="mut">contre</div><div style="flex:1"><b>${esc(o.n)}</b><div class="stars">${sStars(o.str)}</div></div></div>
 <p style="text-align:center;font-size:18px">Tes chances de passer : <b>${wc} %</b></p><p class="mut" style="text-align:center">${S.status==='T'?'⭐ Titulaire.':'🪑 Sur le banc, prêt·e à entrer.'}</p>
 <button class="btn" onclick="matchChoice(T.kick,b=>cupPlay(b))">${c.r===2?'Jouer la finale':'Jouer le match'}</button></div>`);
}
function cupPlay(b){
 const c=T,o=c.opps[c.r];let [sa,sb]=gameP(tPow(c.me,c.plays)+b*1.6,o.str);if(tot(sa)===tot(sb)){if(b>0)sa[1]++;else sb[1]++;}
 const w=tot(sa)>tot(sb);addClub(1,c.plays);C.games.push(`<div class="res"><span>${CUPR[c.r]} Coupe · ${esc(c.me.n)} ${sc(sa)} – ${sc(sb)} ${esc(o.n)}</span><b>${w?'<span class="up">V</span>':'<span class="dn">D</span>'}</b></div>`);
 let msg;if(!w){C.cupRound=c.r+1;msg=c.r===2?'Finale perdue. Les larmes, puis la troisième mi-temps.':'Éliminé·e·s. La Coupe, ce sera pour l\'an prochain.';C.hl.push(`Coupe de Bretagne : ${c.r===2?'finale perdue contre '+o.n:'sortie en '+CUPR[c.r].toLowerCase()}`);}
 else if(c.r===2){S.tr.bzhCup++;S.rep+=3;C.cupRound=3;msg='🏆 La Coupe de Bretagne est à vous ! Elle fera le tour des bistrots toute la semaine.';C.hl.push('🏆 Coupe de Bretagne !');}
 else msg=`Qualifié·e·s pour la ${CUPR[c.r+1].toLowerCase()} !`;
 show(header()+`<div class="card ev"><div class="kick">🏆 Coupe de Bretagne · ${CUPR[c.r]}</div><p style="text-align:center" class="mut">${esc(c.me.n)} · ${esc(o.n)}</p><div class="ttl" style="font-size:32px">${sc(sa)} – ${sc(sb)}</div><p>${msg}</p><button class="btn" onclick="cupNext(${w?1:0})">Continuer</button></div>`);
}
function cupNext(w){if(w&&T.r<2){T.r++;return cupPre();}T=null;runQ();}
