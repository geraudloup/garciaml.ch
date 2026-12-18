# garciaml.ch

Site vitrine bilingue (FR / EN) de **Garcia ML** — **Dr. Mélanie Garcia, PhD**, consultante indépendante à Lausanne, Suisse (édition scientifique ouverte, IA appliquée à la neuro-imagerie et conseil recherche).

## Structure

- `index.html` — page unique bilingue (FR par défaut, bascule EN instantanée, support `?lang=en` / `?lang=fr` et mise en page optimisée pour l'impression PDF)
- `styles.css` — feuille de style autonome (charte prune `#3F233A`, sarcelle `#1E6B73`, papier `#FAF8F5`)
- `app.js` — bascule de langue FR/EN sans dépendance
- `assets/gml-mark.svg` — monogramme et favicon SVG

## Déploiement GitHub Pages & Cloudflare

Le dépôt est publié sur GitHub Pages (`main` / racine `/`).

Pour relier le domaine `garciaml.ch` depuis le compte Cloudflare qui gère actuellement la zone (`newgaze.company@gmail.com`, serveurs DNS `arnold.ns.cloudflare.com` / `sandy.ns.cloudflare.com`) :

- Soit configurer le Worker / proxy Cloudflare pour servir `https://geraudloup.github.io/garciaml.ch/` (sans activer de Custom Domain côté GitHub Pages si le routage se fait par Worker) ;
- Soit transférer/forker ce dépôt sous `garciaml/garciaml.ch` lorsque Mélanie souhaitera le reprendre directement sur son compte GitHub.
