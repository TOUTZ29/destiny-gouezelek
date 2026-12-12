/* ================= v8 : nouvelles anecdotes ================= */
NEWS.push(
 {id:'n_kerne',g:'any',t:"La Coupe des championnats de France a été volée par Kerne. Le club jure l'avoir seulement « empruntée pour la photo ». Elle a été aperçue à la fête des Brodeuses."},
 {id:'n_somin',g:'f',t:"Jérôme Somin, sélectionneur de la Bretagne féminine, a sillonné 14 terrains en un mois. Sa voiture sent le crampon mouillé."},
 {id:'n_goff',g:'f',t:"Les jumelles Le Goff, de Lorient, ont encore échangé leurs maillots à la mi-temps. L'arbitre a validé les deux buts sans rien voir."},
 {id:'n_garderie',g:'f',t:"Un club de D1 féminine ouvre une garderie au bord du terrain les jours de match. Trois enfants ont déjà appris le hand pass."},
 {id:'n_kervella',g:'f',t:"Rozenn Kervella, capitaine de Rennes, a joué un match entier avec un doigt cassé. Elle l'a appris le lendemain."}
);
const EV8=[
{id:'somin',m:'celt',once:1,w:3,cat:'sel',when:()=>S.gender==='f'&&S.age>=19&&!S.bz.selector,t:()=>"Jérôme Somin est nommé sélectionneur de l'équipe de Bretagne féminine. On le dit exigeant, méticuleux, et allergique aux excuses.",c:[
 {l:'Lui envoyer tes meilleures actions en vidéo',tag:'Bluff',f:()=>{S.bz.selector='Jérôme Somin';if(ch(0.55,'Bluff')){S.bz.sb+=7;return 'Il répond : « Vu. » Une seule syllabe, mais tout le monde dit que c\'est bon signe.';}S.bz.sb-=3;return '« Je préfère voir les joueuses sur le terrain. » Raté.';}},
 {l:'Le convaincre sur le terrain',tag:'Sang-froid',f:()=>{S.bz.selector='Jérôme Somin';S.bz.sb+=5;fx({men:1});return 'Il est venu voir ton match incognito, bonnet enfoncé. Tu l\'as repéré à son carnet.';}},
 {l:'Faire comme si de rien n\'était',tag:'Sobre',f:()=>{S.bz.selector='Jérôme Somin';return 'Tu continues ton chemin. Il finira bien par te remarquer.';}}]},
{id:'diwanfest',m:'celt',once:1,w:3,cat:'life',slot:'b',when:()=>S.age>=18,t:()=>"L'école bilingue t'appelle pour sa soirée de soutien : fest-noz et kig-ha-farz. On te demande de venir passer une tête. « Seulement 15 minutes », ils t'ont dit…",c:[
 {l:'Y aller 15 minutes',tag:'Sobre',f:()=>{if(chance(0.3)){fx({vie:3,cha:1});return 'Quinze minutes. Une photo, une bise, au revoir. Personne n\'y croit, mais c\'est vrai.';}fx({vie:5,cha:2,forme:-7});return 'Il est 2 h du matin. Tu as dansé trois an-dro, mangé deux assiettes de kig-ha-farz et tenu la buvette.';}},
 {l:'Y aller et animer la tombola',tag:'Panache',f:()=>{fx({cha:4,rep:2,forme:-5});return 'Tu fais gagner un jambon au directeur de l\'école. Standing ovation.';}},
 {l:'Envoyer un maillot signé',tag:'Patient',f:()=>{fx({rep:1,forme:2});return 'Le maillot part aux enchères pour 140 €. Tu dors tranquille.';}}]},
{id:'f_goff',m:'bzh',once:1,w:2,cat:'match',when:()=>S.gender==='f'&&notClub('Lorient')&&['def','gk','mid'].includes(grp()),t:()=>"Les jumelles Anna et Mona Le Goff, de Lorient, ont échangé leurs maillots à la mi-temps. Celle que tu marques depuis 35 minutes n'est plus la même. Ou si ?",c:[
 {l:'Prévenir l\'arbitre',tag:'Patron',f:()=>{if(ch(0.4,'Patron')){fx({cha:2});return 'L\'arbitre exige leurs licences. Elles avouent en rigolant. Carton jaune pour les deux.';}fx({moral:-2});return '« Prouvez-le. » Tu ne peux pas. Tu repars marquer l\'une ou l\'autre.';}},
 {l:'Marquer les deux, à tour de rôle',tag:'Sacrifice',f:()=>{if(ch(0.45,'Sacrifice')){fx({phy:1,rep:2});return 'Tu cours deux fois plus. Aucune des deux ne marque. Elles t\'invitent à leur anniversaire.';}fx({forme:-6});return 'Tu cours deux fois plus, elles marquent deux fois plus.';}},
 {l:'En rire et jouer',tag:'Sobre',f:()=>{fx({moral:2});return 'De toute façon, elles jouent aussi bien l\'une que l\'autre.';}}]},
{id:'f_kervella',m:'bzh',once:1,w:2,cat:'club',when:()=>S.gender==='f'&&S.age>=24,t:()=>"Rozenn Kervella, capitaine de Rennes, te propose de monter ensemble une section U15 féminine. Deux clubs, deux rivales, un même projet.",c:[
 {l:'Accepter, les rivalités attendront',tag:'Collectif',f:()=>{fx({cha:3,vie:2,forme:-3});return 'Trente gamines au premier entraînement. La moitié porte un maillot de Rennes, l\'autre le tien. Ça promet.';}},
 {l:'Accepter, mais dans ton club',tag:'Patron',f:()=>{if(ch(0.5,'Patron')){fx({cha:3,coach:3});return 'Elle accepte. La section s\'appellera comme ton club. Petite victoire.';}fx({moral:-2});return 'Elle refuse. Elle lance la section à Rennes, sans toi.';}},
 {l:'Décliner, pas le temps',tag:'Sobre',f:()=>{return 'Elle comprend. Elle te le rappellera à chaque match.';}}]},
{id:'f_tanguy',m:'bzh',once:1,w:2,cat:'media',when:()=>S.gender==='f'&&S.age>=19,t:()=>"Gwenola Tanguy, la buteuse des Touc'n'Bee, a promis dans Ouest-France de te « manger tout cru » au prochain match.",c:[
 {l:'Répondre dans le journal',tag:'Panache',f:()=>{if(ch(0.45,'Panache')){fx({cha:3,rep:2});return '« Je suis bretonne, je suis indigeste. » La réponse fait le tour des vestiaires.';}fx({rep:-2});return 'Ta réponse tombe à plat. Elle marque deux buts et te fait un signe de fourchette.';}},
 {l:'Répondre sur le terrain',tag:'Sang-froid',f:()=>{if(ch(0.5,'Sang-froid')){fx({men:2,rep:2});S.cur.lb=(S.cur.lb||0)+1;return 'Victoire, et Gwenola Tanguy ne voit pas le ballon.';}fx({moral:-3});return 'Elle t\'a mangée tout crue. Avec du beurre salé.';}},
 {l:'Lui envoyer une boîte de galettes',tag:'Malin',f:()=>{fx({vest:2,cha:2});return 'Elle poste la photo : « Elle m\'achète. Ça ne marchera pas. » Ça marche un peu.';}}]},
{id:'f_lebras',m:'celt',once:1,w:2,cat:'club',when:()=>S.gender==='f'&&S.age>=22,t:()=>"Ta coéquipière Katell Le Bras revient de congé maternité. Elle demande que le club installe une garderie au bord du terrain les jours de match. Le bureau hésite.",c:[
 {l:'La soutenir devant le bureau',tag:'Patron',f:()=>{fx({vest:6,cha:2});return 'La garderie ouvre le mois suivant. Le petit Malo dort pendant les mi-temps.';}},
 {l:'Organiser une cagnotte',tag:'Collectif',f:()=>{fx({vest:4,boulot:-1});return 'La cagnotte récolte 2 300 €. Le bureau n\'a plus d\'excuse.';}},
 {l:'Rester en dehors',tag:'Sobre',f:()=>{fx({vest:-3});return 'La garderie ouvre quand même. Katell te salue un peu plus froidement.';}}]},
{id:'f_paques',m:'celt',once:1,w:2,cat:'club',when:()=>S.gender==='f'&&S.age>=20,t:()=>"Soizic Quéré monte une équipe pour le tournoi international de Pâques à Dublin : douze joueuses, un minibus, trois jours. Elle compte sur toi.",c:[
 {l:'Faire partie du voyage',tag:'Audacieux',f:()=>{if(chance(0.5)){fx({rep:3,vest:4,forme:-4});return 'Victoire en finale contre un club de Cork ! Le minibus rentre en chantant jusqu\'à Roscoff.';}fx({vest:4,forme:-6});return 'Éliminées en demies, mais le pub à côté du stade se souviendra longtemps de vous.';}},
 {l:'Y aller comme coach',tag:'Patron',f:()=>{fx({cha:3,men:2});return 'Tu découvres le banc de touche. Tu cries beaucoup. Elles gagnent quand même.';}},
 {l:'Rester préparer la saison',tag:'Sobre',f:()=>{fx({forme:4});return 'Tu suis les résultats sur ton téléphone. Elles t\'envoient une photo depuis Temple Bar.';}}]}
];
