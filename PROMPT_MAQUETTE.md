# Prompt — Maquette du média régional (Souss-Massa, Maroc)

> **Mode d'emploi :** vérifie le § 0, puis donne ce fichier à Claude Code : « Lis `PROMPT_MAQUETTE.md` et commence l'étape 1. »

---

## 0. Paramètres du projet

| Paramètre | Valeur (à confirmer avec le client) |
|---|---|
| Nom du site | **Azul** · أزول · ⴰⵣⵓⵍ (« bienvenue » en amazigh). Nom provisoire : remplace-le partout si le client en a déjà un |
| Signature | « Le média du Souss-Massa », à décliner en arabe et en anglais |
| Région | **Souss-Massa** : Agadir et sa côte (Taghazout, Tamraght, Aourir), l'arrière-pays et le Sud (Taroudant, Tiznit, Tafraout, Tata). Hypothèse tirée des photos du client : borne « Essaouira 157 » sur la route côtière N1, couchers de soleil sur l'Atlantique, barques de pêche sur la plage |
| Ville de référence | Agadir : météo, horaires de prière, heure locale |
| Langues | Français (par défaut), arabe (de droite à gauche), anglais |
| Logo | Aucun : propose un logo provisoire |
| Coordonnées, réseaux sociaux | Valeurs d'exemple, visiblement factices |

> Si la région change, adapte le § 8 (contenus régionaux) et les exemples. Le reste ne bouge pas.

---

## 1. Rôle, contexte et mission

Tu es directeur artistique et développeur front-end senior, spécialiste des sites de médias et des interfaces multilingues avec l'arabe (RTL). Tu travailles dans ce dépôt.

**Le projet.** Un média régional en ligne consacré au Souss-Massa : articles, vidéos, podcasts, météo et services pratiques, pour parler de la culture, de l'économie et de la société de la région. Les photos fournies par le client montrent des tournages en reportage : **la vidéo doit avoir une vraie place**.

**Les publics.** Les habitants (français, arabe), la diaspora marocaine (français, anglais), les visiteurs et les investisseurs (anglais, français).

**Ta mission : la maquette, rien d'autre.** Une maquette haute fidélité, cliquable et animée (HTML, CSS et JavaScript natifs, sans framework ni back-end), pour présenter la direction artistique au client et la faire valider avant le développement.

**Référence de méthode.** La maquette de Swatter TV, réalisée ensemble (dépôt public `rayenebnt/Swatter-TV`, dossier `maquette/`) : `index.html` + `assets/`, `build.py` qui produit un fichier unique autonome, captures dans `apercus/`, vidéo de démonstration, `README.md`. Clone-le en lecture et reprends sa méthode et son niveau d'exigence. **Pas son identité visuelle** : ce projet a la sienne.

**Pour la suite (pas maintenant).** Le site final reprendra la base technique de Swatter TV (Next.js + Payload CMS 3, contenus localisés fr / ar / en). Sépare donc les données du rendu (un jeu de contenus par langue) et conçois des gabarits et des composants réutilisables, comme s'ils étaient alimentés par le CMS.

---

## 2. Direction artistique : très moderne, résolument orientale

