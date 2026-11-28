# Maquette — Azul, média du Souss-Massa

Maquette du futur site (nom provisoire « Azul »), réalisée d'après [`PROMPT_MAQUETTE.md`](../PROMPT_MAQUETTE.md).

## État d'avancement

| Étape | Contenu | État |
|---|---|---|
| 1. Direction artistique | Planche : variantes d'accueil, pistes de logo, palette, typographies FR / AR / EN, motifs, arcs, composants, photographie | **Validée le 27/11/2026** |
| 2. Accueil | Page d'accueil complète en FR, AR et EN, mobile et ordinateur, thèmes clair et sombre | **À valider** |
| 3. Pages intérieures | Article, rubrique, podcasts, vidéos, météo et infos pratiques, agenda, découvrir | À venir |
| 4. Finitions | Vidéo de démonstration, fichier unique final, relectures | À venir |

**Choix retenus (étape 1)** : variante A « Fenêtre », logo piste 1 (étoile khatam), palette et typographies telles quelles,
motif **Tiznit à l'essai**, région : **tout le Souss-Massa** (six préfectures et provinces).

**Retours du 28/11/2026** : plus aucun bouton doré (tous en terre de Taroudant) ; motif Tiznit en fond sur toute la page.

## Fichiers

| Fichier | Usage |
|---|---|
| `azul-maquette.html` | **Page d'accueil à envoyer au client** : un seul fichier (4,2 Mo), s'ouvre par double-clic, fonctionne hors ligne |
| `azul-direction-artistique.html` | Planche de direction artistique, avec les choix retenus (3,9 Mo) |
| `apercus/etape-2/`, `apercus/etape-1/` | Captures HD : ordinateur et mobile, français, arabe et anglais, clair et sombre, états interactifs |
| `index.html` | Source de l'accueil : squelette léger, sections construites à partir des données |
| `direction-artistique.html` | Source de la planche |
| `assets/js/donnees.js` | **Contenus de démonstration** en trois langues, organisés comme les collections du futur CMS |
| `assets/js/gabarits.js` | Gabarits des sections (HTML généré dans la langue courante, textes marqués `data-t`) |
| `assets/js/site.js` | Comportements : en-tête, méga-menus, recherche, menu mobile, lecteur, cookies, filtres, carte… |
| `assets/js/charte.js`, `assets/js/motifs.js` | Socle commun : thème, langues, arcs, motifs, carrousels, prières, lecteur |
| `assets/css/charte.css`, `site.css`, `accueil.css` | Charte, éléments communs du site, sections de l'accueil |
| `assets/js/carte-souss.js` | Carte schématique des six préfectures et provinces (générée par `outils/carte.py`) |
| `build.py` | Régénère les fichiers uniques : `python3 build.py` (`--artifact DOSSIER` : variante pour un lien de partage) |
| `outils/captures.cjs` + `plan-etape-*.json` | Captures HD : `node outils/captures.cjs index.html apercus/etape-2 outils/plan-etape-2.json` |
| `outils/photos.py`, `outils/photos.json` | Recherche, recadrage et crédits des photos provisoires |
| `CREDITS.md` | Auteurs et licences des photos |

## La page d'accueil (étape 2)

