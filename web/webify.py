"""Transforme la version Claude du jeu en version site :
polices hébergées sur le site, balises de partage, appli installable, connexion Google (cloud.js) et hors ligne (sw.js)."""
DOM = 'https://destinygouezelek.com'
DESC = "Jeu de carrière de football gaélique : de 16 ans à la retraite, du championnat de Bretagne à Croke Park. Chaque choix compte."
FONTS_GOOGLE = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
                '<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">')
HEAD_SITE = f'''<meta name="description" content="{DESC}">
<meta name="theme-color" content="#0b1c14">
<link rel="canonical" href="{DOM}/">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Gouezelek">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="Destiny Gouezelek">
<meta property="og:title" content="Destiny Gouezelek : ta carrière de football gaélique">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{DOM}/">
<meta property="og:image" content="{DOM}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/oswald-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts.css">'''
SCRIPTS_SITE = ('<script src="cloud.js"></script>\n<script src="classement.js"></script>\n'
                "<script>if('serviceWorker' in navigator&&isSecureContext&&location.protocol!=='file:')"
                "addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));</script>\n")

def webify(html):
    swaps = [
        (FONTS_GOOGLE, HEAD_SITE),
        ('>Crédits</a></p>', '>Crédits</a> · <a href="mentions-legales.html" style="color:inherit;opacity:.6;font-size:13px">Mentions légales</a></p>'),
        ('Recolorées et assemblées pour les blasons des clubs.</p>',
         'Recolorées et assemblées pour les blasons des clubs.</p>\n<p>Polices : Oswald et Inter, sous licence SIL Open Font License.</p>\n'
         '<p><a href="mentions-legales.html" style="color:#f2c14e">Mentions légales</a></p>'),
        ('</body>', SCRIPTS_SITE + '</body>'),
    ]
    for old, new in swaps:
        if old not in html:
            raise ValueError('Point d\'ancrage introuvable : ' + old[:60])
        html = html.replace(old, new)
    return html