**Intention.** Un magazine éditorial haut de gamme (l'élégance de Monocle ou de Condé Nast Traveler) qui rencontre l'architecture marocaine contemporaine : riads, tadelakt, zellige, arcs, moucharabieh. Lumineux, aéré, chaleureux, précis. **Oriental par la matière, les formes et la lumière ; jamais folklorique.**

### Palette

| Nom | Valeurs | Rôle |
|---|---|---|
| Sable | `#F6F0E6` · surfaces `#FFFBF5`, `#EFE4D3` | Fond du thème clair (par défaut) |
| Encre | `#141A26` · secondaire `#5B5F6B` | Texte |
| Terre de Taroudant | `#B4532F` · petit texte `#9E4428` | Principale : identité, liens, boutons |
| Bleu des barques | `#1F5A8C` · profond `#0E2F4F` | Secondaire : navigation, info, océan |
| Safran | `#E2A13B` · dégradé `#F4C76B → #E2A13B → #B7791F` | Accents et mises en avant (texte encre dessus) |
| Vert argan | `#2F6B52` | Nature, économie, motifs |
| Rouge henné | `#C8372D` | Réservé au direct, à l'urgent et aux alertes |
| Nuit atlantique | fond `#0B1220` · surfaces `#121B2E`, `#1A2640` · texte `#F3EDE3` | Thème sombre |

- Deux thèmes : clair « Sable » (par défaut) et sombre « Nuit atlantique ». Bascule dans le header, attribut `data-theme` sur `<html>`, `prefers-color-scheme` respecté à la première visite.
- Chaque rubrique a sa couleur, prise dans la palette, utilisée avec retenue (filet, pastille, survol).
- Vérifie le contraste AA de chaque couple texte / fond dans les deux thèmes. Ajuste les nuances si besoin, sans trahir l'esprit.

### Typographies (licence SIL OFL, auto-hébergées en woff2)

| Usage | Latin (FR, EN) | Arabe |
|---|---|---|
| Titres | **Fraunces** (variable, taille optique) | **El Messiri** |
| Texte et interface | **Inter** | **IBM Plex Sans Arabic** |
| Citations | Fraunces italique | **Amiri** |

- Tifinagh (logo et ornements uniquement) : **Noto Sans Tifinagh**.
- Récupère-les avec les paquets npm `@fontsource` (accessibles même quand Google Fonts est bloqué), réduis-les aux caractères utiles et joins les licences. Si une autre association te paraît meilleure, propose-la en variante à l'étape 1.
- Arabe : corps 10 à 15 % plus grand, interligne de 1,7 à 1,9 pour le texte courant. **Jamais** d'espacement entre les lettres (il casse les liaisons), de capitales forcées ni d'italique. Chiffres occidentaux (0-9), comme la presse marocaine.

### Signature graphique

- **L'arc** (outrepassé ou brisé) est la forme signature : masques d'images (hero, portraits, pochettes de podcasts, destinations), cadres de sections, transitions entre pages.
- **Zellige** : motifs géométriques générés en SVG (étoile à 8 branches, rosaces, entrelacs), géométriquement justes, très légers en fond, en séparateurs et sur le bandeau newsletter. Leurs traits se dessinent à l'apparition.
- **Moucharabieh** en trame discrète (header vitré, survols), **grain de tadelakt** à peine perceptible, motifs amazighs (losanges et chevrons des tapis et des bijoux de Tiznit) en filets fins.
- **Calligraphie arabe décorative** possible : des mots courts et justes (le nom de la région, par exemple), jamais de texte religieux en décor.
- **Modernité** : grilles bento, très grande typographie, header vitré (`backdrop-filter`), transitions de page avec la View Transitions API (et un repli), animations liées au défilement en amélioration progressive, micro-interactions soignées, icônes au trait en SVG intégré.
- **Animations** : uniquement `transform` et `opacity`, 60 images/s, en pause hors écran et quand l'onglet est caché, désactivées avec `prefers-reduced-motion`.
- **À proscrire** : lanternes et dromadaires à chaque section, polices latines « façon arabe », or sur noir « Mille et une nuits », imagerie orientaliste.

### Photos

- **Aucune des photos WhatsApp du client** : elles sont trop amateurs. Elles indiquent seulement l'ambiance voulue : couchers de soleil sur l'Atlantique, chevaux et dromadaires sur la plage, barques de pêche bleues, mosquées blanches ornées de zellige, souk aux épices, tissages amazighs, thé à la menthe, pain, herboristerie, bois de cèdre sculpté, tournages en reportage.
- Utilise des photos HD libres de droits et utilisables commercialement (Unsplash, Pexels), **des vrais lieux de la région**, avec un étalonnage chaud et cohérent, en WebP (hero ≤ 200 Ko, vignettes ≤ 80 Ko). Crédits dans `maquette/CREDITS.md`.
- Si le réseau bloque ces banques d'images, **demande-moi d'autoriser le domaine** avant de te rabattre sur des visuels de synthèse.
- Pas de visages reconnaissables en gros plan. Auteurs : noms fictifs et avatars à initiales, jamais le visage d'une vraie personne.

---

## 3. Trilingue FR · AR · EN : le cœur du projet

- **Sélecteur** dans le header : « FR · ع · EN » (libellés complets « Français · العربية · English » dans le menu). Changement **instantané**, sans rechargement, sur la même page. Choix mémorisé (`localStorage` dans un `try/catch`), langue dans l'adresse (`#/ar/...`). Navigateur en arabe ou en anglais : suggestion discrète dans sa langue (« اقرأ بالعربية », « Read in English »).
- **Arabe en vrai RTL** : `lang="ar" dir="rtl"`, propriétés CSS logiques partout (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`), mise en page entièrement en miroir.
  - En miroir : flèches, chevrons, rails et carrousels (y compris le sens de défilement), barres de progression, fil d'Ariane, onglets.
  - Jamais en miroir : logo, icône de lecture ▶, horloges, photos.
  - Nombres, heures, températures, numéros et noms latins isolés dans le texte arabe (`<bdi>`, `unicode-bidi: isolate`). Ponctuation arabe (، ؛ ؟).
- **Formats** : locales `fr-MA`, `ar-MA` (mois marocains : يناير، فبراير، مارس، أبريل، ماي، يونيو، يوليوز، غشت، شتنبر، أكتوبر، نونبر، دجنبر) et `en-GB`. Fuseau `Africa/Casablanca` (UTC+1, UTC+0 pendant le ramadan). Dirham (« DH », « درهم »). Date du jour suivie de la date hégirienne (`Intl`, calendrier `islamic-umalqura`, avec un réglage de ±1 jour : la date officielle marocaine peut différer).
- **Textes** : tout est traduit, aucun lorem ipsum. Arabe standard journalistique et naturel, comme dans la presse marocaine, avec les graphies officielles des lieux (أكادير، إنزكان، آيت ملول، تارودانت، تيزنيت، تافراوت، تغازوت، طاطا، سوس ماسة). Anglais international naturel. Le README signale que les traductions devront être relues par des locuteurs natifs.
- **Articles non traduits** : chaque article affiche ses langues disponibles. Si l'on change de langue sur un article qui n'existe pas dans cette langue, un message clair propose la version existante. Montre ce cas avec un article publié en français seulement.

---

## 4. Rubriques et navigation

| Rubrique | Contenu | Pourquoi |
|---|---|---|
| **Actualités** | À la une, fil « En continu », filtre par province | Demandé |
| **Société** | Éducation, santé, jeunesse et emploi, eau, solidarité, diaspora | Demandé |
| **Économie** | Agriculture d'export, pêche, argan et coopératives, tourisme, entrepreneuriat, grands chantiers | Demandé |
| **Culture** | Patrimoine, musique, artisanat, gastronomie, langue et littérature amazighes, arts | Demandé |
| **Podcasts** | Émissions, épisodes, lecteur | Demandé |
| **Météo** | Villes, prévisions, mer et surf | Demandé |
| **Vidéos** | Reportages, portraits, vues aériennes, Shorts verticaux, emplacement « En direct » pour les événements | La force du client : il tourne lui-même |
| **Sport** | Football (Hassania d'Agadir), surf (Taghazout), Mondial 2030 | Très fédérateur, fort trafic |
| **Découvrir** | Destinations, itinéraires, plages, randonnées, carte de la région | Référencement, public anglophone et diaspora |
| **Agenda** | Festivals, moussems, concerts, expositions, matchs, souks hebdomadaires | Rendez-vous récurrent des lecteurs |
| **Infos pratiques** | Horaires de prière, pharmacies de garde, souk du jour, taux de change, marées, numéros utiles | Une raison de revenir chaque jour |
| **Visages du Souss** | Portraits d'artisans, d'entrepreneurs, de sportifs, de la diaspora | Ancrage humain, se décline en vidéo et en podcast |
| **Le Souss en images** | Photo du jour, galeries | Contenu visuel, contributions des lecteurs |
| **Newsletter et chaîne WhatsApp** | Lettre hebdomadaire, chaîne WhatsApp | Fidélisation : WhatsApp est la messagerie la plus utilisée au Maroc |
| **Envoyer une info** | Formulaire photo, vidéo ou texte | Journalisme participatif, sources locales |
| **Annonceurs** | Emplacements publicitaires, kit média | Modèle économique |

**Navigation**

- **Barre utilitaire** : date grégorienne et hégirienne, météo d'Agadir, prochaine prière avec compte à rebours, Agenda, Infos pratiques, langue, thème, réseaux.
- **Header** : logo ; Actualités · Société · Économie · Culture · Sport · Découvrir · Vidéos · Podcasts ; méga-menus avec contenus mis en avant ; recherche (touche `/`) ; bouton Newsletter. Transparent sur le hero, vitré au défilement, masqué quand on descend, réaffiché quand on remonte.
- **Mobile** : menu plein écran et barre d'onglets en bas (Accueil, Actu, Vidéos, Podcasts, Météo).

---

## 5. Pages à maquetter (par ordre de priorité)

Toutes dans un seul fichier, avec des routes `#/fr/...`, chaque page construite à partir des données.

1. **Accueil** (détail au § 6).
2. **Article** : barre de progression de lecture, fil d'Ariane, rubrique, titre, chapô, auteur, date, temps de lecture, « Écouter l'article », taille du texte A− / A+, grande photo légendée et créditée, intertitres, citation, galerie, vidéo intégrée, encadré « L'essentiel », partage (WhatsApp en premier, puis Facebook, X, LinkedIn, copier le lien), « À lire aussi », tags, newsletter. **Un article de démonstration complet dans les trois langues**, et un article en français seulement (cas du § 3).
3. **Rubrique** : un gabarit commun (démonstration avec Culture ; Société, Économie et Sport l'utilisent avec leurs contenus). Une à la une, sous-rubriques en filtres, grille, « Les plus lus », « Charger plus ».
4. **Podcasts** : page des émissions, page épisode (description, chapitres, transcription, abonnement Spotify, Apple Podcasts, YouTube, Deezer, RSS) et **mini-lecteur persistant** qui continue de jouer pendant la navigation (vitesse, ±15 s, forme d'onde). Badges de langue des épisodes (FR, AR, darija, tachelhit). Lecture simulée si aucun son libre de droits n'est disponible ; jamais de son automatique.
5. **Vidéos** : reportage à la une dans un grand lecteur, rails par série, rail vertical de Shorts, état « En direct » (rouge henné).
6. **Météo et infos pratiques** : villes de la région, 7 jours, matin / après-midi / soir, courbe heure par heure ; **mer et surf** (houle, période, vent, marées, température de l'eau, UV, spots) ; lever et coucher du soleil ; bandeau de vigilance. Horaires des prières de la semaine, pharmacies de garde, « Quel souk aujourd'hui ? », taux de change, numéros utiles, mode ramadan (imsak, iftar) activable par un bouton de démonstration.
7. **Agenda** : filtres par type et par province, pastilles de date (avec la date hégirienne pour les fêtes religieuses), vue liste.
8. **Découvrir** : **carte stylisée de la région** en SVG (les six préfectures et provinces cliquables ; au survol, le nom et les incontournables), destinations dans des arcs, itinéraires.

En plus : **recherche** plein écran (résultats instantanés dans la langue courante, saisie en arabe), bandeau cookies, pages légales simples avec un texte d'exemple.

---

## 6. Page d'accueil

Page longue mais rythmée : alterne pleines largeurs, grilles bento, rails et respirations.

1. **Barre utilitaire** et **header** (§ 4).
2. **Bandeau « En continu »** : les dernières infos défilent, pause au survol et au focus.
3. **Hero « À la une »** : trois unes en rotation (photo plein cadre au zoom lent, titre en très grande typographie, chapô, rubrique, temps de lecture, barres de progression), découpe ou cadre en arc, colonne « À ne pas manquer ».
4. **Fil d'actualité** avec filtres par province, et une **colonne météo** (onglets par jour, courbe, villes) avec les **horaires de prière** (prochaine prière mise en avant).
5. **Société · Économie · Culture** : un bloc par rubrique, chacun avec sa mise en page ; pour l'Économie, un bandeau de **chiffres clés** animés (valeurs d'exemple).
6. **Vidéos** : « Le reportage de la semaine », un rail, des Shorts verticaux.
7. **Podcasts** : pochettes d'émissions générées (motif et couleur propres à chacune), dernier épisode jouable dans le mini-lecteur.
8. **Découvrir le Souss-Massa** : carte interactive et destinations.
9. **Agenda** : quatre à six rendez-vous, filtres rapides.
10. **Visages du Souss** : un portrait en format magazine.
11. **Sport** : prochain match, résultats, surf.
12. **Le Souss en images** : photo du jour et galerie.
13. **Newsletter et chaîne WhatsApp** sur fond de zellige, puis **Envoyer une info**.
14. **Emplacements publicitaires** à taille réservée (970 × 250, 300 × 250, 320 × 100 sur mobile), libellés « Publicité », sans décalage de mise en page.
15. **Pied de page** : rubriques, à propos, équipe, contact, réseaux (Facebook, Instagram, YouTube, TikTok, WhatsApp), annonceurs, mentions légales (directeur de publication et références légales du journal électronique, loi 88-13 ; données personnelles, loi 09-08 et CNDP), cookies, sélecteur de langue.

---

## 7. Composants à soigner

- **Logo provisoire** : deux ou trois pistes en SVG, le nom en latin, en arabe et en tifinagh, un emblème géométrique (étoile à 8 branches ou arc), lisible en clair et en sombre, favicon. Présenté comme provisoire.
- **Widget météo** animé (icônes, courbe, onglets) et **widget des prières** : Fajr, Chourouk, Dohr, Asr, Maghrib, Icha / الفجر، الشروق، الظهر، العصر، المغرب، العشاء / Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha.
- **Cartes d'article** en variantes (une, standard, compacte, liste numérotée « Les plus lus »), pastilles de rubrique, badges de langue et de durée.
- **Lecteurs** audio et vidéo, **rails** (souris, tactile, clavier, flèches), **onglets**, **méga-menus**, **recherche**, **bandeau cookies** (refuser aussi simple qu'accepter).
- **Formulaires factices** (newsletter, envoyer une info, contact) : aucune donnée envoyée.
- **Carte** : au Maroc, une carte du pays sans le Sahara ou avec une ligne de séparation est une faute grave. Si une carte du Maroc apparaît (pour situer la région), elle représente **le territoire national complet, Sahara inclus, sans ligne de séparation**. Carte de la région : formes simplifiées mais fidèles à la géographie.

---

## 8. Contenus régionaux de démonstration (Souss-Massa)

Titres, dates et chiffres **d'exemple**, mais vraisemblables. N'invente jamais de déclaration attribuée à une personne réelle. Le README précise que les chiffres et les informations pratiques sont des exemples.

- **Préfectures et provinces** : Agadir-Ida-Ou-Tanane, Inezgane-Aït Melloul, Chtouka-Aït Baha, Taroudant, Tiznit, Tata.
- **Villes météo** : Agadir, Inezgane, Taghazout, Biougra, Taroudant, Tiznit, Tafraout, Tata. **Spots de surf** : Anchor Point, Killer Point, Banana Point, Devil's Rock, Imsouane.
- **Économie** : arganier et coopératives féminines, port d'Agadir et pêche, primeurs et agrumes du Chtouka, station de dessalement de Chtouka, tourisme (Agadir, Taghazout Bay), startups et université Ibn Zohr, préparatifs du Mondial 2030.
- **Société** : école et université, santé, jeunesse et emploi, eau et sécheresse, reconstruction après le séisme de 2023 dans la province de Taroudant, diaspora.
- **Culture** : patrimoine amazigh (igoudar, kasbahs, Agadir Oufella), ahwach et rways, argent de Tiznit, tapis, gastronomie (amlou, tajine, pain tafarnout, poisson), Yennayer (Nouvel An amazigh, 14 janvier), floraison des amandiers à Tafraout, Journée internationale de l'arganier (10 mai), savoir-faire liés à l'arganier inscrits à l'UNESCO.
- **Podcasts (émissions fictives)** : « Les Voix du Souss » (entretiens), « Argan & Co » (économie), « Ahwach » (musique et mémoire), « Ailleurs, d'ici » (diaspora), « Marée haute » (océan, pêche, surf).
- **Séries vidéo** : « Le Souss vu du ciel », « Métiers d'ici », « Visages du Souss », reportages, Shorts.

---

## 9. Exigences de qualité (mesurées, comme pour Swatter TV)

- Impeccable de **360 px à 1920 px** et au-delà, en FR, AR et EN, en clair et en sombre : **aucun débordement horizontal**, aucun texte coupé.
- **Aucune erreur JavaScript**, 60 images/s pendant les animations, LCP < 2 s en mobile simulé, CLS < 0,05.
- Accessibilité **WCAG 2.2 AA** : contrastes vérifiés dans les deux thèmes, focus visibles, navigation au clavier (menus, onglets, rails, lecteurs), rôles ARIA, textes alternatifs dans les trois langues, attribut `lang` sur les passages dans une autre langue, un seul `h1` par page.
- Fichier unique final de 6 Mo au plus, **sans aucune dépendance externe** (CDN, polices distantes, scripts de suivi) : il fonctionne hors ligne.
- Vérifications automatisées avec Playwright sur chaque page × 3 langues × mobile et ordinateur × 2 thèmes : débordements, erreurs console, captures.

---

## 10. Livrables (dossier `maquette/`)

| Fichier | Usage |
|---|---|
| `index.html` + `assets/` | Source : polices woff2 et licences, images WebP, `CREDITS.md` |
| `build.py` | Génère `azul-maquette.html` (à renommer avec le nom définitif) |
| `azul-maquette.html` | **À envoyer au client** : un seul fichier, s'ouvre par double-clic, fonctionne hors ligne |
| `apercus/ordinateur/`, `apercus/mobile/` | Captures HD de chaque page en FR et en AR (l'accueil aussi en EN et en thème sombre) |
| `apercus/demo.mp4` | Environ 60 s : navigation, passage FR → ع → EN, thème sombre, mini-lecteur, météo |
| `README.md` | En français : ouvrir la maquette, ce qu'elle montre, charte, performances mesurées, limites |

Publie aussi le fichier unique en **Artifact privé** et donne-moi le lien, pour que je puisse le partager au client.

---

## 11. Méthode de travail

Procède par étapes. **Arrête-toi à la fin des étapes 1 et 2** pour que je valide, sauf si je te dis d'enchaîner.

1. **Direction artistique** (`maquette/direction-artistique.html`) : palette dans les deux thèmes, typographies en FR, AR et EN, trois motifs zellige, système d'arcs, pistes de logo, composants clés, **deux variantes du hero**. Avec captures.
2. **Accueil** complète en FR, AR et EN, sur mobile et sur ordinateur.
3. **Pages intérieures**, dans l'ordre du § 5.
4. **Finitions et livrables** : tests, performances, fichier unique, captures, vidéo, README, Artifact.

À chaque étape : commits clairs en français, push sur la branche de travail, et un récapitulatif court de ce qui est fait et de ce qui reste. Si un point n'est pas couvert ici, prends la décision la plus cohérente avec ce document et note-la dans le README. Ne me pose une question que si elle est bloquante.

---

## 12. Questions ouvertes (elles ne bloquent pas la maquette)

Ne les pose pas avant de commencer : liste-les à la fin de l'étape 1, avec tes recommandations.

- Nom définitif, logo, nom de domaine (vérifier ce qu'impose la loi 88-13 à un journal électronique, notamment l'extension `.ma`).
- Zone couverte : toute la région Souss-Massa, ou Agadir et sa côte ?
- L'amazigh (tachelhit, en tifinagh ou en latin) comme quatrième langue plus tard ?
- Tous les articles traduits dans les trois langues, ou une partie seulement ? Qui traduit ?
- Hébergement des vidéos (YouTube, Bunny Stream) et des podcasts ; direct vidéo pour les événements ?
- Modèle économique : régie publicitaire, partenariats, contenus sponsorisés.
- Obligations légales : directeur de publication, déclaration du journal électronique (loi 88-13), CNDP (loi 09-08).
- Sources de données : météo (Open-Meteo, avec une licence commerciale si le site est monétisé), vigilances (Direction générale de la météorologie), horaires de prière (ministère des Habous et des Affaires islamiques).
