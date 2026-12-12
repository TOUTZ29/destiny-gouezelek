# Destiny Gouezelek

Jeu de carrière de football gaélique, de la D3 bretonne à Croke Park. En ligne sur **https://destinygouezelek.com**.

## Organisation du dépôt

| Dossier / fichier | Rôle |
|---|---|
| `src/` | **Le code source du jeu.** `src/js/` contient les modules, assemblés dans l'ordre de `src/order.json`, entre `src/head.html` (styles) et `src/tail.html`. |
| `build.py` | Assemble le jeu : `python3 build.py --web` régénère `index.html` (le site) et `dist/claude/index.html` (la version pour Claude). |
| `web/webify.py` | Ce qui distingue le site de la version Claude : polices locales, aperçu de partage, appli installable, connexion Google, hors ligne. |
| `tests/` | Tests automatiques (carrières simulées, défis, reprise, migrations de sauvegarde). Leur `package.json` reste dans ce dossier pour ne pas perturber la publication Cloudflare. |
| Racine | Le site servi par Cloudflare Pages : `index.html` (généré, ne pas modifier à la main), `cloud.js` (Google/Firebase), `sw.js` (hors ligne), `fonts/`, `icons/`, `mentions-legales.html`… |

## Modifier le jeu

1. Modifier ou ajouter un module dans `src/js/` (un nouveau fichier doit aussi être ajouté à `src/order.json`, avant `990-demarrage.js`).
2. Dans `tests/` : `npm install` (une seule fois), puis `npm test` : tout doit être ✅.
3. `python3 build.py --web` pour régénérer `index.html`.
4. Committer `src/` **et** `index.html`. Cloudflare publie la branche `main` automatiquement ; les autres branches ont une adresse d'aperçu.

Si le format des sauvegardes change, augmenter `SAVE_V` et ajouter une migration dans `src/js/440-sauvegardes-versionnees.js`.
