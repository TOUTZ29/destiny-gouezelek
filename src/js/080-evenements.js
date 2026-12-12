/* ============ Événements ============ */
const EVENTS=[
/* --- TEMPÉRAMENT (forcé, 1er match) --- */
{id:'temper',m:'any',forced:1,cat:'temp',t:()=>V(['Ton premier vrai match. Le coach te fait entrer à la 50e, score serré, et tout le monde te regarde. Ce jour-là, tu découvres qui tu es sur un terrain.','Premier match en senior. Il pleut, il y a 40 personnes et un chien, mais pour toi c\'est Croke Park. Qui es-tu, balle en main ?']),c:()=>Object.entries(TEMPS).map(([k,t])=>({l:`${t.e} ${t.n} — ${t.d}`,sub:`Te porte : ${t.carry.join(', ')} · Te coûte : ${t.cost.join(', ')}`,f:()=>{S.temp=k;fx(k==='fire'?{tec:2,discipline:-2}:k==='ice'?{men:3}:k==='lead'?{cha:3,vest:3}:{men:2,cha:1});return {fire:'Premier ballon, première frappe. Ratée. Deuxième ballon, deuxième frappe. Point ! Tu ne changeras jamais.',ice:'Tu attends, tu observes, et à la 58e tu glisses le point qui va bien. Calme olympien.',lead:'Tu n\'as touché que trois ballons mais tu as parlé tout le match. Les anciens hochent la tête.',sly:'Tu as obtenu deux coups francs et fait sortir ton vis-à-vis de ses gonds. Petit malin.'}[k];}}))},
/* --- IRLANDE --- */
{id:'leaving',m:'irl',once:1,cat:'life',when:()=>S.age<=18,t:()=>V([`Le Leaving Cert approche… et le championnat ${S.age<=17?'minor':'U20'} aussi. Comment tu gères ?`,`Examens en juin, phase finale ${S.age<=17?'minor':'U20'} en juin. Le calendrier irlandais est un humoriste.`]),c:[
 {l:['Réviser à fond','Bibliothèque jusqu\'à la fermeture'],tag:'Sobre',f:()=>{fx({boulot:12,men:2,tec:-1});return V(['Excellents résultats : toutes les portes sont ouvertes.','Ta mère encadre ton relevé de notes à côté de la photo du pape.']);}},
 {l:['Tout pour le terrain','Les livres, kaem, c\'est surfait'],tag:'Risqué',f:()=>{fx({tec:3,boulot:-6});return V(['Tes profs soupirent, ton coach sourit.','Résultats « honnêtes ». Ton pied gauche, lui, est excellent.']);}},
 {l:'Un peu des deux',f:()=>{fx({boulot:5,tec:1});return 'Équilibre trouvé, au prix de quelques nuits courtes.';}}]},
{id:'uni',m:'irl',once:1,cat:'life',when:()=>S.age>=17&&S.age<=19,t:()=>'Après le lycée : université (et la Sigerson Cup) ou vie active ?',c:[
 {l:'Université + Sigerson Cup',f:()=>{fx({tec:2,men:2,rep:3,boulot:4});return V(['Le football universitaire est intense : tu progresses vite.','Entre deux partiels, tu découvres les soirées étudiantes. Et le jeu en profondeur.']);}},
 {l:'Apprentissage',f:()=>{fx({boulot:10,phy:2});return 'Un vrai métier entre les mains, les week-ends pour le club.';}},
 {l:'Rester à la ferme',f:()=>{fx({phy:5,vie:4});return 'Le grand air et les ballots de foin : physique de bûcheron.';}}]},
{id:'boston',m:'irl',w:1.2,cat:'life',when:()=>S.age>=19&&S.age<=27,t:()=>V([`Un club de Boston t'offre l'été : billet, logement, job sur un chantier. Mais tu raterais la phase finale${S.selected?' avec '+county().n:' du championnat'}.`,`Un « ami d'un ami » à Boston promet un été de rêve : foot gaélique, chantier, barbecue.`]),c:[
 {l:['Partir à Boston','Billet pour Logan Airport'],tag:'Audacieux',f:()=>{S.cur.missSummer=1;fx({vie:7,tec:1,rep:S.selected?-5:1,coach:S.selected?-8:0});addTrait('voyageur');return S.selected?'Les Américains adorent ton jeu. Ton manager de comté, beaucoup moins.':'Tu reviens avec un accent bizarre et une casquette des Red Sox.';}},
 {l:'Rester',tag:'Collectif',f:()=>{fx({rep:3,coach:4});return 'Fidèle à ton maillot. Les supporters le remarquent.';}}]},
{id:'afl',m:'irl',once:1,w:1.5,cat:'club',when:()=>S.age>=18&&S.age<=21&&S.niveau>=52,t:()=>`Des recruteurs australiens sont venus te voir. Contrat rookie ${CUP().afl} à Melbourne : salaire pro, ballon ovale, araignées géantes.`,c:[
 {l:'Signer en Australie',tag:'Audacieux',f:()=>{S.afl={active:true,left:ri(2,4),games:S.afl.games,seasons:S.afl.seasons};S.selected=false;fx({boulot:6,rep:4,vie:-4,phy:3});addTrait('voyageur');return 'Stades géants, mal du pays, crème solaire indice 50.';}},
 {l:'Rester en Irlande',tag:'Collectif',f:()=>{fx({rep:4,vie:3,vest:4});return `Tout ${county().n} respire : tu restes à la maison.`;}}]},
{id:'callup',m:'irl',forced:1,cat:'county',t:()=>V([`Ton téléphone sonne. C'est le manager de ${county().n} : « On veut te voir dans le groupe senior cette saison. »`,`Le manager de ${county().n} t'attend devant la messe du dimanche. « Entraînement mardi. Ne sois pas en retard. »`]),c:[
 {l:'Tout donner',tag:'Sacrifice',f:()=>{fx({phy:2,tec:1,vie:-5,boulot:-3,coach:6});return '5 séances par semaine, diète stricte, gym à 6h. Ton canapé ne te reconnaît plus.';}},
 {l:'Accepter, en gardant ton équilibre',tag:'Sobre',f:()=>{fx({vie:1,coach:2});return 'Tu rejoins le groupe sans tout sacrifier.';}},
 {l:'Décliner pour cette année',f:()=>{S.cur.refuse=1;S.selected=false;S.everSelected=false;fx({boulot:5,rep:-4,coach:-10});return 'Le manager raccroche. Toute la paroisse est au courant en 11 minutes.';}}]},
{id:'captain',m:'irl',once:1,w:2,cat:'county',when:()=>S.age>=23&&S.selected&&S.rep>=50&&!S.captain,t:()=>`Le manager te propose le brassard de capitaine de ${county().n}.`,c:[
 {l:'Accepter le brassard',tag:'Patron',f:()=>{S.captain=true;fx({rep:5,cha:3,vie:-2});addTrait('capitaine');return 'Tu mèneras l\'équipe. Et tu tireras à pile ou face, ta grande force.';}},
 {l:'Laisser la place à {un} ancien{ne}',tag:'Collectif',f:()=>{fx({vest:5});return 'Tu préfères parler sur le terrain qu\'au micro. Le vestiaire apprécie.';}}]},
{id:'promo',m:'any',once:1,cat:'job',when:()=>S.age>=23&&!S.afl.active,t:()=>`Ton employeur te propose une promotion (${jobName()}, version chef·fe). Plus de responsabilités… et beaucoup moins de temps pour t'entraîner.`,c:[
 {l:'Accepter la promotion',tag:'Sobre',f:()=>{fx({boulot:15,tec:-2,forme:-5,vie:-2});return V(['Réunions le soir, entraînements à la frontale.','Tu découvres les tableurs Excel. Tu en rêves la nuit.']);}},
 {l:'Refuser, le foot d\'abord',tag:'Sacrifice',f:()=>{fx({tec:1,vie:2,boulot:-2,coach:3});return 'Le patron comprend… à moitié.';}}]},
{id:'hamstring',m:'any',w:1,cat:'prep',slot:'b',when:()=>!S.afl.active&&S.age>=18,t:()=>V(['Les ischios tirent depuis deux semaines. Le championnat commence bientôt.','Ta cuisse fait un bruit bizarre quand tu sprintes. Comme une vieille porte de grange.']),c:[
 {l:['Jouer kaem','Strapping et prière'],tag:'Risqué',f:()=>{if(!ch(0.6,'Risqué')){S.cur.injured='half';fx({phy:-3,forme:-10});if(chance(0.3))addTrait('fragile');return 'Claquage au premier match. Deux mois sur la touche.';}fx({rep:2});return 'Ça tient ! Tu enchaînes les matchs.';}},
 {l:'Se reposer',tag:'Patient',f:()=>{S.cur.skipLeague=1;fx({forme:10});return 'Tu rates le début de saison, mais tu reviens à 100 %.';}}]},
{id:'acl',m:'any',once:1,w:0.5,cat:'life',when:()=>!S.afl.active&&S.age>=19,t:()=>'Appui, torsion, craquement. Diagnostic : rupture des ligaments croisés.',c:[
 {l:'Rééducation complète',tag:'Patient',f:()=>{S.cur.injured='full';const j=jobD();fx({phy:j.heal?-1:-4,men:2});return j.heal?'Neuf mois de travail. Être kiné aide énormément.':'Neuf mois de rééducation. Tu deviens incollable sur les séries Netflix.';}},
 {l:'Revenir le plus vite possible',tag:'Risqué',f:()=>{if(!ch(0.65,'Risqué')){S.cur.injured='full';fx({phy:-10,tec:-3});addTrait('fragile');return 'Rechute. Le genou annonce la météo, désormais.';}S.cur.injured='half';fx({rep:3});return 'Retour express. Pari gagné.';}}]},
{id:'parish',m:'irl',once:1,cat:'club',when:()=>S.age>=22&&S.age<=30&&S.clubStr<5&&S.county!=='lon',t:()=>'Un gros club de Dublin te propose un très bon job… à condition de changer de club. Dans ta paroisse, ce serait vécu comme une trahison.',c:[
 {l:'Signer à Dublin',tag:'Audacieux',f:()=>{S.clubName=pick(['Ballymun Óg','Na Fianna Nua','St Jude\'s Rovers','Kilmacud Óg']);S.clubStr=5;S.clubYears=0;fx({boulot:8,rep:-6,vest:-5});return 'Club plus fort, salaire plus gros. Au pub du village, ta photo est retournée face au mur.';}},
 {l:'Rester fidèle à la paroisse',tag:'Collectif',f:()=>{fx({rep:5,vie:4,vest:5});return 'On te paie des pintes à vie au club-house.';}}]},
{id:'fight',m:'any',w:1,cat:'club',when:()=>!S.afl.active&&S.age>=18,t:()=>V(['Match crucial. Ton défenseur te provoque tout l\'après-midi, coups de coude compris.','Ton vis-à-vis passe le match à commenter ta coupe de cheveux. Il n\'a pas tort, mais kaem.']),c:[
 {l:'Répondre',tag:'Vice',f:()=>{if(!ch(0.35+S.discipline/200,'Vice')){S.cur.clubBan=1;fx({rep:-4,discipline:-3,coach:-5});return 'Carton rouge direct. Ton équipe finit à '+(S.mode==='irl'?'14':'8')+'.';}fx({rep:2});return 'Tu le bouscules… et tu marques juste après. Message reçu.';}},
 {l:'Rester calme',tag:'Sang-froid',f:()=>{fx({discipline:4,men:1});return 'Tu réponds avec le ballon. L\'arbitre a tout vu.';}},
 {l:'Complimenter sa coupe de cheveux',tag:'Bluff',f:()=>{fx({cha:2,vie:2});return 'Désarçonné, il ne te touche plus de l\'après-midi. Vous êtes amis maintenant.';}}]},
{id:'family',m:'any',once:1,cat:'life',when:()=>!S.afl.active&&S.age>=25&&S.age<=34,t:()=>'Grande nouvelle à la maison : un bébé est en route.',c:[
 {l:'Lever le pied cette saison',f:()=>{S.flags.parent=1;fx({vie:10,forme:-6,moral:6});return 'Les nuits sont courtes, le cœur est plein.';}},
 {l:'Tout concilier',tag:'Sacrifice',f:()=>{S.flags.parent=1;fx({vie:5,forme:-10});return 'Biberon à 3h, entraînement à 19h. Tu as un regard de zombie très intimidant.';}}]},
{id:'love',m:'any',once:1,cat:'life',when:()=>!S.afl.active&&S.age>=19&&S.age<=30,t:()=>S.mode==='irl'?'Coup de foudre… pour quelqu\'un qui supporte le comté rival.':'Coup de foudre… pour quelqu\'un qui joue dans le club rival.',c:[
 {l:'L\'amour d\'abord',tag:'Audacieux',f:()=>{fx({vie:9,moral:5,rep:-2});return V(['Ton grand-père ne te parle plus pendant trois semaines. Puis il l\'adore.','Les derbys deviennent très tendus au repas de famille.']);}},
 {l:'Trop compliqué',tag:'Sobre',f:()=>{fx({vie:-4,moral:-4,rep:1});return 'Le maillot avant tout. Tu regrettes un peu.';}}]},
{id:'sponsor',m:'irl',once:1,cat:'media',when:()=>S.rep>=55,t:()=>V(['Une marque de boissons énergétiques veut ta tête sur les abribus de tout le pays.','Un concessionnaire de tracteurs veut faire de toi l\'égérie de sa pub radio.']),c:[
 {l:'Accepter',tag:'Panache',f:()=>{fx({boulot:6,rep:4,discipline:-2});return 'Tu es partout. Tes coéquipiers te chambrent à chaque abribus.';}},
 {l:'Refuser',tag:'Sobre',f:()=>{fx({rep:1,discipline:2});return 'L\'esprit amateur avant tout.';}}]},
{id:'kids',m:'any',once:1,cat:'club',when:()=>!S.afl.active&&S.age>=24,t:()=>'Le club cherche quelqu\'un pour entraîner les U12 le samedi matin.',c:[
 {l:'Dire oui',tag:'Collectif',f:()=>{fx({vie:5,rep:4,cha:3,forme:-3});return 'Trente gamins qui veulent tous tirer les coups francs. Et un qui veut juste ramasser des pâquerettes.';}},
 {l:'Pas le temps',f:()=>{fx({forme:3});return 'Tu gardes ton énergie pour le terrain.';}}]},
{id:'pundit',m:'irl',once:1,cat:'media',when:()=>S.age>=36&&!!(S.tr.sam||S.aw.allstar||S.tr.prov),t:()=>'La télé te propose de devenir consultant·e pour The Sunday Game… à condition d\'arrêter à la fin de la saison.',c:[
 {l:'Accepter : dernière saison',f:()=>{S.flags.retireNow=1;fx({boulot:8,rep:3});return 'Dernier tour de piste. Commence à travailler tes punchlines.';}},
 {l:'Continuer à jouer',f:()=>{fx({moral:2});return 'Le micro attendra. Le terrain d\'abord.';}}]},
{id:'dual',m:'irl',once:1,cat:'county',when:()=>S.age>=17&&S.age<=23,t:()=>'Le comté veut aussi te voir en hurling. Double carrière ?',c:[
 {l:'Faire les deux',tag:'Audacieux',f:()=>{fx({rep:4,forme:-8,tec:2});return 'Crosse le samedi, ballon le dimanche. Bleus partout.';}},
 {l:'Se concentrer sur le foot',tag:'Sobre',f:()=>{fx({tec:2});return 'Un seul sport, toute ton énergie.';}}]},
{id:'twopt',m:'irl',once:1,cat:'prep',slot:'b',when:()=>S.age>=17,t:()=>'Avec la règle des 2 points derrière l\'arc, le coach veut que tu travailles les frappes de loin tout l\'hiver.',c:[
 {l:'Travailler les frappes',tag:'Audacieux',f:()=>{S.flags.longRange=1;fx({tec:2});return 'Des centaines de ballons par semaine. Les vaches du voisin en ont reçu quelques-uns.';}},
 {l:'Garder ton jeu',tag:'Sobre',f:()=>{fx({discipline:2});return 'Tu restes fidèle à ton style.';}}]},
{id:'oldlegs',m:'irl',w:2,cat:'county',when:()=>S.age>=31&&S.selected&&!S.retiredCounty,t:()=>'Le manager veut te garder une saison de plus. Tes genoux, eux, ont déposé un préavis de grève.',c:[
 {l:'Encore une saison avec le comté',tag:'Sacrifice',f:()=>{fx({forme:-6,rep:2});return 'Tu remets le bleu de chauffe. Une dernière danse ?';}},
 {l:'Arrêter le comté, garder le club',f:()=>{S.retiredCounty=true;S.selected=false;S.cur.refuse=1;fx({vie:6,forme:8});return 'Tu raccroches le maillot du comté. Le club, lui, profite de toi.';}}]},
{id:'mammy',m:'irl',once:1,cat:'life',t:()=>'Ta mère a lavé ton maillot avec les chaussettes rouges de ton frère. Il est rose.',c:[
 {l:'Le porter kaem',tag:'Panache',f:()=>{fx({rep:3,cha:2});if(chance(0.5))addTrait('public');return 'Les supporters t\'adoptent : « The Pink Warrior ». Des écharpes roses apparaissent en tribune.';}},
 {l:'Emprunter celui d\'un remplaçant',tag:'Sobre',f:()=>{fx({discipline:1});return 'Deux tailles de trop. Tu joues en robe de chambre.';}}]},
{id:'ref',m:'irl',once:1,cat:'club',when:()=>S.age>=18,t:()=>'L\'arbitre de la finale de comté est le beau-frère du président du club adverse.',c:[
 {l:'Le signaler',tag:'Collectif',f:()=>{fx({discipline:2,rep:-1});return 'Remplacé à la dernière minute… par le cousin du même président.';}},
 {l:'Jouer encore plus fort',tag:'Sacrifice',f:()=>{fx({men:2,rep:2});return 'Tu gagnes ta place dans les chansons du pub.';}},
 {l:'Lui offrir une pinte avant le match',tag:'Ruse',f:()=>{fx({discipline:-3});return ch(0.5,'Ruse')?'Il refuse, outré. Mais il sourit à chaque coup franc pour toi.':'Il accepte la pinte… et te met un jaune dès la 3e minute. Intégrité.';}}]},
{id:'pub',m:'irl',w:1,cat:'hyg',slot:'b',when:()=>S.age>=18,t:()=>'Après la victoire, le patron du pub offre la tournée générale. Il y a entraînement à 8h demain.',c:[
 {l:'Une seule pinte',tag:'Sobre',f:()=>{fx({discipline:2});return 'Exemplaire. Tu rentres à 23h. Personne ne te croit.';}},
 {l:'Fermer le pub',tag:'Panache',f:()=>{fx({vie:5,vest:5,forme:-8,discipline:-3});if(chance(0.4))addTrait('fetard');return V(['À 3h tu chantes The Fields of Athenry debout sur le comptoir.','Tu as appris trois chansons rebelles et perdu une chaussure.']);}},
 {l:'Rentrer direct',tag:'Patient',f:()=>{fx({discipline:3,vest:-3});return 'Coach ravi, copains vexés.';}}]},
{id:'irlmove',m:'irl',once:1,w:1.4,cat:'move',when:()=>S.age>=22&&S.age<=33&&S.county!=='lon',t:()=>V([`Ton boulot de ${jobName().toLowerCase()} te propose une mutation.`,'Ton entreprise restructure. On te propose de bouger… loin.']),c:[
 {l:'Partir à Dublin (garder ton club)',tag:'Sacrifice',f:()=>{fx({boulot:8,vie:-3,forme:-6});return 'M50 à 7h du matin, retour au club le soir. Tu connais toutes les stations-service par leur prénom.';}},
 {l:'Partir à Londres (jouer pour London !)',tag:'Audacieux',f:()=>{moveLondon();fx({boulot:10,rep:-2,vie:2});addTrait('voyageur');return 'Nouveau club londonien, et London joue le championnat du Connacht. Aventure !';}},
 {l:'Refuser et rester',tag:'Collectif',f:()=>{fx({boulot:-6,vie:3,rep:2});return 'Tu restes au pays. Ton patron te regarde bizarrement à la machine à café.';}}]},
{id:'nyc',m:'irl',once:1,cat:'move',when:()=>S.age>=21&&S.age<=29,t:()=>'New York GAA te propose une saison complète à Gaelic Park, dans le Bronx. Boulot de barman inclus.',c:[
 {l:'Partir un an à New York',tag:'Audacieux',f:()=>{S.cur.away=1;fx({vie:7,boulot:5,cha:3});addTrait('voyageur');return 'Bagels, métro, matchs au milieu des immeubles. Tu reviens avec des histoires pour dix ans.';}},
 {l:'Rester',f:()=>{fx({rep:2});return 'New York attendra.';}}]},
{id:'intlrules',m:'irl',w:3,cat:'county',when:()=>S.selected&&S.niveau>=80&&S.year%2===0&&S.gender==='m'&&!S.cur.irlRules,t:()=>'Sélection irlandaise pour l\'International Rules contre l\'Australie : ballon rond, règles hybrides, rugby à moitié autorisé.',c:[
 {l:'Accepter, maillot vert sur le dos',tag:'Panache',f:()=>{S.cur.irlRules=1;S.irlCaps=(S.irlCaps||0)+2;const w=chance(0.5);if(w)S.tr.irules++;fx({rep:6,phy:1});return w?'Série gagnée contre les Aussies ! Tu ramènes un maillot de l\'Australie et un œil au beurre noir.':'Série perdue de peu. Les Australiens tapent fort. Toi aussi.';}},
 {l:'Décliner, ton corps a besoin de repos',tag:'Patient',f:()=>{fx({forme:10});return 'Tu passes ton tour. Ton kiné t\'embrasse.';}}]},
/* --- PRÉPARATION / HYGIÈNE (slot b) --- */
{id:'gym',m:'any',w:1,cat:'prep',slot:'b',when:()=>!S.afl.active&&S.age>=17&&S.age<=30,t:()=>'Premier programme de muscu encadré. Un ancien du club te glisse que doubler les séances te met deux ans d\'avance.',c:[
 {l:'Suivre le programme à la lettre',tag:'Sobre',f:()=>{fx({phy:3,discipline:2});return 'Progrès réguliers, aucun bobo.';}},
 {l:'Doubler les séances en secret',tag:'Risqué',f:()=>{if(ch(0.55,'Risqué')){fx({phy:5,tec:1});addTrait('bosseur');return 'Ça passe ! Tu deviens une armoire normande.';}fx({phy:2,forme:-12});S.cur.injured=S.cur.injured||'half';return 'Le corps dit stop : déchirure. Six semaines sur la touche.';}}]},
{id:'lights',m:'any',w:1,cat:'prep',slot:'b',when:()=>!S.afl.active&&S.age<=30,t:()=>'Chaque soir après l\'entraînement, les projecteurs restent allumés. Certains rentrent, d\'autres restent bosser. Une habitude se choisit maintenant.',c:[
 {l:'Rester après chaque séance',tag:'Sacrifice',f:()=>{fx({tec:3,discipline:3,forme:-6});if(chance(0.45))addTrait('bosseur');return 'Des centaines de frappes au pied faible. Le gardien du club te déteste.';}},
 {l:'Prioriser la récupération',tag:'Patient',f:()=>{fx({forme:10,men:1});return 'Étirements, sommeil, bains froids. Ton corps te dit merci.';}}]},
{id:'diet',m:'any',w:1,cat:'hyg',slot:'b',when:()=>!S.afl.active&&S.age>=17,t:()=>S.mode==='irl'?'Le préparateur tire la sonnette d\'alarme : trop de chips, trop de sodas. Il propose un régime drastique.':'Le préparateur de la sélection tire la sonnette d\'alarme : trop de galettes-saucisses. Il propose un régime drastique.',c:[
 {l:'Adopter une hygiène de pro',tag:'Sobre',f:()=>{fx({phy:3,forme:6,vie:-3});return 'Quinoa, brocolis, larmes. Mais tu voles sur le terrain.';}},
 {l:'On ne change pas une équipe qui gagne',tag:'Panache',f:()=>{fx({vie:4,forme:-6});if(chance(0.5))addTrait('fetard');return V(['Problèmes d\'adducteurs à répétition. Le staff t\'avait prévenu·e.','Tu gardes le sourire. Et un petit bidou.']);}}]},
{id:'video',m:'any',w:1,cat:'prep',slot:'b',when:()=>!S.afl.active&&S.age>=18,t:()=>'Le coach te propose des séances d\'analyse vidéo le lundi soir.',c:[
 {l:'Y aller, carnet en main',tag:'Patient',f:()=>{fx({men:3,coach:5});return 'Tu découvres que tu cours beaucoup… dans le mauvais sens. Ça s\'améliore.';}},
 {l:'Préférer le terrain',tag:'Risqué',f:()=>{fx({tec:1,coach:-3});return 'L\'instinct d\'abord. Le coach soupire.';}}]},
{id:'mental',m:'any',once:1,cat:'prep',slot:'b',when:()=>!S.afl.active&&S.age>=19,t:()=>'Une préparatrice mentale propose de travailler la gestion de la pression.',c:[
 {l:'Accepter',tag:'Sang-froid',f:()=>{fx({men:4,moral:5});return 'Respiration, visualisation. Tu imagines la finale cent fois. Tu es prêt·e.';}},
 {l:'« Je suis pas fou »',tag:'Audacieux',f:()=>{fx({moral:-2});return 'Tu gardes tes démons pour toi. Ils te remercient.';}}]},
{id:'mentor',m:'any',once:1,cat:'club',slot:'b',when:()=>!S.afl.active&&S.age>=26,t:()=>'{Un} jeune très doué{e} arrive au club. Le coach te demande de {le} prendre sous ton aile.',c:[
 {l:'{Le} prendre sous ton aile',tag:'Collectif',f:()=>{fx({cha:4,vest:6});return '{Il} t\'appelle « l\'ancien{ne} ». Tu fais semblant d\'être vexé·e.';}},
 {l:'{Il} prendra ta place, pas question',tag:'Vice',f:()=>{fx({vest:-5,tec:1});return 'Tu lui caches les plots d\'entraînement. Mesquin, mais efficace.';}}]},
{id:'sleep',m:'any',w:1,cat:'hyg',slot:'b',when:()=>!S.afl.active,t:()=>'Une série incroyable vient de sortir. Huit épisodes. Match dimanche.',c:[
 {l:'Un épisode, et au lit',tag:'Sobre',f:()=>{fx({forme:5,discipline:2});return 'Tu dors 9 heures. Tu te sens invincible. Et frustré·e.';}},
 {l:'Binge-watching jusqu\'à 4h',tag:'Risqué',f:()=>{fx({forme:-8,vie:3});return 'Tu connais la fin. Tu as aussi raté ton premier ballon dimanche.';}}]},
{id:'speech',m:'any',w:1,cat:'club',slot:'b',when:()=>!S.afl.active&&S.age>=21,t:()=>'Mi-temps, vous êtes menés. Le vestiaire est silencieux. Tout le monde regarde ses crampons.',c:[
 {l:'Prendre la parole',tag:'Patron',f:()=>{fx({cha:3,vest:4});if(chance(0.3))addTrait('capitaine');return 'Ton discours n\'a aucun sens mais il est vibrant. Remontée en seconde période !';}},
 {l:'Laisser parler le coach',tag:'Sobre',f:()=>{fx({coach:3});return 'Le coach apprécie qu\'on le laisse travailler.';}},
 {l:'Faire une blague pour détendre',tag:'Bluff',f:()=>{fx({vest:5,coach:-2});if(chance(0.4))addTrait('chambreur');return 'Fou rire général. Le coach fusille la salle du regard.';}}]},
{id:'coldbath',m:'any',once:1,cat:'prep',slot:'b',when:()=>!S.afl.active,t:()=>S.mode==='irl'?'Un coéquipier propose un bain dans le lough à 6h du matin. En janvier.':'Un coéquipier propose un bain de mer à 7h du matin. En janvier. Dans la rade.',c:[
 {l:'Plonger',tag:'Audacieux',f:()=>{fx({men:3,forme:4});return 'Tu hurles, tu ressors bleu·e, tu te sens vivant·e. Rituel adopté.';}},
 {l:'Regarder depuis la voiture, chauffage à fond',tag:'Patient',f:()=>{fx({vie:2});return 'Tu filmes. La vidéo fait rire tout le club.';}}]},
/* --- AFL --- */
{id:'aflext',m:'afl',w:3,cat:'afl',when:()=>S.afl.left===1,t:()=>'Ton club australien veut te prolonger deux saisons. Ta mère demande quand tu rentres. Tous les jours.',c:[
 {l:'Prolonger',tag:'Audacieux',f:()=>{S.afl.left+=2;fx({boulot:6,vie:-4});return 'Encore deux ans au soleil du Victoria.';}},
 {l:'Rentrer au pays après cette saison',tag:'Collectif',f:()=>{fx({vie:5});return 'Le club-house de ta paroisse prépare déjà la banderole.';}}]},
{id:'aflhome',m:'afl',w:1,cat:'afl',t:()=>'Le mal du pays te ronge. Les highlights de ton club tournent en boucle sur ton téléphone.',c:[
 {l:'Serrer les dents',tag:'Sacrifice',f:()=>{fx({phy:2,moral:-4});return 'Tu gagnes ta place dans le 22.';}},
 {l:'Rentrer dès cette saison',f:()=>{S.afl.left=1;fx({vie:6,moral:5});return 'Tu finis la saison et tu reprends l\'avion.';}}]},
{id:'aflgym',m:'afl',w:1,cat:'afl',t:()=>'Préparation physique pro : le club te propose un camp d\'altitude.',c:[
 {l:'Y aller',tag:'Sacrifice',f:()=>{fx({phy:5,forme:5});return 'Tu reviens transformé·e.';}},
 {l:'Profiter de la plage',tag:'Panache',f:()=>{fx({vie:5});return 'Bondi Beach, c\'est aussi de la récupération. Coup de soleil inclus.';}}]},
/* --- BRETAGNE --- */
{id:'bzcall',m:'any',forced:1,cat:'sel',t:()=>S.bz.lvl==='A'?V([`Ton téléphone vibre. Numéro inconnu. « Bonjour, c'est ${S.bz.selector||"le sélectionneur de l'équipe de Bretagne"}. On t'attend au prochain rassemblement. »`,'Mail officiel, logo triskell en en-tête : « Convocation · Équipe de Bretagne ». Tu le relis quinze fois.']):'Convocation en Bretagne B ! Le sélectionneur veut te voir au rassemblement des espoirs et des réservistes. C\'est le premier pas vers l\'équipe A.',c:[
 {l:'Accepter, la gorge serrée',tag:'Sobre',f:()=>{fx({moral:8,rep:5});return 'Tu enfiles le maillot gwenn ha du. Tu ne dis rien. Tu n\'as pas besoin.';}},
 {l:'Appeler ta grand-mère en premier',tag:'Collectif',f:()=>{fx({vie:6,moral:6,rep:4});return 'Elle a pleuré, puis elle a prévenu tout le bourg. Avant même que tu raccroches.';}},
 {l:'Demander si c\'est une blague',tag:'Bluff',f:()=>{fx({cha:2,rep:4,moral:5});return '« Non, non, c\'est sérieux. » Tu fais semblant de l\'avoir su depuis le début.';}}]},
{id:'bzcamp',m:'any',w:2,cat:'sel',when:()=>!!S.bz.lvl&&S.bz.caps>0,t:()=>'Rassemblement de la sélection de Bretagne. Les anciens organisent une soirée au gîte. Entraînement à 9h.',c:[
 {l:'Soirée avec les anciens',tag:'Panache',f:()=>{fx({vest:6,forme:-6,cha:2});return 'Chants bretons jusqu\'à 2h. Tu connais maintenant les paroles de « Tri martolod » en entier.';}},
 {l:'Dodo, tu es là pour gagner ta place',tag:'Sobre',f:()=>{fx({forme:5,coach:4});return 'Le sélectionneur te voit frais·che à 9h. Il note.';}}]},
{id:'bzcapt',m:'any',once:1,w:4,cat:'sel',when:()=>S.bz.lvl==='A'&&S.bz.caps>=12&&S.cha>=60&&!S.bz.captain,t:()=>'Le sélectionneur te prend à part : « On voudrait que tu sois le capitaine de la Bretagne. »',c:[
 {l:'Accepter le brassard',tag:'Patron',f:()=>{S.bz.captain=1;fx({rep:8,cha:3,moral:6});addTrait('capitaine');return 'Capitaine de la Bretagne. Ta grand-mère a fait imprimer des t-shirts.';}},
 {l:'Laisser le brassard à {un} ancien{ne}',tag:'Collectif',f:()=>{fx({vest:6});return 'Le vestiaire salue l\'humilité. L\'ancien{ne} pleure un peu.';}}]},
{id:'bzanthem',m:'any',once:1,cat:'sel',when:()=>S.bz.lvl==='A'&&S.bz.caps>=3,t:()=>'Avant le match, on te demande d\'entonner le Bro gozh ma zadoù au micro devant tout le stade.',c:[
 {l:'Chanter à pleins poumons',tag:'Panache',f:()=>{fx({cha:3,rep:3});if(chance(0.5))addTrait('bretonnant');return 'Faux, mais avec une telle ferveur que les Galiciens applaudissent.';}},
 {l:'Laisser le chœur du club s\'en charger',tag:'Sobre',f:()=>{fx({moral:2});return 'Tu chantes en silence, la main sur le cœur.';}}]},
{id:'bzgal',m:'any',once:1,cat:'sel',when:()=>S.bz.lvl==='A',t:()=>'Avant le choc contre la Galice, leur capitaine te provoque en conférence de presse : « Les Bretons, c\'est des Galiciens qui ont froid. »',c:[
 {l:'Répondre avec humour',tag:'Bluff',f:()=>{fx({cha:3,rep:2});return '« Et les Galiciens, des Bretons qui ont trop mangé de poulpe. » La salle est hilare.';}},
 {l:'Répondre sur le terrain',tag:'Sang-froid',f:()=>{fx({men:2});C.lb=(C.lb||0)+2;return 'Tu ne dis rien. Ton regard dit tout.';}},
 {l:'{Le} provoquer en retour',tag:'Vice',f:()=>{fx({rep:1,discipline:-2});return 'Ambiance électrique. Le match s\'annonce chaud.';}}]},
{id:'bzflag',m:'any',once:1,w:3,cat:'sel',when:()=>S.bz.lvl==='A'&&S.year%3===2&&S.bz.caps>=5,t:()=>'Cérémonie d\'ouverture des GAA World Games en Irlande : on te propose de porter le drapeau gwenn ha du.',c:[
 {l:'Porter le drapeau',tag:'Panache',f:()=>{fx({rep:6,moral:8,cha:2});addTrait('public');return 'Tu défiles devant des milliers d\'Irlandais qui scandent « Brittany ! ». Frissons garantis.';}},
 {l:'Laisser l\'honneur au plus ancien',tag:'Collectif',f:()=>{fx({vest:6});return 'L\'ancien défile en larmes. Tu le filmes. Moment parfait.';}}]},
{id:'bzclash',m:'any',once:1,cat:'sel',when:()=>S.bz.lvl&&S.bz.caps>=6,t:()=>'Le sélectionneur veut te faire jouer à un poste qui n\'est pas le tien.',c:[
 {l:'Accepter pour l\'équipe',tag:'Sacrifice',f:()=>{fx({coach:6,tec:-1,men:2});return 'Tu galères au début, puis tu t\'y fais. Le sélectionneur ne l\'oubliera pas.';}},
 {l:'Dire non, poliment mais fermement',tag:'Patron',f:()=>{fx({coach:-6,cha:2});return 'Tu restes à ton poste. Tension palpable au rassemblement suivant.';}}]},
{id:'bzretire',m:'any',once:1,w:3,cat:'sel',when:()=>S.bz.lvl&&S.age>=32,t:()=>'Le sélectionneur te demande si tu continues avec la Bretagne. Les jeunes poussent fort.',c:[
 {l:'Continuer tant que les jambes suivent',tag:'Sacrifice',f:()=>{fx({forme:-4,rep:2});return 'Une campagne de plus sous le gwenn ha du.';}},
 {l:'Faire tes adieux à la sélection',f:()=>{S.bz.retired=1;fx({vie:6,forme:8,rep:4});return 'Dernier match, haie d\'honneur, larmes. Le Bro gozh n\'a jamais été aussi beau.';}}]},
{id:'erasmus',m:'bzh',once:1,w:2,cat:'life',when:()=>S.age>=18&&S.age<=22,t:()=>'Un Erasmus d\'un an à Galway est possible. Là-bas, le foot gaélique est une religion.',c:[
 {l:'Partir à Galway',tag:'Audacieux',f:()=>{S.flags.erasmus=1;S.cur.away=1;fx({tec:5,men:3,vie:4,boulot:4});addTrait('voyageur');return 'Tu joues dans un club local et tu progresses à vue d\'œil. On parle du « French lad » au pub.';}},
 {l:'Rester en Bretagne',tag:'Collectif',f:()=>{fx({rep:2,vest:3});return 'Ton club a besoin de toi cette saison.';}}]},
{id:'recruit',m:'bzh',once:1,cat:'club',t:()=>`Le club manque de monde pour aligner ${esc(S.bz.team)} au complet. Tu recrutes tes potes ?`,c:[
 {l:'Faire du recrutement',tag:'Collectif',f:()=>{const t=myT();t.str=clamp(t.str+4,0,93);fx({rep:4,vest:4});return 'Dix nouvelles têtes à l\'entraînement, dont un ancien rugbyman et un prof de yoga.';}},
 {l:'Se concentrer sur ton jeu',tag:'Sobre',f:()=>{fx({tec:2});return 'Tu bosses tes gammes en solo contre le mur du gymnase.';}}]},
{id:'school',m:'bzh',once:1,cat:'club',when:()=>S.age>=21,t:()=>'Tu peux lancer une école de foot gaélique pour les enfants de ta ville.',c:[
 {l:'Créer l\'école',tag:'Collectif',f:()=>{fx({rep:6,vie:5,cha:3,forme:-3});return 'Des gamins en maillot gwenn ha du le mercredi. Un petit demande si on peut marquer avec la tête.';}},
 {l:'Pas maintenant',f:()=>{fx({forme:2});return 'Plus tard, peut-être.';}}]},
{id:'rugby',m:'bzh',once:1,cat:'club',when:()=>S.age>=18&&S.age<=25&&S.phy>=55,t:()=>'Un club de rugby voisin a repéré ton gabarit et te propose de jouer chez eux.',c:[
 {l:'Rester au gaélique',tag:'Collectif',f:()=>{fx({rep:3});return 'Les mains ET les pieds : tu restes.';}},
 {l:'Une saison de rugby à côté',tag:'Audacieux',f:()=>{fx({phy:5,tec:-2});return 'Tu reviens plus costaud·e, et tu fais des rucks par réflexe.';}}]},
{id:'dublintour',m:'bzh',w:1,cat:'club',when:()=>S.age>=18,t:()=>'Tournée de pré-saison à Dublin avec ton club : matchs contre des clubs irlandais.',c:[
 {l:'Y aller',tag:'Audacieux',f:()=>{fx({tec:2,vie:2});if(S.niveau>=68)S.flags.scouted=1;return S.niveau>=68?'Un dirigeant irlandais prend ton numéro après le match…':V(['Grosse claque, grosse expérience, grosse soirée.','Défaite de 4 buts. Mais vous avez gagné le concours de chansons au pub.']);}},
 {l:'Économiser pour l\'Euro',tag:'Sobre',f:()=>{fx({boulot:2});return 'Budget serré, tu passes ton tour.';}}]},
{id:'coachirish',m:'bzh',once:1,cat:'prep',slot:'b',when:()=>S.age<=26,t:()=>'Un Irlandais installé près de chez toi, ancien de l\'équipe de comté, propose de t\'entraîner en individuel.',c:[
 {l:'Accepter',tag:'Patient',f:()=>{fx({tec:4,men:2});return 'Pied faible, solo, hand-pass : il reprend tout à zéro. Il dit « grand » toutes les deux phrases.';}},
 {l:'Décliner',f:()=>{fx({vie:2});return 'Tu préfères ton rythme.';}}]},
{id:'gouren',m:'bzh',once:1,cat:'prep',slot:'b',t:()=>'Ton oncle veut absolument t\'emmener au gouren (lutte bretonne) le dimanche matin.',c:[
 {l:'Essayer le gouren',tag:'Audacieux',f:()=>{fx({phy:4,men:1});return 'Appuis, équilibre, gainage : ton jeu au contact y gagne. Ton oncle est fier.';}},
 {l:'Garder le dimanche pour le gaélique',tag:'Sobre',f:()=>{fx({tec:1});return 'Le dimanche, c\'est match.';}}]},
{id:'trail',m:'bzh',once:1,cat:'prep',slot:'b',t:()=>'Pendant la trêve, une bande de copains te propose le trail des Monts d\'Arrée. 42 km de landes, de brume et de légendes.',c:[
 {l:'S\'inscrire',tag:'Sacrifice',f:()=>{fx({phy:3,men:2,forme:-4});return 'Tu as croisé l\'Ankou au Roc\'h Trevezel. Il t\'a doublé·e dans la descente.';}},
 {l:'Faire le ravitaillement en crêpes',tag:'Collectif',f:()=>{fx({vie:4,vest:3});return 'Tu sauves vingt coureurs de l\'hypoglycémie. Héros·ïne du jour.';}}]},
{id:'festnoz',m:'bzh',once:1,cat:'hyg',slot:'b',t:()=>'Pour financer le déplacement au tournoi européen, le club organise un fest-noz.',c:[
 {l:'Organiser à fond',tag:'Patron',f:()=>{fx({rep:4,cha:2,forme:-3});return 'Salle comble, an dro jusqu\'à 2h, budget bouclé.';}},
 {l:'Juste venir danser',tag:'Panache',f:()=>{fx({vie:4,vest:3});return 'Kouign-amann et plinn. Tes mollets travaillent plus qu\'à l\'entraînement.';}},
 {l:'Finir la soirée à la Coruff',tag:'Risqué',f:()=>{fx({vest:6,forme:-8});if(chance(0.5))addTrait('fetard');return 'Tu te réveilles dans le local du club, déguisé·e en bigoudène. Personne ne sait comment.';}}]},
{id:'minibus',m:'bzh',w:1,cat:'club',t:()=>'Le minibus du club tombe en panne sur la N165 avant un déplacement.',c:[
 {l:'Covoiturage dans la Twingo du coach',tag:'Collectif',f:()=>{fx({vest:3,forme:-3});return 'Sept dans une Twingo. Record du club battu, dos en compote.';}},
 {l:'Faire du stop en maillot',tag:'Audacieux',f:()=>{if(ch(0.5,'Audacieux')){fx({rep:3});return 'Un routier fan de rugby vous dépose devant le terrain. Il reste voir le match.';}fx({discipline:-1});return 'Arrivée à la mi-temps. Vous jouez la 2e en chaussettes mouillées.';}},
 {l:'Appeler ta grand-mère',f:()=>{fx({vie:3});return 'Elle arrive en 20 minutes avec un Kangoo et un far breton.';}}]},
{id:'pitch',m:'bzh',w:1,cat:'club',t:()=>'La mairie a réservé le terrain au club de foot pour un tournoi U13. Vous jouez où ?',c:[
 {l:'Sur le terrain de rugby',tag:'Sobre',f:()=>{fx({vest:1});return 'Poteaux en H : enfin de vrais poteaux de gaélique ! Presque.';}},
 {l:'Dans un champ prêté par un agriculteur',tag:'Audacieux',f:()=>{fx({phy:2});return 'Pente de 8 %, et quelques souvenirs bovins. Avantage terrain énorme.';}},
 {l:'Négocier avec le maire',tag:'Patron',f:()=>{fx({cha:2,rep:2});return 'Deux heures de palabres, une tournée de Coruff : vous récupérez le terrain.';}}]},
{id:'irishguy',m:'celt',once:1,cat:'club',t:()=>'Un Irlandais débarque au club et explique que « chez lui, on fait ça mieux ».',c:[
 {l:'L\'écouter',tag:'Patient',f:()=>{fx({tec:2,men:1});return 'Il avait raison sur à peu près tout. C\'est agaçant.';}},
 {l:'Le défier au lancer de crêpes',tag:'Bluff',f:()=>{fx({vie:3,cha:2});return 'Tu gagnes. Il reconnaît la supériorité bretonne, au moins là-dessus.';}}]},
{id:'ref_bzh',m:'bzh',once:1,cat:'club',when:()=>S.age>=20,t:()=>'Le comité cherche des arbitres. Tu passes la formation ?',c:[
 {l:'Oui',tag:'Collectif',f:()=>{fx({rep:3,discipline:3,men:2});return 'Tu découvres que tout le monde râle. Tout le temps. Contre toi.';}},
 {l:'Non merci',f:()=>{fx({vie:1});return 'Tu continues de râler contre les arbitres, comme tout le monde.';}}]},
{id:'president',m:'bzh',once:1,cat:'club',when:()=>S.age>=25,t:()=>'Assemblée générale : personne ne veut être président·e du club. Tous les regards se tournent vers toi.',c:[
 {l:'Accepter',tag:'Patron',f:()=>{fx({rep:6,cha:3,vie:-5,forme:-4});return 'Tu découvres les dossiers de subvention, les clés du local et la machine à crêpes en panne.';}},
 {l:'Aller aux toilettes au bon moment',tag:'Ruse',f:()=>{fx({vie:2});return 'À ton retour, le trésorier a été élu président. Il te fusille du regard.';}}]},
{id:'micro',m:'bzh',once:1,cat:'club',t:()=>'Le club veut faire les annonces de match en breton.',c:[
 {l:'Prendre le micro',tag:'Panache',f:()=>{fx({rep:3,cha:2});if(chance(0.5))addTrait('bretonnant');return 'Tu annonces chaque point avec un « Pal ! » vibrant. Le public adore.';}},
 {l:'Laisser faire ta grand-mère',f:()=>{fx({vie:3});return 'Elle commente aussi les fautes de l\'arbitre. En breton. Personne ne peut la sanctionner.';}}]},
{id:'bzmove',m:'bzh',w:2,cat:'move',when:()=>S.age>=20&&S.age<=34,t:()=>{
 const others=shuffle(clubsList().filter(c=>c!==myT().club));S.moveOpts=others.slice(0,2);S.moveParis=chance(0.35);
 return V([`Ton boulot de ${jobName().toLowerCase()} te propose une mutation.`,`Ta moitié trouve un super job ailleurs. Il faut peut-être déménager.`,'Tu en as marre de ta ville. Envie d\'air nouveau ?',`Ton entreprise ferme le site. On te propose un poste ailleurs.`]);},
 c:()=>[...S.moveOpts.map(c=>({l:`Partir à ${cityOf(c)} (club : ${c})`,tag:'Audacieux',f:()=>{relocateBz(c);fx({boulot:jobD().mobile?8:4,vie:-2,vest:-3});return V([`Cartons, galère, nouveau club. Tu atterris en ${esc(S.bz.team)}.`,`Les nouveaux coéquipiers t'accueillent avec un pot de bienvenue. Tu joueras en ${esc(S.bz.team)}.`]);}})),
 ...(S.moveParis?[{l:'Monter à Paris',tag:'Risqué',f:()=>{S.mode='fra';S.clubName='un club parisien';fx({boulot:12,vie:-4});return 'Métro, boulot, gaélique sur un synthétique coincé près du périph.';}}]:[]),
 {l:'Rester',tag:'Collectif',f:()=>{fx({vie:3,boulot:-3,vest:2});return 'Tu restes au pays. Le club respire.';}}]},
{id:'offer',m:'celt',once:1,w:3,cat:'club',when:()=>S.age>=18&&S.age<=28&&(S.niveau>=78||(S.flags.erasmus&&S.niveau>=73)||(S.flags.scouted&&S.niveau>=75)),t:()=>{S.offers=[];const pool=COUNTIES.filter(c=>!c.hidden&&tier(c)<=3);while(S.offers.length<2){const c=pick(pool);if(!S.offers.includes(c.k))S.offers.push(c.k);}return 'Un club irlandais te propose de venir jouer chez lui (avec un boulot sur place). Mais partir, c\'est renoncer au championnat breton… et sans doute à la sélection de Bretagne.';},
 c:()=>[...S.offers.map(k=>({l:`Signer dans un club de ${CTY(k).n}`,tag:'Audacieux',f:()=>{moveIreland(k);fx({rep:8,vie:-3});addTrait('voyageur');return `Direction ${CTY(k).n}. Tu deviens l'attraction de la paroisse : « the Breton lad/lass ».`;}})),
 {l:'Rester, la Bretagne d\'abord',tag:'Collectif',f:()=>{fx({rep:5,vie:3,moral:4});addTrait('bretonnant');return 'Tu restes un pilier du foot gaélique breton. Le sélectionneur de la Bretagne t\'envoie un texto : « Merci. »';}}]},
/* --- PARIS --- */
{id:'backhome',m:'fra',w:3,cat:'move',t:()=>'La Bretagne te manque. Le crachin, les crêpes, les ronds-points. Retour au pays ?',c:()=>[...shuffle(clubsList()).slice(0,2).map(c=>({l:`Rentrer à ${cityOf(c)} (club : ${c})`,f:()=>{relocateBz(c);fx({vie:6,boulot:-3,moral:5});return `Bienvenue à la maison. Tu reprends en ${esc(S.bz.team)}.`;}})),{l:'Rester à Paris',f:()=>{fx({boulot:3,vie:-2});return 'Encore un peu de métro.';}}]},
{id:'metro',m:'fra',w:1,cat:'life',t:()=>'Grève du RER le jour du match.',c:[
 {l:'Y aller en Vélib\'',tag:'Sacrifice',f:()=>{fx({phy:2,forme:-2});return '18 km de pédalage. Échauffement validé.';}},
 {l:'Sécher le match',f:()=>{fx({rep:-2,vie:2,coach:-4});return 'Ils ont perdu de 1 point. Merci pour rien.';}}]},
/* --- Communs --- */
{id:'tiktok',m:'any',once:1,cat:'media',when:()=>S.age>=17&&!S.afl.active,t:()=>'Ton point de l\'extérieur du pied passe en boucle sur Tebeo. La chaîne te propose une chronique hebdomadaire : « Le geste de la semaine ».',c:[
 {l:'Lancer ta chronique',tag:'Panache',f:()=>{fx({rep:5,cha:2,discipline:-2});addTrait('public');return 'Tutos, gestes techniques, test de protège-dents en direct. Tu as des fans jusqu\'à Carhaix, et même à Lorient.';}},
 {l:'Rester discret·e',tag:'Sobre',f:()=>{fx({discipline:2});return 'Tu laisses la vidéo vivre sa vie.';}}]},
{id:'reconv',m:'any',once:1,cat:'job',when:()=>S.age>=26&&!S.afl.active,t:()=>`Ras-le-bol de ton boulot : ${jobName().toLowerCase()}. Reconversion ?`,c:()=>{const opts=shuffle(JOBS.filter(j=>j.k!==S.job&&j.k!=='student'&&j.k!=='lyceen'&&!j.hidden)).slice(0,2);return [...opts.map(j=>({l:`Devenir ${(S.gender==='f'&&j.nf?j.nf:j.n).toLowerCase()}`,tag:'Audacieux',f:()=>{S.job=j.k;fx({vie:5,boulot:-4,moral:4});return V(['Nouveau départ. Ta mère explique ton nouveau métier à tout le village, avec des erreurs.','Formation, stress, puis soulagement. Tu respires.']);}})),
 {l:S.mode==='irl'?'Ouvrir un pub':'Ouvrir une crêperie',tag:'Risqué',f:()=>{fx({vie:4,boulot:3,vest:5,forme:-4});return S.mode==='irl'?'Le pub devient le QG du club. Tu bois une partie de tes bénéfices.':'Ta galette-saucisse devient légendaire. Le club y fête toutes ses victoires (et ses défaites).';}},
 {l:'Rester, c\'est kaem pas si mal',tag:'Sobre',f:()=>{fx({boulot:3});return 'Tu serres les dents. La paie tombe.';}}];}},
{id:'farmhouse',m:'any',once:1,cat:'life',when:()=>S.age>=24&&!S.afl.active,t:()=>'Tu achètes une vieille ferme à retaper. Le toit est « à revoir ». Les murs aussi.',c:[
 {l:'Tout faire soi-même',tag:'Sacrifice',f:()=>{fx({phy:3,vie:-3,forme:-6});return 'Tu soulèves plus de parpaings que de fonte. Ton gainage est exceptionnel.';}},
 {l:'Appeler des artisans',tag:'Patient',f:()=>{fx({boulot:-5,vie:3});return 'Trois devis, deux artisans, un seul qui vient. Normal.';}}]},
{id:'dog',m:'any',once:1,cat:'life',t:()=>'Un chien errant suit l\'équipe depuis trois matchs. Il est assis sur le banc.',c:[
 {l:'L\'adopter',f:()=>{fx({vie:6,moral:5});return V(['Tu l\'appelles « Poteau ». Il aboie à chaque point.','Il devient la mascotte officielle. Plus populaire que toi.']);}},
 {l:'Le confier au refuge',f:()=>{fx({moral:-1});return 'Il revient au match suivant. Il a choisi son équipe.';}}]},
{id:'quiet',m:'any',w:0.4,cat:'prep',t:()=>V(['Pré-saison tranquille. Comment tu occupes l\'hiver ?','Rien de spécial cette année. Enfin, pour l\'instant.']),c:[
 {l:['Course à pied sous la pluie','Footing dans la boue'],tag:'Sacrifice',f:()=>{fx({phy:2,forme:3});return 'Des kilomètres dans la boue. Ça forge.';}},
 {l:'Vacances',tag:'Patient',f:()=>{fx({vie:5,moral:3});return V(['Batteries rechargées.','Une semaine au soleil. Tu reviens rouge homard.']);}},
 {l:'Bosser pour monter en grade',tag:'Sobre',f:()=>{fx({boulot:6});return 'Ta carrière avance.';}}]}
];
function moveIreland(k){S.mode='irl';S.county=k;S.clubName=pick(PARISH);S.clubStr=ri(2,4);S.flags.playedIrl=1;S.bz.lvl=null;S.clubYears=0;}
function moveLondon(){S.county='lon';S.clubName=pick(LONDON_CLUBS);S.clubStr=ri(2,4);S.selected=false;S.everSelected=false;S.flags.london=1;S.clubYears=0;}
