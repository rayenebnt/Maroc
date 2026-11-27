# Maquette — Azul, média du Souss-Massa

Maquette du futur site (nom provisoire « Azul »), réalisée d'après [`PROMPT_MAQUETTE.md`](../PROMPT_MAQUETTE.md).

## État d'avancement

| Étape | Contenu | État |
|---|---|---|
| 1. Direction artistique | Planche : deux variantes de page d'accueil, trois pistes de logo, palette, typographies FR / AR / EN, motifs, arcs, composants, photographie | **À valider** |
| 2. Accueil | Page d'accueil complète en FR, AR et EN, mobile et ordinateur | À venir |
| 3. Pages intérieures | Article, rubrique, podcasts, vidéos, météo et infos pratiques, agenda, découvrir | À venir |
| 4. Finitions | Tests, vidéo de démonstration, fichier unique final, lien de partage | À venir |

## Fichiers

| Fichier | Usage |
|---|---|
| `azul-direction-artistique.html` | **À envoyer au client** : un seul fichier (3,9 Mo), s'ouvre par double-clic, fonctionne hors ligne |
| `apercus/etape-1/` | Captures HD : ordinateur et mobile, en français et en arabe, thème clair et sombre |
| `direction-artistique.html` + `assets/` | Source de la planche (HTML, CSS et JavaScript natifs, sans framework) |
| `assets/css/charte.css`, `assets/js/charte.js`, `assets/js/motifs.js` | Charte commune, réutilisée par la page d'accueil (étape 2) |
| `build.py` | Régénère les fichiers uniques après une modification : `python3 build.py` |
| `outils/photos.py`, `outils/photos.json` | Recherche, recadrage et crédits des photos provisoires |
| `outils/captures.cjs`, `outils/plan-etape-1.json` | Captures HD des aperçus : `node outils/captures.cjs direction-artistique.html apercus/etape-1 outils/plan-etape-1.json` |
| `CREDITS.md` | Auteurs et licences des photos |

## Charte

- **Couleurs** : sable `#F6F0E6` (fond), encre `#141A26` (texte), terre de Taroudant `#B4532F` (principale), bleu des barques `#1F5A8C` (secondaire), safran `#E2A13B` (accent), vert argan `#2F6B52`, rouge henné `#C8372D` (réservé au direct et aux alertes), nuit atlantique `#0B1220` (thème sombre).
- **Typographies** (licence SIL OFL, intégrées) : Fraunces et Inter (latin), El Messiri, IBM Plex Sans Arabic et Amiri (arabe), Noto Sans Tifinagh (logo).
- **Signature** : l'arc (plein cintre, outrepassé, brisé), calculé à la taille de chaque image ; motifs calculés (étoile khatam, rosace à douze branches, losanges de Tiznit, moucharabieh, grain de tadelakt).
- **Trois langues** : changement instantané, arabe en vrai RTL (mise en page en miroir), mois marocains, date hégirienne, heure du Maroc (Africa/Casablanca), espaces insécables du français.

## Mesures (Chromium sans carte graphique)

- Aucune erreur JavaScript ; aucun débordement horizontal de 360 à 1920 px, en FR, AR et EN, en clair et en sombre.
- Affichage principal : 0,2 s sur ordinateur, 0,5 s sur mobile avec processeur ralenti ×4 (fichier unique). Décalage de mise en page : 0,001.
- 60 images/s pendant les animations. Animations en pause hors écran et onglet caché, coupées si l'utilisateur réduit les animations.
- Accessibilité : aucune violation WCAG 2.2 AA (axe-core 4.10) en FR clair, AR sombre et EN clair ; contrastes calculés en direct sur la planche.

## Limites de la maquette

- **Nom et logo provisoires** (« Azul ») ; les trois pistes de logo sont des propositions.
- **Photos provisoires** de Wikimedia Commons (licences libres, voir `CREDITS.md`), à remplacer par les photos et vidéos du client. La photo des arganiers vient de la région d'Essaouira.
- **Textes, chiffres, horaires de prière, météo** : exemples vraisemblables, sans déclaration attribuée à une personne réelle.
- **Traductions arabe et anglaise** à faire relire par des locuteurs natifs avant la mise en ligne.
- Le lecteur de podcast simule la lecture (pas de son).
