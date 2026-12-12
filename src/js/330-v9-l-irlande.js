/* ================= v9 : l'Irlande ================= */
const IRN=['Seánie Ó Murchú','Dinny Moloney','Mattie Kehoe','Pádraig Ó Sé','Ciarán "the Bull" Mac Mathúna','Tadhg Brennan','Fergal Mulcahy','Éamonn Kavanagh'];
const IRNF=['Aoife Ní Mhurchú','Gráinne Moloney','Siobhán Kehoe','Niamh Ó Sé','Clodagh "the Bull" Mac Mathúna','Saoirse Brennan','Róisín Mulcahy','Orla Kavanagh'];
const irn=i=>(S.gender==='f'?IRNF:IRN)[i];
const EVIRL=[
{id:'ir_lotto',m:'irl',once:1,w:2,cat:'club',t:()=>"Le jackpot du lotto du club atteint 12 000 €. Le comité te demande de faire du porte-à-porte pour vendre des tickets dans toute la paroisse.",c:[
 {l:'Faire toutes les maisons',tag:'Sacrifice',f:()=>{fx({vest:5,cha:2,forme:-3});return "Quarante tasses de thé et douze sandwiches plus tard, record de ventes. Mrs Brennan veut te marier à sa nièce.";}},
 {l:'Vendre seulement à ta famille',tag:'Sobre',f:()=>{fx({vest:1});return "Ta mère en achète vingt. Personne ne gagne. Elle accuse le comité de truquer le tirage.";}},
 {l:'Faire une vidéo pour les réseaux',tag:'Malin',f:()=>{if(ch(0.5,'Malin')){fx({rep:2,vest:3});return "La vidéo tourne jusqu'à Boston. Les émigrés achètent des tickets par dizaines.";}fx({rep:-1});return "Douze vues, dont neuf de ta grand-mère.";}}]},
{id:'ir_bog',m:'irl',once:1,w:2,cat:'prep',when:()=>S.age<=26,t:()=>"Ton oncle t'embauche tout l'été pour couper la tourbe sur le bog. « Meilleure préparation physique du pays », jure-t-il.",c:[
 {l:'Couper la tourbe tout l\'été',tag:'Sacrifice',f:()=>{fx({phy:4,forme:-3,boulot:2});return "Tu reviens bronzé·e (enfin, rouge), avec des épaules de déménageur.";}},
 {l:'Une semaine, puis la plage de Strandhill',tag:'Sobre',f:()=>{fx({phy:1,moral:4});return "Une semaine de bog, trois de surf. Un bon compromis selon toi. Pas selon ton oncle.";}},
 {l:'Refuser poliment',tag:'Patient',f:()=>{fx({vie:-2});return "Ton oncle raconte à tout le pub que la jeunesse est perdue.";}}]},
{id:'ir_fleadh',m:'irl',once:1,w:2,cat:'easter',slot:'b',when:()=>S.age>=18,t:()=>"Le Fleadh Cheoil s'installe en ville le week-end avant le match. Sessions dans chaque pub, jusqu'au petit matin.",c:[
 {l:'Sortir le bodhrán',tag:'Panache',f:()=>{fx({cha:3,vest:4,forme:-8});return "Tu joues jusqu'à 4 h au Ma Kelly's. Tu connais désormais 43 reels et aucune heure de coucher.";}},
 {l:'Une session, puis dodo',tag:'Sobre',f:()=>{if(chance(0.5)){fx({vie:2});return 'Une session. Une seule. Tu es fier·e de toi.';}fx({forme:-5,vest:2});return "Une session, c'était le plan. Le soleil se lève sur la rivière.";}},
 {l:'Fermer les volets, match dimanche',tag:'Patient',f:()=>{fx({forme:4,vest:-2});return "Tu entends les violons à travers le mur toute la nuit. Tu dors très mal.";}}]},
{id:'ir_paddy',m:'irl',once:1,w:2,cat:'club',t:()=>"Saint-Patrick : le club veut un char pour la parade, et il te faut un costume. Le manager a prévu un entraînement à 9 h le lendemain.",c:[
 {l:'Te déguiser en saint Patrick',tag:'Panache',f:()=>{fx({cha:3,rep:2,forme:-5});return "Barbe en coton, crosse en carton. Tu fais la une du journal local. L'entraînement du lendemain est pénible.";}},
 {l:'Conduire le tracteur du char',tag:'Collectif',f:()=>{fx({vest:4});return "Tu roules à 4 km/h pendant trois heures. Le club gagne le prix du meilleur char.";}},
 {l:'Rester à la maison',tag:'Sobre',f:()=>{fx({forme:3,vest:-2});return "Tu regardes la parade à la télé. Tu vois tes coéquipiers danser sur le char. Regrets.";}}]},
{id:'ir_mass',m:'irl',once:1,w:2,cat:'life',t:()=>"Le curé te demande de faire la lecture à la messe du dimanche de la finale. Toute la paroisse sera là.",c:[
 {l:'Accepter, voix grave',tag:'Patron',f:()=>{fx({cha:3,vie:3});return "Tu lis sans trembler. Le curé ajoute une prière pour l'équipe. Et une contre l'arbitre.";}},
 {l:'Proposer ta grand-mère à ta place',tag:'Ruse',f:()=>{fx({vie:4});return "Elle lit trois fois plus lentement et en profite pour citer tes statistiques.";}},
 {l:'Décliner : concentration totale',tag:'Sobre',f:()=>{fx({men:1});return "Le curé comprend. Il te bénit quand même à la sortie, discrètement.";}}]},
{id:'ir_croke',m:'irl',once:1,w:3,cat:'match',when:()=>S.selected&&S.age>=19,t:()=>"Premier match à Croke Park. Le tunnel, la clameur, 60 000 personnes. Tes jambes tremblent.",c:[
 {l:'Lever les yeux et tout savourer',tag:'Panache',f:()=>{if(ch(0.5,'Panache')){fx({rep:3,moral:6});return "Tu prends tout. Premier ballon, premier point. Tu racontes ce moment depuis.";}fx({moral:-3});return "Tu as tellement regardé les tribunes que tu as raté ton premier ballon.";}},
 {l:'Garder la tête baissée, routine',tag:'Sang-froid',f:()=>{fx({men:3});return "Lacets, respiration, premier contact. Le stade disparaît. Match solide.";}},
 {l:'Faire rire tes coéquipiers dans le tunnel',tag:'Collectif',f:()=>{fx({vest:4,cha:1});return "Une blague nulle, mais tout le monde respire. Le manager t'a vu et sourit.";}}]},
{id:'ir_j1',m:'irl',once:1,w:2,cat:'life',when:()=>S.age>=19&&S.age<=24,t:()=>"Un club de Chicago te paie le billet pour un été en J1 : boulot dans un bar le jour, matchs le week-end. Ton club, lui, joue le championnat.",c:[
 {l:'Partir à Chicago',tag:'Audacieux',f:()=>{S.flags.j1=S.year;fx({cha:3,vie:3,coach:-5,vest:-3});return "Gaelic Park, chaleur écrasante, hot-dogs à la mi-temps. Tu reviens avec un accent bizarre.";}},
 {l:'Rester pour ton club',tag:'Collectif',f:()=>{fx({vest:5,coach:3});return "Tu passes l'été à la maison. Ton club t'en est reconnaissant. Tes potes t'envoient des photos du lac Michigan.";}},
 {l:'Partir un mois seulement',tag:'Malin',f:()=>{fx({cha:1,coach:-2});return "Juste assez pour un match à Gaelic Park et un coup de soleil historique.";}}]},
{id:'ir_bull',m:'irl',w:2,cat:'match',when:()=>['att','mid'].includes(grp()),t:()=>`${irn(4)}, l'arrière le plus redouté du comté voisin, te glisse avant le lancer : « Ta mère m'a dit de pas te faire mal. Je vais la décevoir. »`,c:[
 {l:'Lui répondre sur ta mère',tag:'Vice',f:()=>{if(ch(0.4,'Vice')){fx({cha:2,rep:1});return "Il éclate de rire. Puis il te plaque. Mais en riant.";}fx({forme:-7,discipline:-2});return "Mauvaise idée. Tu passes l'après-midi à la recherche de tes dents.";}},
 {l:'Répondre balle en main',tag:'Sang-froid',f:()=>{if(ch(0.45+S.tec/300,'Sang-froid')){S.st.clP+=2;fx({rep:3});return "Deux points sous son nez. Il te serre la main à la fin : « Fair play. »";}fx({moral:-3});return "Il te mange tout l'après-midi. Ta mère est déçue. Pas de lui.";}},
 {l:'Te placer loin de lui',tag:'Malin',f:()=>{fx({men:2});return "Tu joues sur l'autre aile. Il passe le match à te chercher.";}}]},
{id:'ir_ref',m:'irl',w:2,cat:'match',slot:'b',t:()=>`L'arbitre ${IRN[2]} n'a rien sifflé depuis 40 minutes. Le jeu ressemble de plus en plus à une bagarre de mariage.`,c:[
 {l:'Jouer plus dur, puisque tout passe',tag:'Vice',f:()=>{if(chance(0.5)){fx({phy:1,rep:1});return 'Tu rends coup pour coup. Personne ne dit rien.';}fx({discipline:-4});return "Évidemment, la seule faute qu'il siffle de l'après-midi, c'est la tienne. Carton noir.";}},
 {l:'Jouer vite pour éviter les contacts',tag:'Malin',f:()=>{if(ch(0.5,'Malin')){S.cur.lb=(S.cur.lb||0)+1;return 'Tu ne gardes jamais le ballon plus d\'une seconde. Ils ne te touchent pas.';}fx({forme:-4});return 'Ils te touchent quand même. Souvent.';}},
 {l:'Aller lui parler calmement',tag:'Patron',f:()=>{fx({cha:2});return "Il hoche la tête. Il siffle enfin une faute. Contre toi, pour la forme.";}}]},
{id:'ir_glasses',m:'irl',once:1,w:2,cat:'prep',when:()=>S.age>=24,t:()=>"L'opticien est formel : tu ne vois pas bien de loin. Ça expliquerait tes wides.",c:[
 {l:'Passer aux lentilles',tag:'Patient',f:()=>{fx({tec:3});return "Tu découvres que les poteaux sont plus fins que tu ne le pensais. Ton taux de réussite grimpe.";}},
 {l:'Jouer avec des lunettes de sport',tag:'Panache',f:()=>{fx({tec:2,cha:2});return "Tes lunettes deviennent ta marque de fabrique. Les gamins du club en portent sans en avoir besoin.";}},
 {l:'Nier : tu vois très bien',tag:'Risqué',f:()=>{fx({moral:-2});return "Tu salues un poteau en pensant que c'est le manager. Tout le monde a vu.";}}]},
{id:'ir_poster',m:'irl',once:1,w:2,cat:'media',when:()=>S.age>=20,t:()=>"Le pub du village, Ma Kelly's, veut mettre ta tête sur une affiche géante : « Ici, on boit comme notre numéro 11 ».",c:[
 {l:'Accepter : bières gratuites à vie',tag:'Panache',f:()=>{fx({rep:2,forme:-4,discipline:-2});return "Les bières gratuites, c'est un piège très bien conçu.";}},
 {l:'Négocier pour que ce soit pour le club',tag:'Collectif',f:()=>{fx({vest:4,cha:1});return "Ma Kelly's finance les maillots des U12. Ton visage sourit au-dessus du comptoir.";}},
 {l:'Refuser',tag:'Sobre',f:()=>{fx({discipline:2});return "Ils mettent le gardien à ta place. Il ne s'en remet pas.";}}]},
{id:'ir_wedding',m:'irl',once:1,w:2,cat:'life',t:()=>"Le mariage de ta sœur tombe le jour d'un match de ligue. Elle a déjà réservé l'orchestre.",c:[
 {l:'Aller au mariage',tag:'Collectif',f:()=>{fx({vie:8,coach:-4});return "Tu danses le « Siege of Ennis » avec ta tante. Le manager t'envoie le score par SMS : défaite.";}},
 {l:'Jouer, puis foncer au mariage',tag:'Sacrifice',f:()=>{fx({vie:3,forme:-5});return "Tu arrives au dessert, crampons à la main. Ta sœur te pardonne en voyant le score.";}},
 {l:'Manquer le mariage',tag:'Risqué',f:()=>{fx({vie:-12,moral:-4});return "Ta sœur ne t'adresse plus la parole jusqu'à Noël. Ta mère non plus.";}}]},
{id:'ir_selectors',m:'irl',once:1,w:2,cat:'club',when:()=>S.age>=18,t:()=>"Il y a trois sélectionneurs au club, et l'un d'eux est ton oncle. Les deux autres te soupçonnent de piston.",c:[
 {l:"Demander à ton oncle de s'écarter",tag:'Patron',f:()=>{fx({vest:4,coach:3});return "Il s'écarte. Tu gardes ta place, et personne ne peut plus rien dire.";}},
 {l:'Laisser dire, le terrain parlera',tag:'Sang-froid',f:()=>{if(chance(0.5)){fx({men:2});return 'Tu marques 0-07 au match suivant. Les rumeurs se taisent.';}fx({vest:-3});return 'Mauvais match. Les rumeurs redoublent.';}},
 {l:"Profiter de l'oncle",tag:'Vice',f:()=>{fx({vest:-6,coach:2});return "Tu joues tous les matchs. Personne ne te passe le ballon.";}}]},
{id:'ir_radio',m:'irl',w:2,cat:'media',slot:'b',t:()=>"La radio locale t'appelle en direct avant le match : « Alors, comment tu sens les choses ? »",c:[
 {l:'Les clichés : « on prend match par match »',tag:'Sobre',f:()=>{fx({});return "Réponse parfaite. Personne ne s'en souviendra, et c'est exactement le but.";}},
 {l:"Une petite pique à l'adversaire",tag:'Bluff',f:()=>{if(ch(0.4,'Bluff')){fx({cha:3,rep:2});return "Ta phrase fait rire tout le comté. Les adversaires, moins.";}S.cur.lb=(S.cur.lb||0)-1;return "Ta phrase est punaisée dans leur vestiaire. Ils jouent comme des lions.";}},
 {l:'Saluer toute ta famille, un par un',tag:'Collectif',f:()=>{fx({vie:4});return "Tu cites 23 prénoms. Le présentateur coupe la ligne au 24e.";}}]},
{id:'ir_socks',m:'irl',once:1,w:2,cat:'easter',slot:'b',t:()=>"Ta mère est persuadée que tu as gagné grâce à tes chaussettes. Elle refuse de les laver jusqu'à la fin du championnat.",c:[
 {l:'Respecter la superstition',tag:'Patient',f:()=>{fx({moral:4,vest:-2});return "Le vestiaire te demande de te changer dans le couloir. Mais vous gagnez.";}},
 {l:'Les laver en cachette',tag:'Ruse',f:()=>{if(chance(0.5)){fx({moral:-1});return "Défaite le dimanche suivant. Ta mère sait. Ta mère sait toujours.";}return "Victoire. Tu ne lui diras jamais.";}},
 {l:'Acheter dix paires identiques',tag:'Malin',f:()=>{fx({moral:2});return "Problème résolu. Ta mère a quand même l'air de soupçonner quelque chose.";}}]},
{id:'ir_scor',m:'irl',once:1,w:2,cat:'club',t:()=>"Le club t'inscrit au Scór, le concours de talents de la GAA. Catégorie : chant traditionnel, ou set dancing.",c:[
 {l:'Chanter « The Rose of Tralee »',tag:'Panache',f:()=>{if(ch(0.4,'Panache')){fx({cha:4,rep:2});return "Premier prix du comté ! Le jury pleure, ta grand-mère aussi.";}fx({cha:1});return "Tu chantes faux, mais avec tellement de conviction que le public t'adore.";}},
 {l:'Set dancing avec trois coéquipiers',tag:'Collectif',f:()=>{fx({vest:5,phy:1});return "Quatre gaillards en chaussures de ville qui dansent un « Clare set ». Inoubliable.";}},
 {l:'Te cacher le jour de la finale',tag:'Ruse',f:()=>{fx({vest:-2});return "On te retrouve dans le vestiaire, en train de faire semblant de gonfler des ballons.";}}]},
{id:'ir_tailteann',m:'irl',once:1,w:2,cat:'club',when:()=>S.selected&&tier(county())<=2,t:()=>"Le comté est relégué en Tailteann Cup, la « petite » compétition. Des joueurs parlent de boycott.",c:[
 {l:'Jouer à fond, c\'est un trophée',tag:'Collectif',f:()=>{fx({vest:4,men:2});return "Tu convaincs le groupe. Croke Park reste au bout du chemin, même par la petite porte.";}},
 {l:'Soutenir le boycott',tag:'Risqué',f:()=>{fx({coach:-8,vest:3});return "Le comté joue avec les U20. Tu deviens persona non grata au County Board.";}},
 {l:'Prendre une saison sabbatique',tag:'Sobre',f:()=>{fx({forme:6,coach:-3});return "Tu vas pêcher. Tu ne regrettes rien. Enfin, presque.";}}]},
{id:'ir_lambing',m:'irl',once:1,w:2,cat:'life',t:()=>"Ton voisin fermier t'appelle à 23 h : une brebis met bas et il est seul. Tu joues demain à 14 h.",c:[
 {l:'Y aller, bottes aux pieds',tag:'Sacrifice',f:()=>{fx({vie:4,forme:-6});return "Deux agneaux, dont un qu'il appelle comme toi. Tu joues le lendemain avec l'odeur de la grange.";}},
 {l:'Lui envoyer ton petit frère',tag:'Malin',f:()=>{fx({vie:1});return "Ton petit frère revient traumatisé et végétarien.";}},
 {l:'Dormir',tag:'Sobre',f:()=>{fx({forme:3,vie:-3});return "Il s'en sort seul. Il t'en parlera pendant dix ans.";}}]},
{id:'ir_breakfast',m:'irl',once:1,w:2,cat:'prep',t:()=>"Le nouveau préparateur interdit le full Irish breakfast les jours de match. Le vestiaire est au bord de la mutinerie.",c:[
 {l:'Montrer l\'exemple : porridge',tag:'Sobre',f:()=>{fx({forme:5,vest:-2});return "Tu manges ton porridge sous les regards de traître. Tu cours plus vite qu'eux.";}},
 {l:'Mener la révolte du boudin noir',tag:'Patron',f:()=>{fx({vest:6,forme:-3,coach:-3});return "Compromis historique : pudding autorisé, mais pas les haricots.";}},
 {l:'Manger en cachette dans la voiture',tag:'Ruse',f:()=>{if(chance(0.6))return "Personne ne voit rien. Ta voiture sent le bacon pour toujours.";fx({coach:-5});return "Le préparateur toque à ta vitre. Tu as du ketchup sur le menton.";}}]},
{id:'ir_gaeilge',m:'irl',once:1,w:2,cat:'life',t:()=>"La Gaelscoil du coin t'invite à parler aux enfants. En irlandais. Ton irlandais date de l'école.",c:[
 {l:'Te lancer quand même',tag:'Audacieux',f:()=>{fx({cha:3,rep:1});return "Tu mélanges trois temps et deux dialectes. Les enfants rient, puis t'apprennent les mots manquants.";}},
 {l:'Préparer ton discours avec ta grand-mère',tag:'Patient',f:()=>{fx({cha:2,vie:3});return "Elle te fait répéter quinze fois. Discours impeccable. Elle est assise au premier rang.";}},
 {l:'Parler en anglais avec un « Dia dhuit » au début',tag:'Sobre',f:()=>{return "Les enfants sont polis. La directrice un peu moins.";}}]},
{id:'ir_sundaygame',m:'irl',w:2,cat:'media',when:()=>S.selected,t:()=>"Sur The Sunday Game, un consultant passe trois minutes à décortiquer ton erreur de la semaine. Au ralenti. Trois fois.",c:[
 {l:'Répondre à la prochaine conférence de presse',tag:'Bluff',f:()=>{if(ch(0.4,'Bluff')){fx({cha:3});return "Ta réponse est drôle et cinglante. Tout le pays rit.";}fx({rep:-2});return "Ta réponse tombe à plat. Il en reparle la semaine suivante.";}},
 {l:'Revoir la séquence et travailler',tag:'Patient',f:()=>{fx({men:2,tec:1});return "Il avait raison. Tu ne le diras jamais à personne.";}},
 {l:'Ne plus jamais regarder l\'émission',tag:'Sobre',f:()=>{fx({moral:2});return "Ta mère, elle, regarde. Et elle te fait un résumé.";}}]},
{id:'ir_fine',m:'irl',once:1,w:2,cat:'club',when:()=>S.selected&&S.age>=19,t:()=>"Le County Board inflige une amende à l'équipe pour une soirée trop arrosée après la victoire. On cherche les coupables.",c:[
 {l:'Assumer pour le groupe',tag:'Sacrifice',f:()=>{fx({vest:7,coach:-3});return "Tu paies ta part et celle des plus jeunes. Le vestiaire ne l'oubliera pas.";}},
 {l:'Dénoncer les meneurs',tag:'Vice',f:()=>{fx({vest:-8,coach:4});return "Le manager apprécie. Le vestiaire, nettement moins.";}},
 {l:'Organiser un loto pour payer l\'amende',tag:'Malin',f:()=>{fx({vest:4,cha:2});return "Le loto rapporte le double de l'amende. Le surplus part dans une nouvelle soirée.";}}]},
{id:'ir_tickets',m:'irl',once:1,w:3,cat:'life',when:()=>S.selected,t:()=>"Le comté est en finale. Tout le village, toute ta famille et des gens que tu n'as jamais vus te demandent des places.",c:[
 {l:'Te ruiner pour tout le monde',tag:'Collectif',f:()=>{fx({vie:5,boulot:-5});return "Tu achètes 42 places. Ton cousin au troisième degré les revend. Tu le sauras.";}},
 {l:'Couper ton téléphone',tag:'Sobre',f:()=>{fx({men:2,vie:-3});return "Concentration totale. Ta tante ne t'invitera plus au réveillon.";}},
 {l:'Faire un tirage au sort familial',tag:'Malin',f:()=>{fx({cha:2});return "Ta grand-mère gagne. Elle soupçonne quand même une arnaque.";}}]},
{id:'ir_darkness',m:'irl',once:1,w:2,cat:'life',t:()=>"Le club organise une marche solidaire à 4 h du matin, de la nuit jusqu'au lever du soleil, pour une association locale.",c:[
 {l:'Marcher avec tout le club',tag:'Collectif',f:()=>{fx({vest:5,vie:4,forme:-2});return "Le soleil se lève sur la baie. Personne ne parle. Tout le monde s'en souviendra.";}},
 {l:'Faire un don et dormir',tag:'Sobre',f:()=>{fx({forme:2});return "Le don est apprécié. Tu vois les photos du lever de soleil. C'était beau.";}},
 {l:'Courir le parcours en tête',tag:'Panache',f:()=>{fx({phy:1,rep:1,vest:-1});return "Ce n'était pas une course. On te le fait remarquer, gentiment.";}}]},
{id:'ir_nickname',m:'irl',once:1,w:2,cat:'club',t:()=>"Le vestiaire t'a trouvé un surnom. Il est horrible. Il fait référence à ta première coupe de cheveux.",c:[
 {l:"L'accepter avec le sourire",tag:'Collectif',f:()=>{fx({vest:5});return "Le surnom te suit jusqu'à ton mariage. Le curé l'utilise pendant la cérémonie.";}},
 {l:'Trouver pire pour chacun d\'eux',tag:'Bluff',f:()=>{if(ch(0.5,'Bluff')){fx({cha:3,vest:3});return "Tes surnoms sont meilleurs. Le vestiaire capitule.";}fx({vest:-2});return "La guerre des surnoms tourne mal. Le tien empire.";}},
 {l:'Faire semblant de ne pas entendre',tag:'Sobre',f:()=>{return "Ils crient plus fort. Le surnom gagne en popularité.";}}]},
{id:'ir_frees',m:'irl',once:1,w:3,cat:'club',when:()=>['att','mid'].includes(grp())&&S.age>=20,t:()=>`${irn(6)}, le tireur de coups francs du club depuis douze ans, rate trois frees d'affilée. Le manager te regarde.`,c:[
 {l:'Prendre le ballon',tag:'Audacieux',f:()=>{S.flags.frees=S.year;if(ch(0.4+S.tec/250,'Audacieux')){fx({tec:2,rep:3});return "Trois sur trois. Tu es le nouveau tireur. L'ancien te tape dans le dos, la mâchoire serrée.";}fx({moral:-4});return "Tu rates le premier. L'ancien reprend le ballon sans un mot.";}},
 {l:"Lui laisser le temps de retrouver la mire",tag:'Collectif',f:()=>{fx({vest:4});return "Il en met deux sur les deux suivants. Il te remercie après le match.";}},
 {l:'Proposer de les tirer à tour de rôle',tag:'Malin',f:()=>{fx({vest:2,tec:1});return "Compromis inédit. Ça marche, bizarrement.";}}]},
{id:'ir_physio',m:'irl',once:1,w:2,cat:'prep',when:()=>S.age>=22,t:()=>"Ton dos te fait souffrir. Le médecin du comté propose trois semaines de repos. Bernie, la rebouteuse du village, dit qu'elle règle ça en cinq minutes.",c:[
 {l:'Aller voir Bernie',tag:'Risqué',f:()=>{if(chance(0.55)){fx({forme:6,moral:3});return "Un craquement, un cri, une tasse de thé. Tu joues le dimanche, frais comme un gardon.";}fx({forme:-10});return "Un craquement, un cri, et trois semaines de repos quand même. Plus une.";}},
 {l:'Suivre le médecin',tag:'Patient',f:()=>{fx({forme:4,coach:-1});return "Trois semaines sur le banc. Le dos va mieux. Ton moral, moins.";}},
 {l:'Faire les deux',tag:'Malin',f:()=>{fx({forme:3});return "Personne ne sait lequel des deux a marché. Bernie, elle, en est sûre.";}}]},
{id:'ir_ploughing',m:'irl',once:1,w:2,cat:'media',when:()=>S.age>=20,t:()=>"Un sponsor t'envoie au championnat national de labour pour une journée de dédicaces. 100 000 personnes, de la boue jusqu'aux genoux.",c:[
 {l:'Y aller et tenter le concours de labour',tag:'Panache',f:()=>{fx({cha:3,rep:2,boulot:3});return "Ton sillon est aussi droit qu'un tir de 45 mètres. Les fermiers t'adoptent.";}},
 {l:'Signer des autographes et rentrer',tag:'Sobre',f:()=>{fx({boulot:3});return "Tu signes 600 casquettes. Tu rentres avec de la boue jusqu'aux oreilles.";}},
 {l:'Envoyer un coéquipier à ta place',tag:'Ruse',f:()=>{fx({vest:-1,boulot:1});return "Il signe à ton nom pendant cinq heures. Personne ne s'en rend compte.";}}]},
{id:'ir_fermanagh',m:'irl',w:2,cat:'match',slot:'b',when:()=>S.selected,t:()=>"Match de ligue en février, sous la neige fondue, sur un terrain qui ressemble à une rizière. Le manager veut un match « honnête ».",c:[
 {l:'Se jeter sur chaque ballon',tag:'Sacrifice',f:()=>{fx({phy:1,vest:3,forme:-5});return "Tu finis couvert·e de boue, méconnaissable. Le manager te désigne homme du match. Enfin, il croit que c'est toi.";}},
 {l:'Jouer simple, ne pas se blesser',tag:'Sobre',f:()=>{fx({forme:2});return "Match nul 0-04 à 0-04. Un classique de février.";}},
 {l:'Tenter le solo dans la flaque',tag:'Panache',f:()=>{if(chance(0.35)){fx({rep:2,cha:2});return "Le ballon flotte, tu le suis, tu marques. Image de l'année.";}fx({moral:-2});return "Le ballon reste coincé dans la flaque. Toi aussi.";}}]},
{id:'ir_twin',m:'irl',once:1,w:2,cat:'easter',when:()=>S.age>=18,t:()=>"Ta ville est jumelée avec une ville bretonne. Un club de là-bas vient jouer un amical, et ils ont apporté du cidre.",c:[
 {l:"Les recevoir comme des rois",tag:'Collectif',f:()=>{fx({vest:3,cha:2});return "Match amical, chants mélangés, échange de maillots. Tu reçois une invitation pour un fest-noz.";}},
 {l:'Leur montrer le vrai football gaélique',tag:'Vice',f:()=>{fx({rep:1});return "Victoire 4-18 à 0-06. Ils prennent des notes. Méfiance : ils reviendront.";}},
 {l:'Échanger des recettes de crêpes contre des recettes de soda bread',tag:'Panache',f:()=>{fx({vie:3,cha:2});return "Le livre de recettes franco-irlandais du club devient un best-seller local.";}}]},
{id:'ir_bus',m:'irl',once:1,w:2,cat:'club',t:()=>"Le car du club tombe en panne sur la N17, à 80 km du match.",c:[
 {l:'Faire du stop en maillot',tag:'Audacieux',f:()=>{fx({cha:2,vest:3});return "Un fermier vous prend à six dans sa remorque. Arrivée triomphale entre deux bottes de foin.";}},
 {l:'Appeler toutes les mères du club',tag:'Collectif',f:()=>{fx({vest:4});return "Douze voitures arrivent en vingt minutes. Il y a des sandwiches.";}},
 {l:'Déclarer forfait',tag:'Sobre',f:()=>{fx({coach:-4,vest:-3});return "Le comité est furieux. Le car repart tout seul une heure plus tard.";}}]},
{id:'ir_minors',m:'irl',once:1,w:2,cat:'club',when:()=>S.age>=28,t:()=>"Le club te demande d'entraîner les minors, les moins de 17 ans. Ils sont bruyants, talentueux, et ils ne t'écoutent pas.",c:[
 {l:'Accepter et être exigeant·e',tag:'Patron',f:()=>{fx({cha:4,forme:-3});return "Trois ans plus tard, deux d'entre eux jouent en senior avec toi.";}},
 {l:'Accepter et les faire rire',tag:'Collectif',f:()=>{fx({cha:3,vest:3});return "Ils t'adorent. Ils perdent tous leurs matchs, mais ils t'adorent.";}},
 {l:'Refuser',tag:'Sobre',f:()=>{fx({forme:2});return "Le club trouve quelqu'un d'autre. Ton ancien coach, 74 ans.";}}]},
{id:'ir_rival_county',m:'irl',w:2,cat:'match',when:()=>S.selected,t:()=>"Derby contre le comté voisin. Leurs supporters t'accueillent avec une banderole sur ta coupe de cheveux, et lancent des sandwiches sur le terrain.",c:[
 {l:'Manger un sandwich devant eux',tag:'Panache',f:()=>{if(chance(0.5)){fx({cha:3,rep:2});return "Jambon-moutarde. Le stade explose de rire, même les leurs.";}fx({discipline:-2});return "L'arbitre te donne un jaune pour comportement antisportif. Le sandwich était bon.";}},
 {l:'Faire taire le stade',tag:'Risqué',f:()=>{if(ch(0.4,'Risqué')){S.cur.lb=(S.cur.lb||0)+2;fx({rep:3});return "Goal à la 68e. Silence de mort dans leur tribune.";}return "Ils chantent encore plus fort. Défaite d'un point.";}},
 {l:'Ignorer, rester concentré·e',tag:'Sang-froid',f:()=>{fx({men:2});return "Match propre. Tu ramasses un sandwich en partant, pour la route.";}}]},
{id:'ir_kerry',m:'irl',once:1,w:2,cat:'easter',when:()=>S.age>=20,t:()=>"En vacances dans le Kerry, des locaux te parient une pinte que tu ne marques pas un point depuis la plage, contre le vent.",c:[
 {l:'Relever le défi',tag:'Audacieux',f:()=>{if(ch(0.4+S.tec/300,'Audacieux')){fx({rep:2,cha:2});return "Entre les deux piquets de parasol. Le Kerry t'offre une pinte, et un respect éternel.";}fx({moral:-2});return "Le ballon finit dans l'Atlantique. Il est peut-être en Bretagne aujourd'hui.";}},
 {l:'Décliner : on ne défie pas le Kerry',tag:'Sobre',f:()=>{return "Sage décision. Le vieux du comptoir hoche la tête : « Bien. »";}},
 {l:'Parier double ou rien',tag:'Risqué',f:()=>{if(chance(0.35)){fx({cha:3,rep:2});return "Deux sur deux. Les locaux appellent leurs cousins pour voir ça.";}fx({moral:-3,boulot:-1});return "Tu paies une tournée à tout le pub. Ils étaient nombreux.";}}]},
{id:'ir_hurling',m:'irl',once:1,w:2,cat:'prep',when:()=>S.age<=24,t:()=>"Ton cousin veut absolument que tu essaies le hurling. « Ça t'apprendra les réflexes », dit-il en te tendant un casque.",c:[
 {l:'Essayer',tag:'Audacieux',f:()=>{if(chance(0.6)){fx({men:2,phy:1});return "Tes réflexes s'améliorent. Tes doigts, moins.";}fx({forme:-6});return "Un sliotar dans le tibia. Tu comprends pourquoi ils portent des casques.";}},
 {l:'Refuser, chacun son sport',tag:'Sobre',f:()=>{return "Ton cousin te traite de lâche. Tu le traites de bûcheron.";}},
 {l:'Juste regarder un match',tag:'Patient',f:()=>{fx({men:1});return "Tu passes l'après-midi bouche bée. C'est de la folie organisée.";}}]}
];
const ARCSIRL=[
 {id:'ir_j1b',m:'irl',once:1,w:3,cat:'life',arc:()=>`l'été à Chicago (${S.flags.j1})`,when:()=>S.flags.j1&&S.year>=S.flags.j1+2,t:()=>"Le club de Chicago t'écrit : ils jouent la finale nord-américaine et veulent te faire revenir pour un week-end, tous frais payés.",c:[
  {l:'Prendre l\'avion',tag:'Audacieux',f:()=>{fx({rep:3,forme:-5,coach:-3});return chance(0.5)?"Victoire ! Tu rentres avec une bague de champion énorme et un décalage horaire terrible.":"Défaite en finale, mais trois soirées mémorables dans le South Side.";}},
  {l:'Rester : ton club joue aussi',tag:'Collectif',f:()=>{fx({vest:4});return "Tu suis le match en direct à 2 h du matin. Ils gagnent. Sans toi.";}}]},
 {id:'ir_freesb',m:'irl',once:1,w:3,cat:'match',arc:()=>`les coups francs (${S.flags.frees})`,when:()=>S.flags.frees&&S.year>=S.flags.frees+1&&S.selected,t:()=>"Dernière minute d'un match de championnat. Un point d'écart. Free à 40 mètres, angle fermé. Le stade retient son souffle. C'est ton ballon, maintenant.",c:[
  {l:'Ta routine, comme toujours',tag:'Sang-froid',f:()=>{if(ch(0.5+S.tec/400,'Sang-froid')){fx({rep:5,moral:6});C.hl.push('🎯 Free décisif à la dernière minute !');return "Entre les poteaux. Tu restes immobile, bras levés. Prolongations.";}fx({moral:-6});return "Wide. Tu entendras ce silence toute ta vie.";}},
  {l:'Le donner à quelqu\'un d\'autre',tag:'Collectif',f:()=>{fx({rep:-2});return "Ton coéquipier marque. Personne ne te reproche rien, mais tout le monde a vu.";}},
  {l:'Le jouer court pour surprendre',tag:'Ruse',f:()=>{if(chance(0.4)){fx({rep:3,cha:2});return "Tout le monde attendait la frappe. Passe courte, point facile. Génie.";}fx({moral:-4});return "Personne n'avait compris, même pas ton équipe.";}}]}
];
GOSSIP.irl.push(
 "Le terrain du club a été envahi par des moutons pendant la mi-temps. Ils ont mieux défendu que l'équipe.",
 "Le manager du comté voisin dit que ton style « manque de terre ». Personne ne sait ce que ça veut dire.",
 "Le club a enfin installé l'eau chaude. Une plaque commémorative a été posée.",
 "Ton ancien coach des U12 raconte à tout le pub qu'il t'a « tout appris ». Il t'a appris à lacer tes crampons.",
 "La finale de comté a été reportée à cause d'un enterrement. Tout le monde était à l'enterrement, y compris l'arbitre.",
 "Un supporter a fait 400 km en tracteur pour voir la finale provinciale. Il est arrivé à la mi-temps.",
 "Le County Board a changé le sponsor des maillots. Le nouveau est un vendeur de silos.",
 "Les émigrés de Sydney regardent tes matchs à 4 h du matin dans un pub de Bondi. Ils ont un drapeau à ton nom.",
 "Ta tante a appelé la radio locale pour se plaindre de ton temps de jeu. Elle a parlé onze minutes.",
 "Le curé a remplacé le sermon par une analyse tactique du dernier match. Messe complète pour la première fois depuis 1987.",
 "Un journaliste national a confondu ton comté avec celui d'à côté. Une pétition circule.",
 "La buvette du club a vendu 900 tasses de thé en un après-midi. Record de la province.",
 "Un drone a filmé l'entraînement adverse. Le drone appartenait à ton oncle. Il nie tout.",
 "Le club a organisé une soirée karaoké. Le manager a chanté « Galway Girl » trois fois.",
 "Les U8 du club ont battu les U10 du club rival. Le village a fêté ça deux jours.",
 "Un cousin éloigné installé à Boston prétend être ton agent. Il a des cartes de visite.",
 "La GAA a introduit une nouvelle règle. Personne, y compris les arbitres, ne la comprend.",
 "Le comté a perdu un match de ligue à cause d'un brouillard si épais que le gardien a joué sans voir le ballon.",
 "Ta photo a été utilisée sans autorisation par un pub de Killarney. Ils t'ont envoyé un bon pour une pinte.",
 "La vache peinte aux couleurs du comté a eu un veau. Il s'appelle comme le capitaine.",
 "Le président du club a promis de se raser la moustache en cas de titre. La moustache a eu chaud.",
 "Un groupe de touristes américains a assisté à un match de club en pensant que c'était du rugby. Ils reviennent la semaine prochaine.",
 "Le club a reçu une subvention pour de nouveaux projecteurs. Ils éclairent surtout le parking du pub.",
 "La radio a passé ton but en boucle. Avec le commentaire de ta grand-mère par-dessus.",
 "Le Sunday Game a diffusé ton point de la semaine. Le replay est passé 14 fois dans le pub du village.",
 "Une équipe de London GAA a traversé la mer pour un amical. Ils ont perdu, mais ils ont gagné la soirée au pub.",
 "Le capitaine du comté rival a promis de « ne jamais te serrer la main ». Il l'a fait quand même, à la messe.",
 "Le club fête ses 125 ans. Le plus vieux membre se souvient de chaque match. Surtout des défaites contre les voisins.",
 "Un chien a traversé le terrain pendant un free décisif. Le tireur a raté. Le chien a été acclamé.",
 "Un fermier a prêté son champ pour un entraînement. Il demande en échange une photo dédicacée de toute l'équipe."
);

EVENTS.push(...EV4,...ARCS,...EV6,...ARCS6,...EV7,...ARCS7,...EV8,...EV9,...EVIRL);