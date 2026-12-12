// ---- Fils rouges : des histoires en trois épisodes qui reviennent au fil de la carrière ----
// Un épisode 1 (le départ) puis deux suites, des saisons plus tard, qui dépendent de ce que tu as choisi.
// Au plus 2 fils rouges par carrière, un épisode par saison au maximum. Tout le hasard passe par R (défis entre amis).
const THR_MAX=2, THR_P=0.45;
const irlM=()=>S.mode==='irl';
const thrName=g=>{const N=NAMES[irlM()?'irl':'bzh']||NAMES.irl;return pick(N[g])+' '+pick(N.s);};
const T_=id=>{S.thr=S.thr||{};return S.thr[id];};
function thrSet(id,o){S.thr=S.thr||{};const t=S.thr[id]||{};S.thr[id]=Object.assign(t,o,{y:S.year,y0:t.y0||S.year});}

const THREADS={
 /* 1. Le ou la petit·e du club */
 kid:{age:[19,30],steps:[
  {t:()=>{const g=chance(0.5)?'f':'m';thrSet('kid',{g,n:thrName(g),step:0});const k=T_('kid');return `À chaque entraînement, ${k.g==='f'?'une gamine':'un gamin'} de l'école de foot, ${esc(k.n)}, 9 ans, reste derrière le grillage à te regarder. Aujourd'hui, ${k.g==='f'?'elle':'il'} ose venir te demander comment tu fais tes solos.`;},
   c:[{l:'Lui montrer, ballon en main',tag:'Collectif',f:()=>{thrSet('kid',{b:'mentor',step:1});fx({vest:3,moral:4});return 'Vingt minutes de solos, de rires et de ballons dans les orties. Tu as un fan pour la vie.';}},
      {l:'Lui offrir tes vieux crampons',tag:'Panache',f:()=>{thrSet('kid',{b:'crampons',step:1});fx({cha:2,moral:3});return 'Trois pointures trop grands. Le lendemain, il ou elle les porte quand même, avec quatre paires de chaussettes.';}},
      {l:'« Plus tard, là je bosse »',tag:'Sobre',f:()=>{thrSet('kid',{b:'non',step:1});fx({forme:2});return 'Le regard déçu te poursuit jusqu\'aux vestiaires. Bon.';}}]},
  {arc:()=>`le petit du club (${T_('kid').y0})`,t:()=>{const k=T_('kid');return `${esc(k.n)} a 13 ans maintenant${k.b==='non'?', et ne vient plus trop au stade':''}. Ses parents t'appellent : ${k.g==='f'?'elle':'il'} veut tout arrêter, l'école comme le foot. « ${k.b==='non'?'Il paraît que tu étais son idole, à une époque…':'Tu es la seule personne qu\'elle ou il écoute.'} »`;},
   c:[{l:'Passer chez eux et lui parler',tag:'Patron',f:()=>{const k=T_('kid');const ok=ch(k.b==='non'?0.4:0.65,'Patron');thrSet('kid',{b2:ok?'sauve':'perdu',step:2});fx({forme:-3,vie:ok?6:2});return ok?'Deux heures sur le muret devant la maison. Le lundi, retour à l\'entraînement. Et au collège.':'Tu fais de ton mieux. Le ballon reste au garage, pour l\'instant.';}},
      {l:'L\'emmener voir un vrai match',tag:'Audacieux',f:()=>{const ok=ch(0.55,'Audacieux');thrSet('kid',{b2:ok?'sauve':'perdu',step:2});fx({boulot:-2,moral:3});return ok?'Au coup de sifflet final, ses yeux brillent. « Je veux jouer là. » Mission accomplie.':'Il pleut, l\'équipe perd 2-14. Pas sûr que ça ait aidé.';}},
      {l:'Ne pas t\'en mêler',tag:'Sobre',f:()=>{thrSet('kid',{b2:'perdu',step:2});return 'Ce n\'est pas ta famille. Mais tu y repenses souvent.';}}]},
  {arc:()=>`le petit du club (${T_('kid').y0})`,t:()=>{const k=T_('kid');return k.b2==='sauve'?`Surprise sur la feuille de match : ${esc(k.n)}, 18 ans, est titularisé·e pour la première fois… à ton poste, à côté de toi. Le coach te glisse : « C'est toi qui as fait ça. »`:`Une lettre arrive au club, adressée à toi. C'est ${esc(k.n)}, 18 ans : « Je n'ai pas continué le foot, mais je n'ai jamais oublié le jour où tu ${k.b==='non'?'m\'as dit non. Je me suis juré de ne jamais faire ça à un gamin.':'as pris du temps pour moi. Merci.'} »`;},
   c:()=>T_('kid').b2==='sauve'?[
      {l:'Lui laisser tirer le premier coup franc',tag:'Collectif',f:()=>{fx({vest:6,moral:6,rep:3});addTrait('pilier');return 'Le ballon passe pile entre les perches. Tout le stade sait que c\'est un peu le tien.';}},
      {l:'Lui montrer qui est le patron',tag:'Vice',f:()=>{fx({rep:2,vest:-4});return 'Tu gardes tous les ballons. Le gamin apprend. Le vestiaire, moins.';}}]:[
      {l:'Lui répondre et l\'inviter au prochain match',tag:'Collectif',f:()=>{fx({vie:6,moral:5});return 'Il ou elle vient, avec une écharpe à tes couleurs. Une autre façon d\'aimer le foot.';}},
      {l:'Garder la lettre dans ton sac de sport',tag:'Sobre',f:()=>{fx({moral:4});return 'Elle y est toujours. Un peu froissée.';}}]}]},

 /* 2. Le minibus du club */
 bus:{age:[18,32],steps:[
  {t:()=>{thrSet('bus',{step:0});return irlM()?'Le vieux minibus du club cherche un chauffeur pour les déplacements. Douze places, une portière qui ferme mal et une odeur de chips au vinaigre incrustée depuis 1998.':'Le vieux Trafic du club cherche un chauffeur pour les déplacements. Neuf places, un autoradio coincé sur Radio Kreiz Breizh et une odeur de crêpes froides incrustée depuis 1998.';},
   c:[{l:'Prendre le volant',tag:'Sacrifice',f:()=>{thrSet('bus',{b:'chauffeur',step:1});fx({vest:5,forme:-3});return 'Tu deviens « le ou la chauffeur·e ». Tu choisis la musique. C\'est un pouvoir immense.';}},
      {l:'Proposer de le repeindre aux couleurs du club',tag:'Panache',f:()=>{thrSet('bus',{b:'peint',step:1});fx({cha:2,vest:3,boulot:-2});return 'Un samedi de peinture, trois pots, un résultat discutable. Il se voit de loin, au moins.';}},
      {l:'Laisser ça aux autres',tag:'Sobre',f:()=>{thrSet('bus',{b:'non',step:1});return 'Tu voyageras à l\'arrière, avec les sacs.';}}]},
  {arc:()=>`le minibus du club (${T_('bus').y0})`,t:()=>`${irlM()?'Sur la N17':'Sur la RN12'}, à 70 km du match, le minibus tousse, fume et s'arrête net. Coup d'envoi dans une heure et demie.`,
   c:[{l:'Faire du stop en maillot',tag:'Audacieux',f:()=>{const ok=ch(0.5,'Audacieux');thrSet('bus',{b2:ok?'arrives':'rates',step:2});fx({cha:2});return ok?'Un éleveur de cochons vous prend tous dans sa bétaillère. Arrivée héroïque, et parfumée.':'Personne ne s\'arrête pour neuf personnes en crampons. Forfait.';}},
      {l:'Réparer avec ce qu\'on a',tag:'Malin',f:()=>{const ok=ch(T_('bus').b==='chauffeur'?0.6:0.4,'Malin');thrSet('bus',{b2:ok?'arrives':'rates',step:2});return ok?'Un collant, du chatterton et beaucoup de foi. Le moteur repart. Vous arrivez à l\'heure pile.':'Le collant ne fait pas de miracle. Forfait, et 40 € de dépanneuse.';}},
      {l:'Appeler les parents à la rescousse',tag:'Collectif',f:()=>{thrSet('bus',{b2:'arrives',step:2});fx({vest:3,forme:-2});return 'Six voitures, des sandwiches, une maman qui klaxonne tout le long. Vous arrivez, crevés mais là.';}}]},
  {arc:()=>`le minibus du club (${T_('bus').y0})`,t:()=>`Le minibus part à la casse. Le club organise une petite vente aux enchères avant : le volant, les plaques… ${T_('bus').b2==='rates'?'Certains rappellent en riant le jour du forfait.':'Tout le monde se souvient de l\'arrivée héroïque.'}`,
   c:[{l:'Racheter le volant et l\'accrocher au club-house',tag:'Panache',f:()=>{fx({vest:5,moral:4,boulot:-3});addTrait('pilier');return 'Il trône au-dessus du bar, avec une plaque : « Il nous a amenés partout ». Sauf une fois.';}},
      {l:'Lancer une cagnotte pour un nouveau minibus',tag:'Patron',f:()=>{const ok=ch(0.55,'Patron');fx(ok?{rep:4,vest:6}:{moral:-3});return ok?'En trois semaines, la cagnotte est pleine. Le nouveau minibus porte ton nom en petit sur la portière.':'La cagnotte plafonne à 312 €. Vous ferez du covoiturage.';}}]}]},

 /* 3. La journaliste */
 presse:{age:[18,31],steps:[
  {t:()=>{const g=chance(0.5)?'f':'m';thrSet('presse',{g,n:thrName(g),step:0});const p=T_('presse');return `${esc(p.n)}, jeune ${p.g==='f'?'journaliste':'journaliste'} ${irlM()?'au journal local':'au Télégramme'}, veut faire un grand portrait de toi. ${p.g==='f'?'Elle':'Il'} a l'air très motivé·e… et pose beaucoup de questions.`;},
   c:[{l:'Tout raconter, sans filtre',tag:'Panache',f:()=>{thrSet('presse',{b:'ouvert',step:1});fx({rep:4,cha:2,vest:-2});return 'Ta grand-mère découpe l\'article. Ton coach aussi, mais pas pour les mêmes raisons.';}},
      {l:'Rester sur le jeu, rien de perso',tag:'Sobre',f:()=>{thrSet('presse',{b:'ferme',step:1});fx({rep:1});return 'Un portrait propre, un peu tiède. « Un·e joueur·se discret·e », titre le journal.';}},
      {l:'Refuser l\'interview',tag:'Vice',f:()=>{thrSet('presse',{b:'refus',step:1});fx({rep:-2});return 'Le portrait se fait sans toi. Avec une photo floue de toi en train de manger une crêpe.';}}]},
  {arc:()=>`la presse locale (${T_('presse').y0})`,t:()=>{const p=T_('presse');return `${esc(p.n)} prépare une enquête sur les coulisses du foot gaélique ${irlM()?'du comté':'breton'} et te recontacte. ${p.b==='refus'?'Le ton est un peu sec.':'Le ton est chaleureux.'}`;},
   c:[{l:'Lui ouvrir les portes du vestiaire',tag:'Collectif',f:()=>{const ok=ch(T_('presse').b==='refus'?0.4:0.6,'Collectif');thrSet('presse',{b2:ok?'ami':'froid',step:2});fx(ok?{rep:3,vest:2}:{vest:-4});return ok?'L\'article est juste et beau. Les coéquipiers adorent se voir dans le journal.':'Une phrase sortie de son contexte fait le tour du championnat. Le vestiaire grince.';}},
      {l:'Garder tes distances',tag:'Sobre',f:()=>{thrSet('presse',{b2:'froid',step:2});return 'L\'enquête paraît. Ton nom n\'y est qu\'une fois, en bas de page.';}}]},
  {arc:()=>`la presse locale (${T_('presse').y0})`,t:()=>{const p=T_('presse');return `${esc(p.n)} publie un livre sur le foot gaélique ${irlM()?'irlandais':'en Bretagne'}. ${p.b2==='ami'?'Tout un chapitre parle de toi, et on te demande de signer la préface.':'Tu cherches ton nom dans l\'index. Il y est. Page 212, entre parenthèses.'}`;},
   c:()=>T_('presse').b2==='ami'?[
      {l:'Écrire la préface avec ton cœur',tag:'Panache',f:()=>{fx({rep:6,cha:3,moral:5});return 'Le livre se vend jusqu\'à Quimper et Galway. On te reconnaît à la boulangerie.';}},
      {l:'Juste une phrase et une signature',tag:'Sobre',f:()=>{fx({rep:3});return 'Courte, efficace. « Le foot gaélique, c\'est une famille. » Ça claque.';}}]:[
      {l:'En rire et acheter dix exemplaires',tag:'Collectif',f:()=>{fx({vie:4,moral:3});return 'Tu les dédicaces quand même, page 212, avec une flèche.';}},
      {l:'Bouder',tag:'Vice',f:()=>{fx({moral:-3});return 'Le livre est très bien, en fait. Ça t\'agace encore plus.';}}]}]},

 /* 4. Le genou */
 genou:{age:[21,33],steps:[
  {t:()=>{thrSet('genou',{step:0});return 'Ton genou gauche couine à chaque réception. Rien de grave, a priori. Le match de dimanche est important.';},
   c:[{l:'Aller voir le kiné tout de suite',tag:'Sobre',f:()=>{thrSet('genou',{b:'soin',step:1});fx({forme:-3,coach:-2});return 'Trois semaines de renforcement. Tu rates le match. Le kiné te félicite. Le coach, moins.';}},
      {l:'Jouer avec une genouillère',tag:'Risqué',f:()=>{thrSet('genou',{b:'force',step:1});fx({coach:3,forme:-5});return 'Tu joues, tu gagnes, tu boites jusqu\'au mercredi.';}},
      {l:'Glace, repos, et on verra',tag:'Patient',f:()=>{thrSet('genou',{b:'repos',step:1});fx({forme:2});return 'Un sac de petits pois sur le genou devant la télé. La méthode a fait ses preuves.';}}]},
  {arc:()=>`ton genou (${T_('genou').y0})`,t:()=>T_('genou').b==='force'?'Le genou se rappelle à toi en plein match : ça lâche sur un appui. Le médecin parle de « fragilité installée ».':'Le genou tient bon. Le kiné te propose un vrai programme de prévention, trois fois par semaine. C\'est long et ennuyeux.',
   c:()=>T_('genou').b==='force'?[
      {l:'Prendre le temps de bien soigner',tag:'Patient',f:()=>{thrSet('genou',{b2:'ok',step:2});fx({forme:-8,coach:-4});return 'Deux mois sans terrain. Tu reviens prudent·e, mais entier·e.';}},
      {l:'Revenir vite, la saison n\'attend pas',tag:'Risqué',f:()=>{thrSet('genou',{b2:'fragile',step:2});fx({forme:-3,coach:3});addTrait('fragile');return 'Retour express. Le genou grince, mais l\'équipe a besoin de toi.';}}]:[
      {l:'Faire le programme, sans tricher',tag:'Sacrifice',f:()=>{thrSet('genou',{b2:'solide',step:2});fx({phy:2,boulot:-2});return 'Élastiques, gainage, ennui profond. Mais tu as des genoux en titane.';}},
      {l:'Le faire… de temps en temps',tag:'Sobre',f:()=>{thrSet('genou',{b2:'ok',step:2});return 'Une séance sur trois. Le kiné soupire. Le genou aussi.';}}]},
  {arc:()=>`ton genou (${T_('genou').y0})`,t:()=>({solide:'Les années passent et ton genou n\'a jamais bronché. Les jeunes du club te demandent ton secret.',ok:'Ton genou te rappelle ton âge les matins de pluie, mais il tient. Comme toi.',fragile:'Ton genou décide de la météo mieux que la télé. Le coach te propose de gérer ton temps de jeu.'})[T_('genou').b2],
   c:()=>T_('genou').b2==='fragile'?[
      {l:'Accepter de jouer moins, mais mieux',tag:'Patient',f:()=>{fx({forme:8,coach:2,moral:2});return 'Quarante minutes à fond plutôt que soixante à boiter. Le bon calcul.';}},
      {l:'Refuser : tu joues tout ou rien',tag:'Risqué',f:()=>{fx({coach:-4,forme:-6});return 'Tu joues tout. Ton genou te le fera payer, mais pas aujourd\'hui.';}}]:[
      {l:'Animer une séance de prévention pour les jeunes',tag:'Collectif',f:()=>{fx({vest:5,rep:2});addTrait('pilier');return 'Douze ados qui font du gainage en râlant. Tu es devenu·e le ou la kiné du club.';}},
      {l:'Garder le secret pour toi',tag:'Vice',f:()=>{fx({moral:2});return '« Des petits pois surgelés », réponds-tu. Ils n\'y croient pas.';}}]}]},

 /* 5. Le terrain menacé */
 terrain:{age:[18,34],steps:[
  {t:()=>{thrSet('terrain',{step:0});return irlM()?'Le conseil du comté envisage de vendre le terrain du club à un promoteur. Un panneau « Projet résidentiel » est apparu près des perches.':'La mairie envisage de transformer le terrain du club en parking pour un futur supermarché. Un panneau est apparu près des perches.';},
   c:[{l:'Lancer une pétition',tag:'Patron',f:()=>{thrSet('terrain',{b:'petition',step:1});fx({rep:3,boulot:-2});return '1 200 signatures en une semaine, dont 400 de gens qui ne savent pas ce qu\'est le foot gaélique. Ça compte.';}},
      {l:'Organiser un match de gala pour alerter',tag:'Panache',f:()=>{thrSet('terrain',{b:'gala',step:1});fx({cha:3,forme:-3});return 'Match de gala, photos dans le journal, élus présents. Le sujet est sur la table.';}},
      {l:'Se concentrer sur le jeu',tag:'Sobre',f:()=>{thrSet('terrain',{b:'rien',step:1});return 'D\'autres s\'en occupent. Tu espères qu\'ils sont doués.';}}]},
  {arc:()=>`le terrain du club (${T_('terrain').y0})`,t:()=>'Réunion publique sur l\'avenir du terrain. La salle est pleine, le promoteur a fait des diapositives. On te tend le micro.',
   c:[{l:'Parler avec ton cœur',tag:'Panache',f:()=>{const ok=ch(T_('terrain').b==='rien'?0.4:0.6,'Panache');thrSet('terrain',{b2:ok?'sauve':'perdu',step:2});fx(ok?{rep:4,cha:2}:{moral:-4});return ok?'Silence, puis applaudissements. Le projet est reporté « pour étude ». Traduction : abandonné.':'Belle intervention, mais les chiffres du promoteur pèsent plus lourd. Le terrain sera vendu.';}},
      {l:'Arriver avec des chiffres',tag:'Malin',f:()=>{const ok=ch(0.55,'Malin');thrSet('terrain',{b2:ok?'sauve':'perdu',step:2});fx(ok?{rep:3}:{moral:-3});return ok?'Licenciés, jeunes, retombées locales : ton tableau fait mouche. Le terrain est sauvé.':'Les chiffres sont bons, le promoteur a de meilleurs avocats.';}},
      {l:'Laisser le micro au président',tag:'Sobre',f:()=>{thrSet('terrain',{b2:'perdu',step:2});return 'Le président bafouille. Le projet passe.';}}]},
  {arc:()=>`le terrain du club (${T_('terrain').y0})`,t:()=>T_('terrain').b2==='sauve'?'Le terrain est rénové : nouvelle pelouse, nouveaux poteaux. Le club veut donner un nom à la tribune et pense à toi.':'Le club déménage sur un nouveau terrain, en bordure de zone industrielle. Pas de vestiaires pendant un an, mais un terrain quand même.',
   c:()=>T_('terrain').b2==='sauve'?[
      {l:'Accepter, ému·e',tag:'Panache',f:()=>{fx({rep:6,moral:8,vest:4});addTrait('pilier');return 'Ton nom sur une tribune de 80 places. Plus grand que n\'importe quel trophée.';}},
      {l:'Proposer le nom d\'un ancien du club',tag:'Collectif',f:()=>{fx({vest:8,moral:4});return 'La tribune porte le nom du fondateur du club. Sa fille pleure. Toi aussi.';}}]:[
      {l:'Retrousser tes manches pour les vestiaires',tag:'Sacrifice',f:()=>{fx({vest:6,forme:-4,boulot:-2});return 'Un Algeco, de la peinture, une douche qui marche un jour sur deux. C\'est chez vous.';}},
      {l:'Râler jusqu\'à la fin de la saison',tag:'Vice',f:()=>{fx({moral:-3,vest:-2});return 'Tu as raison sur le fond. Sur la forme, tout le monde aimerait que tu arrêtes.';}}]}]},

 /* 6. Le jumelage */
 jumelage:{age:[18,30],steps:[
  {t:()=>{const g=chance(0.5)?'f':'m';const N=NAMES[irlM()?'bzh':'irl']||NAMES.irl;thrSet('jumelage',{g,n:pick(N[g])+' '+pick(N.s),step:0});const j=T_('jumelage');return `Ton club se jumelle avec un club ${irlM()?'breton':'irlandais'}. ${esc(j.n)}, ${j.g==='f'?'une joueuse':'un joueur'} de ton âge, vient passer une semaine chez vous et cherche une famille d'accueil.`;},
   c:[{l:'L\'accueillir chez toi',tag:'Collectif',f:()=>{thrSet('jumelage',{b:'accueil',step:1});fx({vie:5,vest:3});return irlM()?'Une semaine de crêpes, de balades sur la côte et de cours de breton accélérés. Vous êtes inséparables.':'Une semaine de rires, de matchs à la télé et de cours d\'irlandais accélérés. Vous êtes inséparables.';}},
      {l:'Lui faire visiter, sans plus',tag:'Sobre',f:()=>{thrSet('jumelage',{b:'visite',step:1});fx({vie:2});return 'Une balade sur la côte, une photo souvenir. Sympa.';}}]},
  {arc:()=>`le jumelage avec ${T_('jumelage').n}`,t:()=>`${esc(T_('jumelage').n)} t'invite à son tour pour un tournoi ${irlM()?'en Bretagne':'en Irlande'}. Le billet est offert par le club, mais ça tombe pendant ta préparation.`,
   c:[{l:'Partir',tag:'Audacieux',f:()=>{thrSet('jumelage',{b2:'parti',step:2});fx({cha:3,rep:2,coach:-3});addTrait('voyageur');return 'Tournoi, pubs, chants et une demi-finale épique. Tu reviens avec un accent et des courbatures.';}},
      {l:'Rester préparer la saison',tag:'Sacrifice',f:()=>{thrSet('jumelage',{b2:'reste',step:2});fx({coach:3,vie:-2});return 'Tu suis le tournoi par messages. Ils perdent en demi. Tu leur manquais, paraît-il.';}}]},
  {arc:()=>`le jumelage avec ${T_('jumelage').n}`,t:()=>T_('jumelage').b==='accueil'&&T_('jumelage').b2==='parti'?`${esc(T_('jumelage').n)} t'annonce son mariage et veut que tu sois témoin. Ça tombe le week-end d'un match de championnat.`:`Des années plus tard, ${esc(T_('jumelage').n)} débarque avec toute son équipe pour un match amical anniversaire du jumelage.`,
   c:()=>T_('jumelage').b==='accueil'&&T_('jumelage').b2==='parti'?[
      {l:'Être témoin, le match attendra',tag:'Collectif',f:()=>{fx({vie:10,moral:6,coach:-4});return 'Discours bilingue, larmes, danse jusqu\'au bout de la nuit. Une amitié pour la vie.';}},
      {l:'Faire l\'aller-retour dans la journée',tag:'Panache',f:()=>{fx({vie:5,forme:-8});return 'Ferry de nuit, mariage le midi, match le lendemain. Tu dors pendant l\'échauffement.';}}]:[
      {l:'Organiser une grande fête au club',tag:'Patron',f:()=>{fx({vest:6,rep:3});return 'Match, barbecue, échange de maillots. Le jumelage repart pour dix ans.';}},
      {l:'Juste jouer le match',tag:'Sobre',f:()=>{fx({vest:2});return 'Vous gagnez de deux points. Échange de fanions. Tout le monde est content.';}}]}]},

 /* 7. Les crampons porte-bonheur */
 crampons:{age:[17,30],steps:[
  {t:()=>{thrSet('crampons',{step:0});return 'Tu marques le point de la victoire avec une vieille paire de crampons empruntée au fond du bac des objets trouvés. Coïncidence ?';},
   c:[{l:'Ne plus jamais les quitter',tag:'Panache',f:()=>{thrSet('crampons',{b:'fetiche',step:1});fx({moral:5});return 'Ils sentent la cave et ils sont un peu petits. Ils sont parfaits.';}},
      {l:'Les remettre dans le bac',tag:'Sobre',f:()=>{thrSet('crampons',{b:'rendus',step:1});return 'La chance ne tient pas aux chaussures. Sûrement.';}}]},
  {arc:()=>`les crampons porte-bonheur (${T_('crampons').y0})`,t:()=>T_('crampons').b==='fetiche'?'La veille d\'un grand match, la semelle de tes crampons porte-bonheur se décolle. Il ne reste que la tige et beaucoup de souvenirs.':'Le jour d\'un grand match, tu retrouves les vieux crampons… aux pieds d\'un joueur adverse. Il te fait un clin d\'œil.',
   c:()=>T_('crampons').b==='fetiche'?[
      {l:'Les réparer à la colle forte toute la nuit',tag:'Sacrifice',f:()=>{const ok=ch(0.5,'Sacrifice');thrSet('crampons',{b2:ok?'tenu':'lache',step:2});fx({forme:-4});return ok?'Ils tiennent ! Tu joues ton meilleur match de la saison.':'La semelle repart au bout de dix minutes. Tu finis en chaussettes. Les photos sont mythiques.';}},
      {l:'Jouer avec des neufs, c\'est dans la tête',tag:'Sang-froid',f:()=>{thrSet('crampons',{b2:'tete',step:2});fx({men:2});return 'Tu joues très bien avec des neufs. La chance, c\'était toi depuis le début.';}}]:[
      {l:'Lui demander de te les rendre après le match',tag:'Malin',f:()=>{thrSet('crampons',{b2:'recup',step:2});fx({cha:2});return 'Il accepte, contre ton maillot. Tu récupères tes crampons, et un copain.';}},
      {l:'Lui mettre la misère sur le terrain',tag:'Vice',f:()=>{thrSet('crampons',{b2:'duel',step:2});fx({rep:2});return 'Tu ne le lâches pas d\'une semelle. Sans mauvais jeu de mots.';}}]},
  {arc:()=>`les crampons porte-bonheur (${T_('crampons').y0})`,t:()=>'Le club refait sa vitrine des souvenirs et te demande un objet qui raconte ta carrière.',
   c:[{l:'Donner les vieux crampons',tag:'Panache',f:()=>{fx({vest:5,moral:4});addTrait('pilier');return 'Ils trônent dans la vitrine, avec une étiquette écrite à la main. Les gamins les regardent comme des reliques.';}},
      {l:'Donner ton premier maillot',tag:'Sobre',f:()=>{fx({vest:3,moral:2});return 'Un maillot trop grand, taille 12 ans. Ta mère l\'avait gardé.';}}]}]}
};

