/* ================= v4 : données ================= */
const STYLES={
 att:[['fin','🎯 Finisseur·se','les points avant tout',{tec:3},'tec'],['cre','🧠 Créateur·rice','la passe qui tue',{men:3},'men'],['perc','🚂 Percuteur·se','solo, contact, but',{phy:3},'phy'],['art','✨ Artiste','le geste rare',{tec:2,cha:2},'tec']],
 def:[['mur','🧱 Mur','rien ne passe',{phy:3},'phy'],['rel','🏃 Relanceur·se','défendre puis attaquer',{tec:3},'tec'],['har','🦈 Harceleur·se','coller, gratter, agacer',{men:2,phy:1},'men'],['chef','📣 Chef·fe de défense','organiser la ligne',{cha:3},'cha']],
 mid:[['sent','⚓ Sentinelle','l\'équilibre avant tout',{men:3},'men'],['b2b','🚂 Box-to-box','présent·e des deux côtés',{phy:3},'phy'],['air','🦅 Roi·Reine des airs','chaque kick-out est à toi',{phy:2,tec:1},'phy'],['mae','🎼 Maestro','dicter le tempo',{tec:3},'tec']],
 gk:[['rem','🧤 Dernier rempart','les arrêts impossibles',{men:3},'men'],['kick','🦵 Roi·Reine du kick-out','relance millimétrée',{tec:3},'tec'],['vol','⚽ Gardien·ne volant·e','monter tirer les 2 points',{tec:2,cha:1},'tec'],['org','📣 Organisateur·rice','la voix de la défense',{cha:3},'cha']]};
const styleD=()=>S.style?STYLES[POSd().grp].find(s=>s[0]===S.style):null;
const RIVALS={Lorient:['Vannes'],Vannes:['Lorient'],Rennes:['Nantes','Liffré'],Nantes:['Rennes','St-Coulomb'],Brest:['Kerne','Menez Are','Breizh-Izel'],Kerne:['Brest','Menez Are'],'Liffré':['Rennes','St-Brieuc'],'St-Coulomb':['Rennes','Nantes','Plouër-Redon'],'St-Brieuc':['Liffré','Guérande','Rostrenen'],'Guérande':['Nantes','St-Brieuc'],'Rostrenen':['Kerne','St-Brieuc'],'Menez Are':['Brest','Kerne'],'Plouër-Redon':['St-Coulomb'],'Breizh-Izel':['Lorient','Brest'],'Chouettes Gallèses':["Touc'n'Bee",'Rennes'],"Touc'n'Bee":['Chouettes Gallèses']};
TRAITS.incassable={e:'🦾',n:'Incassable',d:'Blessures plus courtes, physique qui tient après 31 ans.'};
TRAITS.precoce={e:'🧠',n:'Précoce',d:'La Technique s\'envole avant 23 ans.'};
TRAITS.eternel={e:'🍯',n:'Éternel·le',d:'Technique et Mental déclinent deux fois moins vite.'};
CAT.id='🧬 Identité de jeu';CAT.easter='🍀 Clin d\'œil';
GOSSIP.bzh.push("Clémentine Brouguet a encore planté un triplé. On ne la disait plus blessée, on la disait injouable.","Pep Kovarsky a été aperçu en train de dessiner des schémas de passes sur une nappe de crêperie.","Davy O'Gall a signé un autographe sur un kouign-amann. Le kouign-amann est encadré au club.","Le Timonno a battu son record de fréquentation un soir de victoire de C'hwibu Menez Are.","Les Frères An Hostiz ont encore parlé de toi pendant 40 minutes au comptoir.","Tangi Le Ribot a fait faire 30 allers-retours à l'équipe. La pelouse n'a jamais été aussi verte.","Alix Clavat a arrêté un penalty avec le menton. Personne n'a osé rire.","Jonathan Begoc a promis un nouveau terrain synthétique. Pour la troisième fois.");
GOSSIP.sel.push("Ronan Henri a fait réviser le Bro gozh à tout le groupe. Il connaît aussi les 650 points qu'il a marqués, un par un.","Julie Le Cog a fait trembler toute l'attaque adverse. Rien qu'en regardant.");

