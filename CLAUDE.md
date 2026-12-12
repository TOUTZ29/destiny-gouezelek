# Règles du projet Destiny Gouezelek

Ces règles valent pour toute personne (ou IA) qui modifie le jeu.

## Code
- Ne jamais modifier `index.html` à la main : il est généré par `python3 build.py --web` à partir de `src/`.
- Tout le hasard du jeu passe par `R()` (et `ri`, `rf`, `pick`, `chance`, `shuffle`). **Jamais `Math.random` dans la logique de jeu** : les défis entre amis reposent sur une graine qui doit rejouer exactement la même carrière.
- Lancer `npm test` (dans `tests/`) avant chaque commit. Ne pas mettre de `package.json` à la racine : Cloudflare tenterait de construire le site. Ajouter un test quand on ajoute une mécanique.
- Changement du format de sauvegarde : augmenter `SAVE_V` et écrire une migration (voir `440-sauvegardes-versionnees.js`). Ne jamais faire perdre sa progression à un joueur.

## Écriture et game design
- Référence : Destiny Eleven (destinyeleven.com).
- Écrire « kaem » au lieu de « quand même ». Écrire « la Coruff » : toujours avec la majuscule, au féminin.
- Mode féminin entièrement accordé (utiliser `{e}`, `·e`, et les accords gérés par `gTxt`).
- Rien autour de l'alcool avant 18 ans.
- Le tempérament augmente les chances d'un choix sans jamais garantir le résultat. Les couleurs des tags de choix sont fixes par famille de tempérament : jamais vert ou rouge pour indiquer le bon choix.
- Pas de plateau de progression ; carrières jusqu'à 48 ans.
- Bretagne : 9 contre 9, championnat 60 min, Coupe de Bretagne et Coupe du monde 20 min. Irlande : 15 contre 15. Le côté Bretagne ne doit jamais être d'office moins bien que l'Irlande.
- Pas plus de changements de club qu'aujourd'hui (choix de l'auteur).
- Le Pack Supporter reste purement décoratif : rien de payant ne donne d'avantage en jeu.
