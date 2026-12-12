/* ================= v7 : nouvelles du championnat (sans répétition) ================= */
const NEWS=[
 {id:'n_pao',g:'any',t:"Le gardien des C'hwibu, Pao Schmeichel, est élu meilleur gardien de Bretagne. Au Timonno, on chante BIKEN DA UNAN jusqu'à la fermeture."},
 {id:'n_lulu',g:'any',t:"Lulu Ganache, de Nantes, inscrit le plus beau but de l'année : un retourné acrobatique… depuis sa moitié de terrain."},
 {id:'n_dragons',g:'any',when:()=>S.flags.dragons&&S.year>=S.flags.dragons+2,t:"Les Dragons du Trégor enchaînent deux montées et démarrent la saison en trombe. La Bretagne tremble. Davy O'Gall : « L'équipe qu'on n'attendait pas. »"},
 {id:'n_bagarre',g:'any',t:"Bagarre générale entre Brest et Quimper. L'entraîneur de Kerne aurait déclaré : « Brest, c'est même pas la Bretagne. » La commission de discipline cherche encore ses lunettes."},
 {id:'n_hymne',g:'any',t:"Les Hundred Degrees signent le nouvel hymne de l'équipe de Bretagne : « J'habite à Nantes ou Quimper-Gare »."},
 {id:'n_ribot',g:'any',t:"Plusieurs clubs adoptent la méthode Tangi Le Ribot : « Personne ne touche le ballon avant d'avoir vomi. » L'intensité des matchs s'en ressent.",fx:()=>S.bz.teams&&S.bz.teams.forEach(t=>t.str+=rf(-1,2))},
 {id:'n_grogenn',g:'any',t:"Rory Grogenn, ancien MVP du All-Ireland, signe à Rostrenen à la surprise générale : « Je suis tombé amoureux du Kreiz Breizh au Festival Fisel. » Le club privatise le Ty Diven's. Rostrenen, candidat crédible au titre ?",fx:()=>S.bz.teams&&S.bz.teams.forEach(t=>{if(t.club==='Rostrenen')t.str+=9;})},
 {id:'n_autsen',g:'any',t:"Jubilé pour la légende Anthony Autsen, qui quitte Brest pour créer son académie en Vendée : « Le Puy du Foot Gaélique »."},
 {id:'n_3544',g:'m',t:"Le match pour le titre Rennes-Nantes se termine sur le score de 35 à 44. Un hommage à leur département avant tout. Vannes et Lorient prennent note."},
 {id:'n_tebeo',g:'any',t:"Tebeo annonce l'acquisition des droits de diffusion. Grâce à Wogen N'doye, tous les matchs seront commentés en breton."},
 {id:'n_amical',g:'any',t:"Le match amical C'hwibu-Lorient rassemble plus de 2 000 personnes. Le Timonno est en rupture de Coruff."},
 {id:'n_guena',g:'m',t:"Meal Guena est élu joueur de l'année. Saint-Brieuc déclare le jour férié."},
 {id:'n_silerot',g:'f',t:"Marine Silerot, de Lorient, est meilleure buteuse du championnat pour la troisième année de suite. Les gardiennes demandent une loi spéciale."},
 {id:'n_wogen',g:'any',t:"Wogen N'doye essaie d'appeler tous les Trégorois d'origine pour son nouveau club. Certains ont changé de numéro."},
 {id:'n_josselan',g:'m',t:"Marvin Josselan a encore marqué 3-08 ce week-end. Les défenseurs de D1 demandent une cellule psychologique."},
 {id:'n_regnat',g:'any',t:"L'arbitre Fabrice Regnat a sorti 14 cartons en un match. Record de Bretagne. Il vise l'Europe."},
 {id:'n_pono',g:'m',t:"Pono a enrhumé toute une défense. Les pharmacies de Brest sont en rupture de stock."},
 {id:'n_paulerwan',g:'any',t:"Paul-Erwan a fait 62 passes de suite à l'échauffement. Seul. Contre un mur."},
 {id:'n_tramor',g:'m',t:"Elawen Tramor a porté deux coéquipiers jusqu'au vestiaire. Un sous chaque bras."},
 {id:'n_quellack',g:'m',t:"Jérôme Quellack aurait été flashé sur un terrain. À pied."},
 {id:'n_buvette',g:'any',t:"La buvette de Liffré a vendu 400 galettes-saucisses en un après-midi. Le record tenait depuis 2019."},
 {id:'n_drone',g:'any',t:"Un club filme désormais ses matchs au drone. Le drone a été intercepté par un mark à la 30e."},
 {id:'n_kouign',g:'any',t:"Un joueur de D3 a été suspendu un match pour avoir mangé un kouign-amann pendant le temps additionnel."},
 {id:'n_mouette',g:'any',t:"Match interrompu à Saint-Coulomb : une mouette a volé le ballon. Elle n'a pas été rattrapée."},
 {id:'n_licences',g:'any',t:"La fédération annonce un record de licenciés en Bretagne. Le secrétaire a dû racheter un classeur."},
 {id:'n_mariage',g:'any',t:"Deux joueurs de clubs rivaux se marient. Les deux familles refusent de s'asseoir du même côté."},
 {id:'n_bus',g:'any',t:"Le car d'un club s'est trompé de Plomeur : il a fini à Ploemeur. Échauffement sur le parking, coup d'envoi avec une heure de retard."},
 {id:'n_vache',g:'any',t:"Un terrain de D3 doit être partagé avec un troupeau le dimanche matin. Les vaches ont gagné le tirage au sort."},
 {id:'n_fest',g:'any',t:"Un fest-noz est organisé à la mi-temps d'un match à Carhaix. La deuxième mi-temps n'a jamais repris."},
 {id:'n_maillot',g:'any',t:"Un club sort son nouveau maillot. Il est jaune et noir, comme 80 % des clubs de Bretagne…"},
 {id:'n_irl',g:'any',t:"Une délégation de Cork est venue observer le championnat breton. Ils sont repartis avec des recettes de crêpes et pas de joueur."},
 {id:'n_kreiz',g:'any',t:"Le Kreiz Breizh réclame un club en D1. « On a les montagnes, on a le terrain, il manque juste neuf joueurs. »"},
 {id:'n_selfie',g:'f',t:"Une joueuse de Vannes a signé un autographe sur un kig ha farz. Le propriétaire refuse de le manger."},
 {id:'n_brouguet2',g:'f',t:"Clémentine Brouguet a encore planté un triplé. On ne la dit plus blessée, on la dit inévitable."},
 {id:'n_chouette',g:'f',t:"Les Chouettes Gallèses ont gagné un match en jouant à huit. La neuvième était coincée dans un bouchon sur la rocade."}
];
function newsLine(gk){
 S.gseen=S.gseen||{};
 if(gk==='bzh'||gk==='fra'){const pool=NEWS.filter(n=>!S.gseen[n.id]&&(n.g==='any'||n.g===S.gender)&&(!n.when||n.when()));if(pool.length){const n=pick(pool);S.gseen[n.id]=1;if(n.fx)n.fx();return n.t;}}
 const k='g_'+gk;S.gseen[k]=S.gseen[k]||[];let pool=GOSSIP[gk].filter(x=>!S.gseen[k].includes(x));if(!pool.length){S.gseen[k]=[];pool=GOSSIP[gk];}const x=pick(pool);S.gseen[k].push(x);return x;
}
