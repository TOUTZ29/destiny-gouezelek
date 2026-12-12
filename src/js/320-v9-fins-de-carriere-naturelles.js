/* ================= v9 : fins de carrière naturelles ================= */
const EV9=[
{id:'bodystop',m:'any',once:1,w:3,cat:'life',when:()=>S.age>=39,t:()=>"Réveil un lundi matin : tout fait mal. Le kiné te regarde longuement. « Tu sais, personne ne t'en voudra si tu t'arrêtes. »",c:[
 {l:'Annoncer que cette saison sera la dernière',tag:'Sobre',f:()=>{S.flags.retireNow=1;fx({moral:5,vie:6});return "Tu le dis au vestiaire. Silence, puis une salve d'applaudissements. Il te reste une saison pour tout donner.";}},
 {l:'Continuer, tant que ça tient',tag:'Sacrifice',f:()=>{fx({forme:-8,phy:-2});return 'Tu serres les dents. Les escaliers deviennent tes pires adversaires.';}},
 {l:'Passer en réserve, pour le plaisir',tag:'Patient',f:()=>{S.status='R';fx({forme:6,moral:3});return 'Moins de pression, plus de rigolade. Tu redécouvres pourquoi tu jouais.';}}]},
{id:'kidsweekend',m:'any',once:1,w:3,cat:'life',when:()=>S.age>=35&&S.vie<70,t:()=>"Ton enfant te demande pourquoi tu n'es jamais là le dimanche. Il n'y a pas de bonne réponse.",c:[
 {l:'Raccrocher à la fin de la saison',tag:'Collectif',f:()=>{S.flags.retireNow=1;fx({vie:12,moral:4});return 'Tu promets. Tu tiendras parole. Les dimanches deviennent des matchs de foot dans le jardin.';}},
 {l:'Emmener toute la famille aux matchs',tag:'Panache',f:()=>{fx({vie:6,forme:-3});return 'Ton enfant devient la mascotte non officielle du club. Il connaît déjà toutes les insultes de tribune.';}},
 {l:'Expliquer que le club, c\'est sacré',tag:'Risqué',f:()=>{fx({vie:-10,moral:-4});return 'Il hoche la tête. Il ne te pose plus la question. C\'est pire.';}}]},
{id:'coachoffer',m:'any',once:1,w:2,cat:'job',when:()=>S.age>=37,t:()=>"Un club te propose de devenir entraîneur·e principal·e dès la saison prochaine. À condition de raccrocher les crampons.",c:[
 {l:'Accepter : place au banc',tag:'Patron',f:()=>{S.flags.retireNow=1;fx({cha:4,rep:3});return 'Tu signes. Il te reste une saison pour apprendre à crier sur des gens.';}},
 {l:'Refuser, tu as encore des jambes',tag:'Audacieux',f:()=>{fx({moral:3});return 'Ils te rappelleront. Les jambes, elles, ne te rappelleront rien.';}},
 {l:'Devenir entraîneur·e-joueur·se',tag:'Malin',f:()=>{fx({cha:3,forme:-4});return 'Tu te remplaces toi-même à la 60e. Tu te félicites pour ton entrée.';}}]}
];
