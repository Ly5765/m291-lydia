# CineMood

Pour les personnes qui ne savent pas quoi regarder ce soir : CineMood leur propose un film selon leur humeur du moment.

Site : https://ly5765.github.io/m291-lydia/

## Organisation du dépôt

| Dossier ou fichier | Contenu |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Le site CineMood (structure, apparence, comportement) |
| `data.json` | Les 30 fiches de films, chargées par `fetch` |
| `icones/` | Les icônes SVG (Lucide et moods) |
| `conception/` | Brief, persona, pitch, user flow, wireframes, propositions graphiques, critique, test utilisateur, audit d'accessibilité |
| `exercices/` | Les exercices des semaines 3 à 13 |
| `notes/` | Mon kit IA et ma fiche de révision pour l'entretien |

## Choix de mise en page

- **CSS Grid** organise les cartes de films sur deux axes : deux colonnes sur téléphone, trois dès 600 px, quatre dès 900 px et cinq dès 1200 px.
- **Sur ordinateur (dès 1024 px)**, la page s'élargit à 1200 px, la navigation passe dans l'en-tête, les six moods tiennent sur une ligne, les filtres de la recherche deviennent une colonne à gauche (`aside`) et la fiche détaillée place l'affiche à gauche et les informations à droite.
- **Flexbox** aligne les éléments à l’intérieur d’une carte, de l’en-tête, des filtres et de la navigation, où un seul axe suffit.
- Les couleurs sont centralisées dans `:root` selon une répartition visuelle 60-30-10 : fond bordeaux, surfaces rouge framboise, accents rose vif et texte rose très clair pour le contraste. La palette évite le noir et l’orange.
- Les espacements suivent une unité de 8 px; la grille change de nombre de colonnes à 600, 900 et 1200 px. Le HTML utilise `header`, `nav`, `main`, `article`, `aside` et `footer`.
- Le projet utilise HTML, CSS et JavaScript natifs, sans framework ni préprocesseur.

## Recherche et formulaire

- La recherche filtre les films à chaque lettre tapée, dans le titre, le mood et l’année. Un message s’affiche quand aucun film ne correspond.
- Le formulaire « Proposer un film » vérifie deux règles : un titre d’au moins 2 caractères et une année entre 1895 et 2026. Les erreurs s’affichent dans la zone `#erreurs`, sans `alert`.
- Les fiches ajoutées par le formulaire restent affichées jusqu'au rechargement de la page : il n'y a pas de serveur pour les enregistrer. Elles n'ont pas d'affiche : la carte montre alors le titre sur un dégradé.
- Le bouton « Profil » n'ouvre pas encore de page : il écrit un message dans la page pendant 3 secondes, lui aussi sans `alert`.

## Notes, bandes-annonces et affiches

- Chaque fiche de `data.json` a quatre champs de plus : `note` (note moyenne des spectateurs AlloCiné, sur 5), `nbNotes` (nombre de notes), `allocine` (lien vers la fiche AlloCiné) et `bandeAnnonce` (identifiant de la vidéo YouTube).
- Les notes ont été relevées sur AlloCiné le 1er décembre 2026. Elles ne se mettent pas à jour toutes seules. Pour Gone Girl et Prisoners, le nombre de notes n'était pas affiché : seule la note est indiquée.
- La note apparaît sur chaque carte et, avec des étoiles, dans la fiche détaillée. L'accueil montre les films les mieux notés, et la recherche peut trier par « Mieux notés ».
- La bande-annonce s'affiche d'abord comme une image avec un bouton ▶. La vidéo YouTube (`youtube-nocookie.com`) ne se charge qu'après le clic : la page reste légère. Un lien « Ouvrir sur YouTube » est toujours là, au cas où une vidéo refuse d'être intégrée.
- **Affiches officielles :** elles viennent d'AlloCiné (voir « Crédits des images »).

## Micro-interactions

