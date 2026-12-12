/* ============ Données Bretagne (gaelicbreizh.bzh, saisons 2024-2027) ============ */
const BZH_M=[
['Rennes A','Rennes','Roazhon / Rennes',1,86],['Nantes A','Nantes','Naoned / Nantes',1,84],['Lorient A','Lorient','An Oriant / Lorient',1,77],['Rennes B','Rennes','Roazhon / Rennes',1,73],
['Vannes A','Vannes','Gwened / Vannes',1,73],['Liffré A','Liffré','Liverieg / Liffré',1,71],['Brest A','Brest','Brest',1,69],['St-Coulomb','St-Coulomb','Sant-Kouloum / St-Coulomb',1,67],
['Kerne A','Kerne','Kemper / Quimper',2,63],['Nantes B','Nantes','Naoned / Nantes',2,59],['Rennes C','Rennes','Roazhon / Rennes',2,55],['Vannes B','Vannes','Gwened / Vannes',2,55],
['St-Brieuc-Liffré B','St-Brieuc','Sant-Brieg / St-Brieuc',2,53],['Lorient B','Lorient','An Oriant / Lorient',2,52],['Guérande','Guérande','Gwenrann / Guérande',2,49],['Rostrenen-Vannes C','Rostrenen','Rostrenenn / Rostrenen',2,46],
['Brest B','Brest','Brest',3,45],['Plouër-Redon','Plouër-Redon','Plouer / Redon',3,41],["C'hwibu Menez Are","Menez Are",'Sizun / Monts d\'Arrée',3,38],['Lorient C','Lorient','An Oriant / Lorient',3,37],['Kerne B-Rennes D','Kerne','Kemper / Quimper',3,35]];
const BZH_F=[
['Rennes A','Rennes','Roazhon / Rennes',1,82],['Vannes','Vannes','Gwened / Vannes',1,76],['Lorient','Lorient','An Oriant / Lorient',1,67],['Breizh-Izel','Breizh-Izel','Penn-ar-Bed / Finistère',1,62],
['Rennes B','Rennes','Roazhon / Rennes',1,60],['Nantes','Nantes','Naoned / Nantes',1,56],['Chouettes Gallèses','Chouettes Gallèses','Pays gallo',1,50],["Touc'n'Bee",'Touc\'n\'Bee','Haute-Bretagne',1,46]];
const EURO_A=[['Galice',78],['Pays-Bas',71],['France',69],['Allemagne',67],['Écosse',65],['Luxembourg',63],['Suisse',61],['Belgique',61],['Suède',59],['Jersey',57]];
const EURO_B=[['Galice B',60],['Pays-Bas B',56],['Allemagne B',54],['Luxembourg B',52],['Belgique B',52],['Suisse B',50],['Danemark',48],['Pologne',48]];
const WG=[['Australie',86],['États-Unis',83],['Canada',79],['Galice',79],['Nouvelle-Zélande',68],['Argentine',66],['Hong Kong',64],['Afrique du Sud',61]];

const NAMES={irl:{m:['Seán','Cian','Oisín','Darragh','Conor','Eoin','Ciarán','Pádraig','Ronan','Niall','Tadhg','Fionn','Diarmuid'],f:['Aoife','Niamh','Siobhán','Róisín','Orla','Ciara','Sinéad','Clodagh','Saoirse','Gráinne','Méabh'],s:['Murphy','Kelly','O\'Brien','Byrne','Ryan','Walsh','Doyle','Lynch','McCarthy','Gallagher','Fitzgerald','Quinn','Ó Dálaigh','Mac Giolla','Moriarty']},
bzh:{m:['Gwenaël','Erwan','Yann','Malo','Tanguy','Loïc','Gwendal','Riwal','Brieg','Youenn','Maël','Goulven','Per'],f:['Nolwenn','Maëlle','Gwenn','Soizic','Rozenn','Enora','Morgane','Azilis','Katell','Anaïg','Gwenola'],s:['Le Gall','Le Bihan','Kerdraon','Le Goff','Le Roux','Guivarc\'h','Le Bras','Quéré','Abgrall','Kervella','Le Meur','Prigent','Jaouen']}};

