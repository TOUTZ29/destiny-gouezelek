/* ============ Moments décisifs ============ */
const MOM={
 att:[
  {l:'Tenter le point de loin',tag:'Panache',a:['tec'],b:.45,win:.22,pts:1,ok:['Le ballon tourne, tourne… et passe entre les perches.','Frappe enroulée parfaite. Le public se lève.'],ko:['Ça frôle le poteau. Un « ooooh » géant.','Le vent breton a décidé autrement.']},
  {l:'Feinte de passe, crochet, et frappe',tag:'Ruse',a:['tec','men'],b:.42,win:.24,pts:1,ok:['Ton défenseur part acheter du pain. Point facile.','La feinte est si bonne que ton coéquipier y croit aussi.'],ko:['Personne n\'a cru à ta feinte. Même pas toi.','Le défenseur ne bouge pas d\'un poil. Contré.']},
  {l:'Passer au forcing vers les buts',tag:'Risqué',a:['phy'],b:.3,win:.36,g:1,ok:['Tu traverses trois défenseurs comme un tracteur dans une haie. GOAL !','Épaule, solo, frappe sous la barre. GOAL !'],ko:['Tu percutes un mur. Le mur s\'appelle Seamus.','Bloqué net, ballon perdu, contre-attaque.']},
  {l:'Hand-pass au coéquipier démarqué',tag:'Collectif',a:['men'],b:.7,win:.1,ok:['Passe millimétrée, ton coéquipier convertit. Le coach applaudit.','Le geste juste. Point du copain, mérite à toi.'],ko:['Passe interceptée. Ton coéquipier lève les bras au ciel.','Hand-pass dans les mains de l\'arbitre. Oups.']},
  {l:'Provoquer la faute pour un coup franc',tag:'Vice',a:['men'],b:.55,win:.15,pts:1,ok:['Tu t\'écroules avec élégance. Coup franc, converti.','Faute sifflée, point sur coup franc. Le public adverse siffle, toi tu souris.'],ko:['L\'arbitre a tout vu : carton jaune pour simulation.','« Lève-toi », dit l\'arbitre. Humiliant.']},
  {l:'Tenter le 2 points derrière l\'arc',tag:'Audacieux',a:['tec'],b:.3,win:.3,pts:2,ok:['De 45 mètres, en plein dans le mille. DEUX POINTS !','Frappe de mule derrière l\'arc. Deux points, standing ovation.'],ko:['Trop court. Le gardien capte tranquillement.','Ton tir finit dans le parking. Une voiture klaxonne.']},
  {l:'Lob du gardien',tag:'Panache',a:['tec'],b:.22,win:.4,g:1,ok:['Petite pichenette, le ballon passe au-dessus du gardien. GOAL de génie !','Lob parfait. Le gardien se retourne, incrédule.'],ko:['Le lob atterrit dans les bras du gardien. Il te remercie.','Trop long. Ballon dans le filet… derrière le but.']},
  {l:'Garder le ballon, attendre l\'ouverture',tag:'Patient',a:['men'],b:.6,win:.12,pts:1,ok:['Tu temporises, l\'espace s\'ouvre, point facile.','Patience récompensée : brèche, point.'],ko:['Trop attendu : on te repousse, ballon perdu.','Sifflet : « tenue de balle ». Possession perdue.']}],
 def:[
  {l:'Tacle propre, au bon moment',tag:'Sang-froid',a:['tec','men'],b:.5,win:.2,ok:['Tacle chirurgical. Ballon récupéré.','Tu chipes le ballon au moment de la frappe.'],ko:['Tacle en retard : penalty.','Raté, ton attaquant file vers le but.']},
  {l:'Plonger pour bloquer la frappe',tag:'Sacrifice',a:['phy'],b:.45,win:.22,ok:['Tu prends le ballon en pleine poitrine. Bloqué !','Bloc héroïque, le stade hurle ton nom.'],ko:['Tu plonges… dans le vide. Point adverse.','Le ballon passe sous toi. Aïe.']},
  {l:'Coller ton joueur, le pousser à la faute',tag:'Vice',a:['phy','men'],b:.5,win:.15,ok:['Il s\'énerve, te bouscule : faute pour toi !','Ton attaquant passe la soirée à râler. Neutralisé.'],ko:['Faute sifflée contre toi. Coup franc adverse.','Carton jaune. Le coach se prend la tête.']},
  {l:'Lire la passe et intercepter',tag:'Patient',a:['men'],b:.45,win:.22,ok:['Tu avais tout vu. Interception, relance.','Lecture parfaite, ballon volé.'],ko:['Tu anticipes… du mauvais côté.','Interception ratée, but encaissé.']},
  {l:'Gratter le ballon et partir en contre',tag:'Risqué',a:['phy','tec'],b:.3,win:.32,pts:1,ok:['Tu voles le ballon et remontes tout le terrain. Point d\'un défenseur !','Raid solitaire, point. Ton coach ne sait plus s\'il doit crier ou applaudir.'],ko:['Tu perds le ballon à 60 mètres. Contre-attaque fatale.','Trop gourmand, ballon perdu.']},
  {l:'Organiser la défense, crier les marquages',tag:'Patron',a:['cha'],b:.6,win:.12,ok:['Tout le monde écoute, la défense tient.','Ta voix couvre le stade. Bloc hermétique.'],ko:['Personne ne t\'entend. Désorganisation, but.','Tu cries le mauvais nom. Confusion totale.']}],
 mid:[
  {l:'Sauter au contest sur le kick-out',tag:'Audacieux',a:['phy'],b:.45,win:.22,ok:['Tu montes plus haut que tout le monde. Ballon capté !','Saut stratosphérique, ballon gagné.'],ko:['Tu sautes trop tôt. Ballon pour eux.','Coup de coude au contest, ballon perdu.']},
  {l:'Prendre le mark et jouer vite',tag:'Panache',a:['tec'],b:.45,win:.22,pts:1,ok:['Mark, jeu rapide, point en trois passes.','Relance éclair, point. Magnifique.'],ko:['Jeu trop rapide, passe dans le vide.','Mark lâché. Tout le stade souffre avec toi.']},
  {l:'Course de soutien sans ballon',tag:'Sacrifice',a:['phy','men'],b:.6,win:.12,ok:['Ta course libère l\'espace, point du copain.','Le genre d\'effort que seul le coach remarque. Il remarque.'],ko:['Course dans le vide, tu es cramé·e.','Personne ne te voit. Crampe.']},
  {l:'Long ballon direct dans la boîte',tag:'Risqué',a:['tec'],b:.35,win:.28,ok:['Ballon de 50 mètres sur la tête de l\'avant. GOAL !','Passe longue parfaite, occasion nette, convertie.'],ko:['Ballon trop long, dégagement adverse.','Interception facile.']},
  {l:'Calmer le jeu, conserver',tag:'Sobre',a:['men'],b:.65,win:.1,ok:['Tu ralentis tout, l\'équipe respire.','Possession, contrôle, sérénité.'],ko:['Trop lent : ballon perdu sous pression.','On te pique le ballon en pleine conservation.']},
  {l:'Simuler un appel et casser au centre',tag:'Bluff',a:['men','tec'],b:.4,win:.25,pts:1,ok:['Feinte d\'appel, rupture plein axe, point !','Tout le monde suit ton faux appel. Boulevard.'],ko:['Ton bluff ne trompe personne.','Coupé net en plein élan.']}],
 gk:[
  {l:'Kick-out long en zone de contest',tag:'Audacieux',a:['tec'],b:.45,win:.2,ok:['Kick-out de 60 mètres, ballon gagné au milieu.','Parfait, ton milieu le capte haut.'],ko:['Kick-out capté par l\'adversaire. Point dans la foulée.','Trop long, sortie de but.']},
  {l:'Kick-out court et sûr',tag:'Patient',a:['men'],b:.75,win:.08,ok:['Court, simple, possession conservée.','Sobre et efficace.'],ko:['Le pressing adverse intercepte ton kick-out court !','Ton arrière glisse. Catastrophe.']},
  {l:'Feinter le kick-out, relancer à la main',tag:'Ruse',a:['men','tec'],b:.45,win:.2,ok:['Feinte, relance rapide, contre-attaque !','Tout le monde part du mauvais côté.'],ko:['Feinte ratée, ballon perdu dans les 20 mètres.','Personne n\'a compris, même pas ton équipe.']},
  {l:'Monter tirer le 2 points sur coup franc',tag:'Risqué',a:['tec'],b:.3,win:.32,pts:2,ok:['Le gardien qui marque deux points ! Le stade devient fou !','De 45 mètres, entre les perches. Légendaire.'],ko:['Raté, et tu dois sprinter vers ton but vide…','Contré. Ton but est vide. Panique.']},
  {l:'Attendre jusqu\'au bout face au tireur',tag:'Sang-froid',a:['men'],b:.5,win:.25,ok:['Tu ne bouges pas, il tire sur toi. Arrêt !','Arrêt décisif. Glacial.'],ko:['Il ouvre son pied, but.','Tu attends… trop. But.']},
  {l:'Chambrer le tireur avant le penalty',tag:'Bluff',a:['cha'],b:.4,win:.25,ok:['« T\'es sûr de ton côté ? » Il doute, il rate.','Tu le regardes droit dans les yeux. Il tire au-dessus.'],ko:['Il sourit, il marque, il te fait un clin d\'œil.','Tu l\'as motivé. But.']}]};
