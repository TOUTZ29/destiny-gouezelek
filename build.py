#!/usr/bin/env python3
"""Assemble le jeu à partir de src/.

  python3 build.py         -> dist/claude/index.html  (version pour l'artifact Claude)
  python3 build.py --web   -> index.html à la racine  (version du site destinygouezelek.com)

Le site est servi tel quel depuis la racine du dépôt par Cloudflare Pages :
après une modification dans src/, lancer `python3 build.py --web` puis committer index.html.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(ROOT, *a)

def game():
    order = json.load(open(P('src', 'order.json'), encoding='utf-8'))
    js = '\n'.join(open(P('src', 'js', f), encoding='utf-8').read() for f in order)
    return open(P('src', 'head.html'), encoding='utf-8').read() + '\n' + js + '\n' + open(P('src', 'tail.html'), encoding='utf-8').read()

if __name__ == '__main__':
    html = game()
    os.makedirs(P('dist', 'claude'), exist_ok=True)
    open(P('dist', 'claude', 'index.html'), 'w', encoding='utf-8').write(html)
    print('dist/claude/index.html', len(html), 'caractères')
    if '--web' in sys.argv:
        sys.path.insert(0, P('web'))
        from webify import webify
        open(P('index.html'), 'w', encoding='utf-8').write(webify(html))
        print('index.html (site) mis à jour')
        # Le cache hors ligne change de nom à chaque nouvelle version des fichiers du site : les joueurs reçoivent la mise à jour.
        import hashlib, re
        h = hashlib.sha256()
        for f in ['index.html', 'cloud.js', 'classement.js', 'fonts.css', 'manifest.webmanifest']:
            h.update(open(P(f), 'rb').read())
        sw = open(P('sw.js'), encoding='utf-8').read()
        sw = re.sub(r"const CACHE='[^']*';", "const CACHE='gouezelek-" + h.hexdigest()[:10] + "';", sw)
        open(P('sw.js'), 'w', encoding='utf-8').write(sw)
        print('sw.js : cache', h.hexdigest()[:10])