const QUESTS=[
 {id:'d2',e:'🌾',lvl:'easy',n:'Gloire de l\'ombre',d:'Être champion·ne de D2 ou de D3, ou gagner la Tailteann Cup',ok:s=>s.tr.div2+s.tr.div3+s.tr.tail>0},
 {id:'cup',e:'🏆',lvl:'easy',n:'Coupe à la maison',d:'Gagner la Coupe de Bretagne ou un titre de comté avec ton club',ok:s=>s.tr.bzhCup+s.tr.clubCounty>0},
 {id:'caps10',e:'🧥',lvl:'easy',n:'Gwenn ha du',d:'Obtenir 10 sélections avec la Bretagne',ok:s=>s.bz.caps>=10},
 {id:'traits3',e:'🧬',lvl:'easy',n:'Personnalité affirmée',d:'Finir une carrière avec au moins 3 traits',ok:s=>s.traits.length>=3},
 {id:'derby',e:'🔥',lvl:'easy',n:'Roi·Reine du derby',d:'Gagner 5 derbys',ok:s=>s.derby.tw>=5},
 {id:'menez',e:'⛰️',lvl:'easy',n:'Projet Menez Are',d:'Jouer pour C\'hwibu Menez Are',ok:s=>!!s.flags.menez},
 {id:'parent',e:'👶',lvl:'med',n:'Berceau d\'or',d:'Devenir parent et mener cette carrière à son terme',ok:s=>!!s.flags.parent},
 {id:'clutch',e:'🧊',lvl:'med',n:'Bête des finales',d:'Obtenir le trait Bête des finales',ok:s=>s.traits.includes('clutch')},
 {id:'move3',e:'🧳',lvl:'med',n:'Globe-trotter',d:'Jouer pour 3 équipes différentes',ok:s=>new Set(s.log.map(l=>l.team)).size>=3},
 {id:'loyal',e:'🏛️',lvl:'med',n:'Fidèle au maillot',d:'Jouer 10 saisons dans le même club',ok:s=>s.traits.includes('pilier')},
 {id:'county5',e:'🏳️',lvl:'med',n:'Inter-comtés',d:'Jouer 5 saisons pour un comté',ok:s=>s.countyYears>=5},
 {id:'dream',e:'✨',lvl:'med',n:'Rêve de gosse',d:'Réaliser ton rêve d\'enfance',ok:s=>DREAMS[s.dream].ok()},
 {id:'topsc',e:'👟',lvl:'med',n:'Soulier d\'or',d:'Finir meilleur·e marqueur·se d\'un championnat',ok:s=>s.aw.topScorer>0},
 {id:'capt',e:'©️',lvl:'med',n:'Brassard',d:'Être capitaine de ton comté ou de la Bretagne',ok:s=>!!(s.captain||s.bz.captain)},
 {id:'irl',e:'☘️',lvl:'med',n:'L\'appel du large',d:'Partir jouer en Irlande, à Londres ou en Australie',ok:s=>!!(s.flags.playedIrl||s.flags.london||s.afl.games)},
 {id:'score',e:'🎯',lvl:'hard',n:'Machine à points',d:'Marquer 400 points en club (un but compte 3)',ok:s=>s.st.clG*3+s.st.clP>=400},
 {id:'caps50',e:'🎖️',lvl:'hard',n:'Monument national',d:'Obtenir 50 sélections avec la Bretagne',ok:s=>s.bz.caps>=50},
 {id:'euro',e:'⭐',lvl:'hard',n:'Champion·ne d\'Europe',d:'Gagner l\'Euro avec la Bretagne',ok:s=>s.tr.euroSel>0},
 {id:'sam',e:'🏆',lvl:'hard',n:'Croke Park',d:'Gagner la Sam Maguire ou la Brendan Martin Cup',ok:s=>s.tr.sam>0},
 {id:'ovr85',e:'🚀',lvl:'hard',n:'Le prodige',d:'Atteindre 85 de niveau avant 23 ans',ok:s=>!!s.flags.prodigy},
 {id:'poy',e:'🥇',lvl:'hard',n:'Le ou la meilleur·e',d:'Être élu·e meilleur·e joueur·se (Bretagne) ou All-Star (Irlande)',ok:s=>s.aw.poy+s.aw.allstar>0}];