function momentOpts(){
 const P=POSd();let pool=MOM[P.grp].slice();
 let opts=shuffle(pool).slice(0,P.grp2?3:4);
 if(P.grp2)opts.push(pick(MOM[P.grp2].filter(o=>!opts.includes(o))));
 return shuffle(opts);
}
function mkRegular(){
 // moment de championnat
 if(S.afl.active||S.cur.away||S.cur.injured==='full')return;if(!chance(S.bz&&S.bz.lvl&&(S.year%2===0||S.year%3===2)?0.15:0.4))return;
 let title,place,opp;
 if(S.mode==='irl'){if(S.selected&&!S.cur.refuse){const o=pick(COUNTIES.filter(c=>c.k!==S.county&&!c.hidden));title=`Ligue nationale · ${county().n} – ${o.n}`;place=pick(['Croke Park','Páirc Uí Chaoimh','Healy Park','MacHale Park','Clones','Pearse Stadium','le terrain du comté']);opp=o.n;}
  else{title=`Championnat de comté · ${S.clubName} – ${pick(PARISH.filter(x=>x!==S.clubName))}`;place='le terrain de la paroisse';}}
 else if(S.mode==='fra'){title='Championnat de France · match au sommet';place='un synthétique près du périph';}
 else{const me=myT();const o=pick(S.bz.teams.filter(t=>t.div===me.div&&t!==me))||pick(S.bz.teams);title=`${divName(me.div)} · ${me.n} – ${o.n}`;place=pick([`le terrain municipal de ${o.city.split(' / ')[0]}`,`la pelouse détrempée de ${o.city.split(' / ')[0]}`,'un terrain de foot avec des poteaux en PVC']);}
 return {moment:{title,place,final:false,onDone:(ok,dl)=>{C.lb=(C.lb||0)+dl*20;return ok?V(['Victoire ! Ton geste lance la saison.','Victoire ! Ton sweeper te regarde fièrement.','Victoire ! Le coach applaudit.','Victoire ! Le public crie ton nom.','Victoire, et ta séquence tourne sur le groupe WhatsApp du club.','Victoire ! Même l\'arbitre a souri.','Victoire ! Le président t\'offre une galette-saucisse.','Victoire ! Tes coéquipiers te portent jusqu\'au vestiaire.']):V(['Défaite. Le coach te regarde longuement dans le car.','Défaite. Mauvais soir. Ça arrive.']);}}};
}
function showMoment(m){
 MOMC={m,opts:momentOpts()};C.moments=(C.moments||0)+1;
 const P=POSd();const min=ri(50,70);
 const scs=Object.values(SCEN).filter(x=>x.grp.includes(P.grp));let scen=null;
 if(scs.length&&chance(0.65)){scen=pick(scs);MOMC.opts=shuffle(scen.opts).slice(0,4);}
 const julie=S.gender==='f'&&!S.flags.lecogRet&&m.bzh&&/France/.test(m.title)&&['att','mid'].includes(P.grp)&&chance(0.6);if(julie)MOMC.opts=shuffle([JLC[0],JLC[1],...MOMC.opts.slice(0,2)]);
 const sit=m.final?pick(['Égalité','Un point de retard','Deux points de retard','Un point d\'avance à tenir']):pick(['Égalité','Un point de retard','Un point d\'avance','Match serré']);
 const act={att:'Le ballon arrive dans tes mains à 35 mètres des perches.',def:'Leur meilleur attaquant fonce droit sur toi.',mid:'Le ballon tombe dans ta zone, en plein cœur du jeu.',gk:'Tout se joue sur toi.'}[P.grp];
 const crowd=m.bzh?'Les drapeaux gwenn ha du flottent partout. ':m.final?'La tribune retient son souffle. ':'';
 show(header()+`<div class="card ev ${m.bzh?'bzh':'moment'}"><div class="kick">🎯 Moment décisif</div><div class="ttl">${esc(m.title)}</div><p>${crowd}${esc(m.place)}, ${min}e minute. ${sit}. ${julie?'Tu files vers le but. Devant toi, la légendaire défenseuse de l\'équipe de France, Julie Le Cog, s\'oppose. Crochet pour l\'effacer ou passe en retrait ?':scen?scen.txt:act}</p>
 ${MOMC.opts.map((o,i)=>{const tm=tagMod(o.tag);return `<button class="opt" onclick="momentPick(${i})"><span class="tg ${tagCls(o.tag)}">${o.tag}</span><b>${o.l}</b></button>`;}).join('')}</div>`);
}
function momentPick(i){
 const {m,opts}=MOMC;const o=opts[i];D=[];
 const am=o.a.reduce((s,a)=>s+S[a],0)/o.a.length;
 const p=clamp(o.b+(am-60)/110+tagMod(o.tag)*TMK_MOM+MOM_SHIFT+momBonus()+(S.moral-55)/300+(m.final&&has('clutch')?0.08:0)+(S.style==='art'&&o.tag==='Panache'?0.08:0)+(S.style==='vol'&&o.pts===2?0.1:0),0.06,0.94);
 const ok=chance(p);S.traj=(S.traj||0)+(ok?0.5:-0.35);
 if(ok){if(o.pts||o.g){const tgt=m.bzh?'sel':S.mode==='irl'&&C.inCounty?'c':'cl';if(tgt==='sel'){S.st.selP+=o.pts||0;S.st.selG+=o.g||0;}else if(tgt==='c'){C.p+=o.pts||0;C.g+=o.g||0;S.st.cP+=o.pts||0;S.st.cG+=o.g||0;}else{C.clP+=o.pts||0;C.clG+=o.g||0;S.st.clP+=o.pts||0;S.st.clG+=o.g||0;}}
  fx({rep:m.final?4:2,moral:4,[o.a[0]]:1});C.mok++;if(m.final&&!has('clutch')&&chance(0.35))addTrait('clutch');}
 else{fx({rep:m.final?-3:-1,moral:-4});C.mko++;}
 const tm=tagMod(o.tag);
 MOMC.o=o;const line=m.onDone(ok,ok?o.win:-o.win*0.6);
 show(header()+`<div class="card ev ${m.bzh?'bzh':'moment'}"><div class="kick">🎯 ${esc(m.title)} · ${o.l}</div><p>${ok?V(o.ok):V(o.ko)}</p>${tm?`<p class="mut">${tm>0?(ok?TEMPS[S.temp].e+' Ton tempérament t\'a porté.':'Fidèle à ta nature… mais ça n\'a pas suffi.'):(ok?'Réussi malgré ton tempérament.':'Ton tempérament a pesé contre toi.')}</p>`:''}${ok&&am>=64?`<p class="mut">💡 Ton ${LBL[o.a[0]].toLowerCase()} a pesé.</p>`:!ok&&am<56?`<p class="mut">💡 Ton ${LBL[o.a[0]].toLowerCase()} t'a manqué.</p>`:''}<div class="outcome ${/Victoire|toit|résonne|est à vous|champion|remporte/i.test(line)?'up':'dn'}">${line}</div><div class="delta">${D.join('')}</div><button class="btn" onclick="runQ()">Continuer</button></div>`);
}