/* Choisir, une fois par saison, l'épisode à jouer : une suite due en priorité, sinon peut-être un nouveau fil rouge. */
const THR={y:null,cur:null};
function thrPick(){if(THR.y===S.year+':'+S.age+':'+S.name)return THR.cur;THR.y=S.year+':'+S.age+':'+S.name;THR.cur=null;
 S.thr=S.thr||{};
 const due=Object.keys(THREADS).filter(k=>{const t=S.thr[k];return t&&t.step>=1&&t.step<3&&S.year>=t.y+(t.step===1?2:3)&&S.age<=44;});
 if(due.length){const k=pick(due);THR.cur={k,step:S.thr[k].step};return THR.cur;}
 const started=Object.keys(S.thr).length;if(started>=THR_MAX||S.flags.thrY===S.year)return null;
 const fresh=Object.keys(THREADS).filter(k=>!S.thr[k]&&S.age>=THREADS[k].age[0]&&S.age<=THREADS[k].age[1]);
 if(!fresh.length||!chance(THR_P))return null;THR.cur={k:pick(fresh),step:0};return THR.cur;}
const EV_THR={get id(){const c=S&&thrPick();return c?`thr_${c.k}_${c.step}`:'thr_none_'+(S?S.year:0);},m:'any',once:1,w:0,cat:'life',
 arc:()=>{const c=THR.cur;const st=c&&THREADS[c.k].steps[c.step];return st&&st.arc?st.arc():null;},
 when:()=>!!thrPick(),
 t:()=>{const c=THR.cur;if(c.step===0)S.flags.thrY=S.year;return THREADS[c.k].steps[c.step].t();},
 get c(){const c=THR.cur;if(!c)return [];const st=THREADS[c.k].steps[c.step];const list=typeof st.c==='function'?st.c():st.c;
  return list.map(o=>({...o,f:()=>{const r=o.f();if(c.step===2)thrSet(c.k,{step:3});return r;}}));}};
ARCS7.push(EV_THR);