const RW={easy:10,med:25,hard:50};
const WEEKLY=[
 {id:'w_prod',e:'🚀',n:'La carrière du prodige',d:'Atteindre 85 de niveau avant 23 ans',ok:s=>!!s.flags.prodigy},
 {id:'w_bzcap',e:'©️',n:'Le brassard gwenn ha du',d:'Être capitaine de l\'équipe de Bretagne',ok:s=>!!s.bz.captain},
 {id:'w_3t',e:'🥉',n:'Triplé',d:'Gagner 3 titres de champion (Bretagne, province ou comté)',ok:s=>s.tr.bzhChamp+s.tr.prov+s.tr.clubCounty>=3},
 {id:'w_der',e:'🔥',n:'Maître des derbys',d:'Gagner 10 derbys',ok:s=>s.derby.tw>=10},
 {id:'w_wg',e:'🌍',n:'Le tour du monde',d:'Disputer une finale de World Games ou de Sam Maguire',ok:s=>!!s.flags.bigFinal}];
const LEGEND=[
 {id:'l_menez',e:'⛰️',n:'L\'épopée des Monts d\'Arrée',d:'Jouer pour C\'hwibu Menez Are et gagner les World Games avec la Bretagne',ok:s=>!!s.flags.menez&&s.tr.world>0,rw:120},
 {id:'l_bzsam',e:'🏴',n:'Du gwenn ha du à Croke Park',d:'Partir de Bretagne et gagner la Sam Maguire / Brendan Martin Cup',ok:s=>s.origin==='bzh'&&s.tr.sam>0,rw:150}];
const PERKS=[
 {k:'scouted',e:'📣',n:'Déjà repéré·e',d:'Réputation de départ +15 : les recruteurs connaissent déjà ton nom.',p:200},
 {k:'gift',e:'🎓',n:'Pied magique',d:'+4 Technique dès tes premiers pas.',p:400},
 {k:'gem',e:'🌟',n:'Pépite',d:'+6 de potentiel caché : un plafond plus haut.',p:600},
 {k:'titanium',e:'🦾',n:'Chevilles en titane',d:'Trait Incassable : blessures plus courtes, physique qui tient après 31 ans.',p:700},
 {k:'vision',e:'🧠',n:'Vision du jeu',d:'Trait Précoce : la Technique s\'envole avant 23 ans.',p:700},
 {k:'leader',e:'🗣️',n:'Capitaine né·e',d:'Tu commences avec le trait Capitaine né·e.',p:800},
 {k:'chouchen',e:'🍯',n:'Comme une bonne Coruff',d:'Trait Éternel·le : Technique et Mental déclinent deux fois moins vite.',p:800}];