- Les boutons (moods, filtres, cartes de films, navigation, « Proposer ») changent de couleur en douceur et montrent un halo rose au survol. Ils disent : « ceci se clique, je vous ai entendu ».
- Les cartes de films apparaissent en fondu, au chargement et à chaque recherche ou filtre. Elles disent : « la liste a changé ».
- Le message d'erreur du formulaire « Proposer un film » apparaît en fondu dans `#erreurs`. Il dit : « regardez ici, il y a quelque chose à corriger ».
- Au survol d'une tuile de mood, son icône grossit et penche légèrement.
- Tous ces mouvements sont coupés avec `@media (prefers-reduced-motion: reduce)` : les changements ont toujours lieu, mais d'un coup.

## Écarts avec la maquette

- **Maquette :** … **Code :** … **Pourquoi :** …
- **Maquette :** … **Code :** … **Pourquoi :** …

## Journal IA

### 1. …
- **Outil et date :** …
- **Ce que j'ai demandé :** …
- **Ce que l'IA a rendu de faux ou d'inutile :** …
- **Ce que j'ai corrigé à la main :** …

### 2. …
- **Outil et date :** …
- **Ce que j'ai demandé :** …
- **Ce que l'IA a rendu de faux ou d'inutile :** …
- **Ce que j'ai corrigé à la main :** …

### 3. …
- **Outil et date :** …
- **Ce que j'ai demandé :** …
- **Ce que l'IA a rendu de faux ou d'inutile :** …
- **Ce que j'ai corrigé à la main :** …

## Sources des icônes

Les six icônes des moods (`icones/moods/`) ont été dessinées pour CineMood, en SVG, avec l'aide d'une IA (Claude). Elles n'ont pas de licence externe à citer. Elles sont à côté du nom du mood, donc `alt=""`.

Les icônes viennent de [Lucide](https://lucide.dev), licence ISC (utilisation et modification libres, en gardant la notice : voir `icones/LICENSE-lucide.txt`). La couleur du trait a été changée en `#FFF4F7` pour rester visible sur le fond bordeaux.

- `icones/maison.svg` : icône « house » de Lucide, licence ISC. Bouton « Accueil », à côté du mot, donc `alt=""`.
- `icones/loupe.svg` : icône « search » de Lucide, licence ISC. Bouton « Recherche » (`alt=""`, le mot est à côté) et bouton seul en haut de page (`alt="Aller à la recherche"`).
- `icones/profil.svg` : icône « user » de Lucide, licence ISC. Bouton « Profil », à côté du mot, donc `alt=""`.

Tous les boutons à icône font au moins 44 × 44 pixels.

## Crédits des images

Les affiches sont les affiches officielles des films. Elles appartiennent à leurs distributeurs et sont chargées depuis AlloCiné (`acsta.net`), sur la fiche de chaque film (lien `allocine` dans `data.json`). Elles servent uniquement à illustrer ce projet scolaire.

Si une affiche ne se charge pas, la carte affiche le titre du film sur un dégradé.

## État du projet (semaine 14)

| Ligne de la grille | Où j'en suis | Ce qui manque | Semaine prévue |
| --- | --- | --- | --- |
| Recevabilité : Pages en navigation privée | à vérifier | Ouvrir l'adresse Pages en navigation privée et voir les cartes. | 14 |
| Recevabilité : data.json chargé par fetch | à vérifier | Contrôler le statut 200 de data.json dans l'onglet Network, sur Pages. | 14 |
| Recevabilité : HTML, CSS, JS seuls | fait | | |
| 1. Pages, data.json (30 fiches), fetch | fait | | |
| 2. Recherche ou filtre, formulaire #erreurs | fait | | |
| 3. 3 micro-interactions, responsive, SVG | fait | | |
| 4. Commits réguliers et parlants | à vérifier | Relire l'historique des commits sur GitHub. | 14 |
| 5. README et journal IA | à moitié | Écarts avec la maquette et trois entrées du journal IA. | 15 |

## À propos de moi (semaine 1)
Je suis médiamaticienne.
## Ce que je veux apprendre
- Créer des interfaces
- Apprendre à utiliser l'IA pour coder.
- Apprendre à faire une petite application fonctionnelle.
## Mon projet 
Créer une interface sur le thème des voitures qui afficherais les informations d'une voiture à l'autre et les personnaliser.
## Comment me trouver
- GitHub : Ly5765