const POS=[
 {k:'gk',n:'Gardien',nf:'Gardienne',d:'Dernier rempart, maître des kick-outs. Responsable de tout, félicité·e pour rien.',pr:0.06,gr:0,as:-4,w:[.3,.2,.4,.1],grp:'gk'},
 {k:'fb',n:'Défenseur',nf:'Défenseuse',d:'Marquage serré, duels rugueux, regard qui fait peur.',pr:0.15,gr:0.01,as:-2,w:[.2,.45,.25,.1],grp:'def'},
 {k:'hb',n:'Milieu défensif',d:'Relances et courses folles vers l\'avant.',pr:0.5,gr:0.04,as:0,w:[.3,.35,.25,.1],grp:'def',grp2:'mid'},
 {k:'mf',n:'Milieu',d:'Ballons aériens, poumons infinis.',pr:1.0,gr:0.06,as:1,w:[.3,.35,.25,.1],grp:'mid',grp2:'att'},
 {k:'hf',n:'Milieu offensif',d:'Créateur·rice, distribue le jeu comme des crêpes.',pr:1.8,gr:0.1,as:1,w:[.45,.2,.25,.1],grp:'att',grp2:'mid'},
 {k:'ff',n:'Attaquant',nf:'Attaquante',d:'Finisseur·se, la cible des supporters (dans les deux sens).',pr:2.8,gr:0.25,as:2,w:[.5,.2,.2,.1],grp:'att'}];
const ADO=[
 {k:'farm',n:'Ferme familiale',d:'Traite à 6h, entraînement à 19h, sieste jamais.',fx:{phy:8,discipline:8}},
 {k:'legend',n:'Enfant d\'une légende du club',d:'Le nom ouvre des portes… et tout le monde compare.',fx:{rep:12,cha:5,discipline:-2}},
 {k:'books',n:'Premier·e de la classe',d:'Le terrain après les devoirs. Et les devoirs après le terrain.',fx:{boulot:15,men:6,tec:-3}},
 {k:'party',n:'Le·la fêtard·e du village',d:'Talent brut, réveils difficiles, légende du comptoir.',fx:{tec:4,discipline:-12,vest:10,cha:4}},
 {k:'multi',n:'Multisport',d:'Hurling, foot, athlé, gouren : un couteau suisse.',fx:{tec:3,phy:5}},
 {k:'musician',n:'Musicien·ne de fest-noz / session',d:'Bombarde le samedi soir, crampons le dimanche matin.',fx:{vie:8,cha:6,discipline:-3}}];
const MENTOR=[
 {k:'coach',n:'Le coach du lycée',d:'Exigeant, tactique, sifflet greffé.',fx:{men:4,discipline:4,coach:5}},
 {k:'old',n:'Le vieux sage du club',d:'A tout vu, connaît tout le monde, raconte tout deux fois.',fx:{rep:6,vest:6}},
 {k:'parents',n:'Tes parents',d:'Toujours au bord du terrain, qu\'il pleuve ou qu\'il pleuve.',fx:{vie:10,moral:6}},
 {k:'sc',n:'Un préparateur physique',d:'GPS, data, récupération, aucun humour.',fx:{phy:6,forme:8}},
 {k:'diwan',n:'Les potes de Diwan',d:'Bande soudée depuis la maternelle, en breton dans le texte. Toujours partants pour un fest-noz.',fx:{cha:5,vest:6,vie:4}},
 {k:'gran',n:'Ta grand-mère',d:'N\'a jamais raté un match. Insulte l\'arbitre en breton / en irlandais.',fx:{vie:6,cha:4,moral:4}}];
const JOBS=[
 {k:'teach',n:'Prof',d:'Vacances d\'été parfaites pour le championnat.',fx:{boulot:8,vie:6},tr:0.8},
 {k:'farmer',n:'Agriculteur',nf:'Agricultrice',d:'Costaud·e, mais les vêlages tombent toujours un jour de match.',fx:{phy:5,boulot:4},tr:0},
 {k:'physio',n:'Kiné',d:'Tu soignes les autres… et toi-même.',fx:{forme:6,boulot:8},tr:0.3,heal:1},
 {k:'bank',n:'Banque / Commercial',nf:'Banque / Commerciale',d:'Bon salaire, peu de temps, beaucoup de mutations.',fx:{boulot:16,vie:-3},tr:-0.8,mobile:1},
 {k:'student',n:'Études longues',d:'Fac, nuits courtes, pâtes au beurre.',fx:{boulot:4,men:3},tr:0.8},
 {k:'artist',n:'Artiste',d:'Concerts, expos, résidences… souvent le week-end, comme les matchs. Aïe.',fx:{cha:5,vie:6},tr:-0.3,mobile:1},
 {k:'nurse',n:'Infirmier·e',d:'Gardes de nuit, nerfs d\'acier, mutations possibles.',fx:{boulot:7,men:3},tr:-0.2,mobile:1},
 {k:'barman',n:'Serveur au Westport Inn',nf:'Serveuse au Westport Inn',d:'Le pub irlandais des bords de Vilaine.',fx:{vest:4},tr:-0.2,hidden:1}];
