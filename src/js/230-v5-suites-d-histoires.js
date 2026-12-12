/* ================= v5 : suites d'histoires ================= */
const ARCS=[
 {id:'biz2',m:'any',once:1,w:3,cat:'job',arc:()=>`${S.mode==='irl'?'le pub':'la crêperie'} (${S.flags.biz})`,when:()=>S.flags.biz&&S.year>=S.flags.biz+2,t:()=>S.mode==='irl'?'Ton pub tourne bien… trop bien : le comté entier y vient fêter les victoires, et toi tu sers jusqu\'à 2h.':'Ta crêperie tourne bien… trop bien : tout le club y fête les victoires, et toi tu es au billig jusqu\'à minuit.',c:[
  {l:'Embaucher quelqu\'un',tag:'Sobre',f:()=>{fx({boulot:-4,forme:6});return 'Tu respires enfin. Ta galette n\'est plus tout à fait la même, mais tes jambes oui.';}},
  {l:'Continuer seul·e, c\'est ton bébé',tag:'Sacrifice',f:()=>{fx({boulot:6,forme:-10,vie:-4});return 'Tu dors 5 heures par nuit. Le coach te trouve « un peu gris ».';}},
  {l:'Vendre et te concentrer sur le terrain',tag:'Audacieux',f:()=>{fx({boulot:8,forme:8,vest:-3});return 'Tu vends à bon prix. Le club perd son QG. Certains ne te le pardonnent pas.';}}]},
 {id:'mamie2',m:'any',once:1,w:3,cat:'life',arc:()=>`ta grand-mère (${S.flags.mamie})`,when:()=>S.flags.mamie&&S.year>=S.flags.mamie+1,t:()=>'Ta grand-mère est revenue au stade… avec une banderole contre toi.',c:[
  {l:'Lui apporter des fleurs à la mi-temps',tag:'Collectif',f:()=>{fx({vie:8,moral:5});return 'Elle range la banderole. Elle en sort une autre : « Mon petit-enfant, ma fierté ». Réconciliation.';}},
  {l:'Marquer et lui dédier le point',tag:'Panache',f:()=>{fx({cha:2,moral:3});return 'Elle applaudit. Discrètement. Puis très fort.';}},
  {l:'Faire comme si de rien n\'était',tag:'Sobre',f:()=>{fx({vie:-5});return 'La banderole reste. Toute la saison.';}}]},
 {id:'farm2',m:'any',once:1,w:3,cat:'life',arc:()=>`la vieille ferme (${S.flags.farm})`,when:()=>S.flags.farm&&S.year>=S.flags.farm+2,t:()=>'Le toit de ta vieille ferme s\'effondre la veille d\'un match important.',c:[
  {l:'Bâcher toute la nuit',tag:'Sacrifice',f:()=>{fx({forme:-12,vie:3});return 'Tu joues le lendemain avec des échardes plein les mains.';}},
  {l:'Appeler le club à l\'aide',tag:'Collectif',f:()=>{fx({vest:6,forme:-4});return 'Quinze coéquipiers débarquent avec des bâches et une glacière. Le toit tient. L\'équipe aussi.';}},
  {l:'Aller au match, on verra après',tag:'Risqué',f:()=>{if(chance(0.5)){fx({moral:2});return 'Il n\'a pas plu. Miracle breton.';}fx({vie:-10,boulot:-6});return 'Il a plu. Évidemment. Ton salon est une piscine.';}}]},
 {id:'galway2',m:'celt',once:1,w:3,cat:'club',arc:()=>'Erasmus à Galway',when:()=>S.flags.erasmus&&S.age>=23,t:()=>'Ton ancien club de Galway t\'écrit : ils jouent la finale du comté et il leur manque un joueur. Ils paient le billet.',c:[
  {l:'Prendre le ferry de Roscoff',tag:'Audacieux',f:()=>{fx({rep:4,forme:-4,vest:-2});if(chance(0.5))return 'Vous gagnez ! On t\'appelle désormais « the Breton legend » dans tout le Connemara.';return 'Finale perdue, mais quelle soirée au pub ensuite.';}},
  {l:'Rester : ton club a besoin de toi',tag:'Collectif',f:()=>{fx({vest:5});return 'Tu suis le match en direct sur ton téléphone. Ils gagnent. Sans toi.';}}]},
 {id:'love2',m:'any',once:1,w:3,cat:'life',arc:()=>`ton coup de foudre (${S.flags.love})`,when:()=>S.flags.love&&S.year>=S.flags.love+2,t:()=>'Mariage en vue ! Seul problème : la date choisie tombe le jour d\'une finale.',c:[
  {l:'Décaler le mariage',tag:'Sacrifice',f:()=>{if(chance(0.5)){fx({vie:4});return 'Ta moitié accepte… en échange d\'un voyage de noces très cher.';}fx({vie:-12,moral:-8});return 'Ta moitié ne digère pas. Ambiance glaciale pour des mois.';}},
  {l:'Se marier, le match attendra',tag:'Collectif',f:()=>{fx({vie:12,moral:6,coach:-6});return 'Plus beau jour de ta vie. Le score de la finale, tu l\'apprends au dessert.';}},
  {l:'Se marier en crampons et filer au match',tag:'Panache',f:()=>{fx({vie:6,cha:3,forme:-8});addTrait('public');return 'Photo du mariage en maillot, sprint jusqu\'au stade : les journaux adorent.';}}]},
 {id:'diwan2',m:'any',once:1,w:3,cat:'media',arc:()=>'les potes de Diwan',when:()=>S.mentor==='diwan'&&S.age>=20,t:()=>'Les potes de Diwan lancent un podcast en breton sur le foot gaélique et te veulent comme invité·e permanent·e.',c:[
  {l:'Accepter, micro en main',tag:'Panache',f:()=>{fx({cha:4,rep:3,forme:-3});S.flags.podcast=S.year;return 'Premier épisode : 47 auditeurs, dont ta grand-mère 30 fois. C\'est un début.';}},
  {l:'Juste un épisode',tag:'Sobre',f:()=>{fx({cha:1});return 'Tu racontes ton premier match. Tout le monde pleure de rire.';}}]},
 {id:'diwan3',m:'any',once:1,w:3,cat:'media',arc:()=>`le podcast (${S.flags.podcast})`,when:()=>S.flags.podcast&&S.year>=S.flags.podcast+2,t:()=>'Votre podcast en breton cartonne : France 3 veut en faire une émission télé.',c:[
  {l:'Foncer à la télé',tag:'Audacieux',f:()=>{fx({rep:6,boulot:5,forme:-6});return 'Tu deviens « la tête du gaélique à la télé ». Ta coiffure fait débat.';}},
  {l:'Rester indépendant·e',tag:'Sobre',f:()=>{fx({cha:2,vest:3});return 'Le podcast garde son âme. Et ses 3 000 auditeurs fidèles.';}}]},
 {id:'tiktok2',m:'any',once:1,w:3,cat:'media',arc:()=>`ta chronique sur Tebeo (${S.flags.tiktok})`,when:()=>S.flags.tiktok&&S.year>=S.flags.tiktok+2,t:()=>'Ta chronique sur Tebeo cartonne. Un sponsor propose de payer tes déplacements… si tu filmes chaque vestiaire pour l\'émission.',c:[
  {l:'Signer, contenu !',tag:'Risqué',f:()=>{fx({boulot:6,rep:3,vest:-10,coach:-6});return 'Le vestiaire te surnomme « la caméra ». Ce n\'est pas affectueux.';}},
  {l:'Refuser, le vestiaire est sacré',tag:'Collectif',f:()=>{fx({vest:6});return 'Tes coéquipiers t\'offrent une bière. Hors caméra.';}}]},
 {id:'rival2',m:'any',once:1,w:3,cat:'club',arc:()=>`la guerre avec ${S.rival.n}`,when:()=>S.flags.rivalBeef&&S.year>=S.flags.rivalBeef+2,t:()=>`Coup de théâtre : ${esc(S.rival.n)} signe dans ton club. Vous allez partager le même vestiaire.`,c:[
  {l:'Enterrer la hache de guerre',tag:'Collectif',f:()=>{fx({vest:5,men:2});return 'Au bout de trois semaines, vous combinez comme des jumeaux. La presse est déçue.';}},
  {l:'Lui faire comprendre qui est chez qui',tag:'Vice',f:()=>{fx({vest:-6,coach:-4});S.cur.lb=(S.cur.lb||0)-3;return 'Ambiance électrique. Les résultats s\'en ressentent.';}},
  {l:'{Le} défier en duel de frappes à l\'entraînement',tag:'Panache',f:()=>{if(ch(0.5,'Panache')){fx({rep:3,cha:2});return 'Tu gagnes 10 à 8. {Il} paie les crêpes.';}fx({moral:-5});return '{Il} gagne 10 à 3. {Il} ne te laissera jamais oublier.';}}]}];

function arcFlag(id,i,l){const F=S.flags,y=S.year;
 if(id==='tiktok'&&i===0)F.tiktok=y;if(id==='lecogcoach')F.lecogRet=y;if(id==='reconv'&&/pub|crêperie/.test(l))F.biz=y;if(id==='farmhouse')F.farm=y;
 if(id==='love'&&i===0)F.love=y;if(id==='discip'&&i===0)F.mamie=y;if(id==='rivalev'&&i===0)F.rivalBeef=y;}