1. **En-tête** : date grégorienne et hégirienne, météo, prochaine prière (calculée à l'heure du Maroc), réseaux ;
   8 rubriques avec **méga-menus** (sous-rubriques et articles mis en avant) ; recherche (touche `/`) ; langues ; thème.
   La barre principale reste en haut de l'écran, se cache quand on descend et revient quand on remonte.
2. **En continu** : bandeau d'actualité qui défile (pause au survol).
3. **À la une** (variante A) : trois unes en rotation, photo dans un arc brisé, médaillon Tiznit en filigrane.
4. **À ne pas manquer**, puis **le fil d'info** filtrable par préfecture et province, à côté de la **météo**
   (onglets par jour, courbe, villes, mer et surf, marées, soleil) et des **horaires de prière**.
5. Emplacements **publicitaires** à taille réservée (970 × 250, 300 × 250, 320 × 100 sur mobile).
6. **Société**, **Économie** (chiffres clés animés, valeurs d'exemple), **Culture** (arc, cartes, carte à motif).
7. **Vidéos** sur fond nuit : reportage de la semaine, prochain direct, rail de vidéos, formats courts verticaux.
8. **Podcasts** : pochettes au motif Tiznit, dernier épisode jouable dans un **lecteur qui reste en bas de l'écran**.
9. **Découvrir le Souss-Massa** : carte interactive des six préfectures et provinces, destinations dans des arcs.
10. **Agenda** filtrable (date hégirienne pour les fêtes religieuses), **Visages du Souss**, **Sport**, **Le Souss en images**.
11. **Newsletter**, chaîne WhatsApp, **Envoyer une info**, puis le **pied de page** (mentions loi 88-13 et loi 09-08 à compléter).
12. **Bandeau cookies** (refuser aussi simple qu'accepter), **menu mobile** et **barre d'onglets** sur téléphone,
    suggestion de langue si le navigateur est en arabe ou en anglais.

Les liens vers les articles, vidéos, podcasts et destinations affichent « Cette page sera maquettée à l'étape 3 ».

### Trois langues

- Le choix de la langue est appliqué **avant le premier affichage** (adresse `#ar`, `#en` ou choix mémorisé) : la page
  s'affiche directement en arabe, de droite à gauche, sans clignotement. Le changement en cours de visite est instantané.
- Un article **non traduit** reste affiché dans sa langue d'origine, balisé comme tel, avec un badge « بالفرنسية » ou
  « In French » (exemples : l'article sur l'université Ibn Zohr, en français seulement ; Tafraout, sans version anglaise).
- Dates, nombres et heures suivent la langue (`fr-MA`, `ar-MA` avec chiffres occidentaux et mois marocains, `en-GB`).

### Motif principal interchangeable

Le motif est un seul réglage : `<html data-motif="tiznit">` dans `index.html` (valeurs : `tiznit`, `khatam`, `rosace`).
Il pilote le fond de toute la page (sections claires, bande vidéos, pied de page), le médaillon derrière l'arc,
les pochettes de podcasts et la bande newsletter. Les cartes et panneaux (météo, prières, encadrés) restent unis pour la lecture.

## Mesures (Chromium sans carte graphique)

- Aucune erreur JavaScript ; aucun débordement horizontal à 360, 390, 768, 1024, 1280, 1440 et 1920 px,
  en FR, AR et EN, en clair et en sombre (source et fichier unique).
- Fichier unique : affichage principal en 0,3 s sur ordinateur, 1 s sur mobile avec processeur ralenti ×4 ;
  source : 0,4 s sur mobile ralenti ×4. Décalage de mise en page : 0,0005. 60 images/s.
- Accessibilité : aucune violation WCAG 2.2 AA (axe-core 4.10) en FR clair, AR sombre et EN clair.
- Interactions vérifiées : méga-menus, recherche en français et en arabe, filtres, onglets météo, carte, lecteur,
  menu mobile, changement de langue à chaud.

## Limites de la maquette

- **Nom et logo provisoires** (« Azul »).
- **Photos provisoires** de Wikimedia Commons (licences libres, voir `CREDITS.md`), à remplacer par les photos et vidéos du client.
- **Textes, chiffres, résultats sportifs, horaires de prière, météo, agenda** : exemples vraisemblables ; le portrait
  « Visages du Souss » est fictif ; aucune déclaration n'est attribuée à une personne réelle.
- **Carte schématique** : contours simplifiés à la main d'après la géographie (les services d'OpenStreetMap n'étaient
  pas joignables depuis l'environnement de la maquette) ; à remplacer par les contours officiels.
- **Traductions arabe et anglaise** à faire relire par des locuteurs natifs avant la mise en ligne.
- Le lecteur de podcast simule la lecture (pas de son) ; les formulaires n'envoient rien.