const TEMPS={
 fire:{n:'Feu',e:'🔥',d:'Tout tenter, dès le premier ballon',carry:['Risqué','Audacieux','Panache'],cost:['Patient','Sang-froid','Sobre']},
 ice:{n:'Glace',e:'🧊',d:'Attendre ton moment, sans trembler',carry:['Patient','Sang-froid','Sobre'],cost:['Risqué','Audacieux','Panache']},
 lead:{n:'Meneur·se',e:'📣',d:'Parler, organiser, porter les autres',carry:['Collectif','Patron','Sacrifice'],cost:['Ruse','Vice','Bluff']},
 sly:{n:'Malin·e',e:'🦊',d:'Lire le jeu et piéger l\'adversaire',carry:['Ruse','Vice','Bluff'],cost:['Collectif','Patron','Sacrifice']}};
const TRAITS={
 fetard:{e:'🥂',n:'Fêtard·e',d:'Les nuits sont longues, les matins difficiles.'},
 bosseur:{e:'🔨',n:'Bourreau de travail',d:'Progresse plus vite.'},
 fragile:{e:'🩹',n:'Fragile',d:'Se blesse plus souvent.'},
 public:{e:'📣',n:'Chouchou du public',d:'La réputation monte toute seule.'},
 clutch:{e:'🧊',n:'Bête des finales',d:'Meilleur·e quand ça compte.'},
 bretonnant:{e:'🗣️',n:'Bretonnant·e',d:'Le vestiaire et la tribune t\'adorent.'},
 chambreur:{e:'😏',n:'Chambreur·se',d:'Le vestiaire rit, le coach moins.'},
 pilier:{e:'🏛️',n:'Pilier du club',d:'Fidèle au même maillot.'},
 capitaine:{e:'©️',n:'Capitaine né·e',d:'Le brassard te va bien.'},
 voyageur:{e:'🧳',n:'Globe-trotter',d:'Chez toi partout.'}};
const DREAMS={
 sam:{m:'irl',n:()=>'Soulever la '+CUP().sam,ok:()=>S.tr.sam>0},
 allstar:{m:'irl',n:()=>'Devenir All-Star',ok:()=>S.aw.allstar>0},
 clubAI:{m:'irl',n:()=>'Offrir le titre All-Ireland des clubs à ta paroisse',ok:()=>S.tr.clubAI>0},
 years10:{m:'irl',n:()=>'Jouer 10 saisons pour ton comté',ok:()=>S.countyYears>=10},
 captain:{m:'irl',n:()=>'Devenir capitaine de ton comté',ok:()=>!!S.captain},
 euroSel:{m:'bzh',n:()=>'Être champion·ne d\'Europe avec la Bretagne',ok:()=>S.tr.euroSel>0},
 world:{m:'bzh',n:()=>'Gagner les GAA World Games avec la Bretagne',ok:()=>S.tr.world>0},
 bzCap:{m:'bzh',n:()=>'Porter le brassard de l\'équipe de Bretagne',ok:()=>!!S.bz.captain},
 caps40:{m:'bzh',n:()=>'Atteindre 50 sélections avec la Bretagne',ok:()=>S.bz.caps>=50},
 bzhChamp:{m:'bzh',n:()=>'Être champion·ne de Bretagne',ok:()=>S.tr.bzhChamp>0},
 poy:{m:'bzh',n:()=>G('Être élu Joueur breton de l\'année','Être élue Joueuse bretonne de l\'année',draft.gender),ok:()=>S.aw.poy>0},
 playIrl:{m:'bzh',n:()=>'Partir jouer en Irlande',ok:()=>!!S.flags.playedIrl},
 derbys:{m:'both',n:()=>'Gagner tous tes derbys',sub:'Finir chaque saison avec plus de derbys gagnés que perdus (5 saisons minimum).',ok:()=>S.derby.seasons>=5&&S.derby.lostSeasons===0},
 topscorer:{m:'both',n:()=>G('Finir meilleur marqueur du championnat','Finir meilleure marqueuse du championnat',draft.gender),ok:()=>S.aw.topScorer>0}};
const LBL={tec:'Technique',phy:'Physique',men:'Mental',cha:'Charisme',rep:'Réputation',discipline:'Discipline',coach:'Lien coach',vest:'Vestiaire',forme:'Forme',moral:'Moral',boulot:'Carrière pro',vie:'Vie perso',potentiel:'Potentiel'};
const CAT={club:'🏟️ Club',life:'🏠 Vie perso',hyg:'🍔 Hygiène de vie',prep:'🏋️ Préparation',job:'💼 Boulot',sel:'🧥 Sélection',move:'🚚 Déménagement',afl:'🦘 Australie',media:'📺 Médias',temp:'🔥 Tempérament',county:'🏳️ Comté'};