const UPGR=[{k:'slot3',e:'🎰',n:'Troisième emplacement',d:'Un troisième atout équipé. L\'équipement complet du neveu caché du président.',p:1500}];
const FRAMES=[{k:'une',e:'📰',n:'La Une du lundi',d:'Double filet de une, coins tramés, bandeau édition spéciale.',p:300},{k:'vignette',e:'🃏',n:'Vignette d\'album 94',d:'Bordure turquoise, numéro 94 et un coin qui se décolle.',p:500},{k:'rouge',e:'🟥',n:'Carton rouge',d:'Liseré d\'arbitre, deux cartons dans le coin. Assume.',p:500},{k:'gwenn',e:'🏁',n:'Gwenn ha du',d:'Bandes noires et blanches, hermines dans les coins.',p:600},{k:'or',e:'🥇',n:'Or massif',d:'Bandeau doré biseauté. Pour les légendes.',p:800}];
const THEMES=[{k:'nov',e:'🌧️',n:'Terrain lourd de novembre',d:'Un vert profond et humide, ambiance match de coupe à 20h45.',p:500},{k:'night',e:'🌃',n:'Nuit européenne',d:'Tout le jeu en bleu nuit de soirée européenne.',p:600},{k:'gazette',e:'🗞️',n:'La Gazette du lundi',d:'Papier journal et encre qui bave.',p:600},{k:'breizh',e:'🏴',n:'Gwenn ha du',d:'Noir et blanc, comme le drapeau.',p:600}];
const BADGES=[['first','🎬','Première carrière','Terminer une carrière',s=>true],['sam','🏆','Croke Park','Gagner la Sam Maguire / Brendan Martin Cup',s=>s.tr.sam>0],['euro','⭐','Champion·ne d\'Europe','Gagner l\'Euro avec la Bretagne',s=>s.tr.euroSel>0],['wg','🌍','Champion·ne du monde','Gagner les World Games',s=>s.tr.world>0],['caps50','🎖️','50 sélections','50 sélections avec la Bretagne',s=>s.bz.caps>=50],['bzcap','©️','Capitaine de Bretagne','Porter le brassard de la Bretagne',s=>!!s.bz.captain],['poy','🥇','Meilleur·e de Bretagne','Être élu·e joueur·se breton·ne de l\'année',s=>s.aw.poy>0],['allstar','✨','All-Star','Être All-Star',s=>s.aw.allstar>0],['top','👟','Soulier d\'or','Meilleur·e marqueur·se d\'un championnat',s=>s.aw.topScorer>0],['derby','🔥','Roi·Reine du derby','Gagner 10 derbys',s=>s.derby.tw>=10],['afl','🦘','Kangourou','Jouer en AFL / AFLW',s=>s.afl.games>0],['london','💂','London calling','Jouer pour London',s=>!!s.flags.london],['paris','🗼','Exil parisien','Jouer à Paris',s=>s.log.some(l=>l.team==='Club parisien')],['menez','⛰️','Monts d\'Arrée','Jouer pour C\'hwibu Menez Are',s=>!!s.flags.menez],['legend','👑','Légende','Score héritage ≥ 1200',s=>s.final&&s.final.sc>=1200],['jambon','🍖','Le jambon','Finir une carrière sans aucun trophée',s=>palmares().length===0],['holo','💎','Holo','Obtenir une carte holo',s=>!!s.holo]];
// Paliers des objectifs du défi du jour, par côté (mesurés sur 240 carrières, déc. 2026) : environ 3 joueurs sur 4 pour ⭐, 1 sur 3 pour ⭐⭐, 1 sur 10 pour ⭐⭐⭐.
const DOBJ=[{n:'Score héritage',v:()=>S.final.sc,t:[500,1500,3300]},{n:'Matchs en club',v:()=>S.st.clApps,t:{bzh:[250,300,340],irl:[200,250,310]}},{n:'Points en club (un but = 3)',v:()=>S.st.clG*3+S.st.clP,t:{bzh:[100,600,1400],irl:[80,500,1100]}},{n:'Sélections avec la Bretagne',bzh:1,v:()=>S.bz.caps,t:[3,40,70]},{n:'Saisons en inter-comtés',irl:1,v:()=>S.countyYears,t:[6,16,21]}];
const objT=(o,m)=>Array.isArray(o.t)?o.t:(o.t[m]||o.t.bzh);
const JLC=[
 {l:'Crochet pour l\'effacer',tag:'Panache',a:['tec'],b:.3,win:.36,g:1,ok:['Crochet court, Julie Le Cog part à gauche, toi à droite. GOAL ! Le stade n\'en revient pas.','Tu l\'effaces d\'un crochet. Personne n\'avait fait ça depuis 2019. GOAL !'],ko:['Julie Le Cog lit ton crochet comme un livre ouvert. Ballon perdu, et un regard qui glace.','Elle ne bouge pas, tu rebondis sur elle. Légende, elle.']},
 {l:'Passe en retrait',tag:'Collectif',a:['men'],b:.66,win:.12,pts:1,ok:['Passe en retrait parfaite, ta coéquipière convertit. Julie Le Cog applaudit, beau joueuse.','Tu ne forces pas. Point de la coéquipière. Sagesse.'],ko:['Julie Le Cog intercepte la passe en retrait. Évidemment qu\'elle l\'avait vue.','Passe trop molle, contre-attaque.']}];
