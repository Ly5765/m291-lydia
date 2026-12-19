# CineMood

Pour les personnes qui ne savent pas quoi regarder ce soir : CineMood leur propose un film selon leur humeur du moment.

Site : https://ly5765.github.io/m291-lydia/

## Organisation du dépôt

| Dossier ou fichier | Contenu |
| --- | --- |
| `index.html`, `style.css`, `app.js` | Le site CineMood (structure, apparence, comportement) |
| `data.json` | Les 30 fiches de films, chargées par `fetch` |
| `icones/` | Les icônes SVG (Lucide et moods) |
| `UX.md` | Ma recherche UX : persona, du brief au site, les cinq critères avec preuves |
| `TESTS.md` | Mon plan de test, le test croisé, mes corrections et le nouveau test |
| `design/` | Brief, persona, pitch, user flow, wireframes, propositions graphiques, critique, test utilisateur, audit d'accessibilité |
| `notes/` | Mon kit IA |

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

Les wireframes sont dans `design/wireframes/`.

- **Maquette :** l'accueil montre « Films pour toi », un grand film par ligne. **Code :** « Les mieux notés », en grille de 2 colonnes sur téléphone (jusqu'à 5 sur ordinateur). **Pourquoi :** on voit plus de films sans faire défiler, et la note AlloCiné aide à choisir.
- **Maquette :** la recherche montre un seul mood choisi, avec une croix pour l'enlever. **Code :** une rangée de boutons « Tous » + les 6 moods, et un menu de tri. **Pourquoi :** on change de mood en un clic, sans revenir à l'accueil.
- **Maquette :** la fiche a un bouton « Voir le film ». **Code :** « Voir la bande-annonce », avec la note et les étoiles. **Pourquoi :** je n'ai pas le droit de montrer le film entier ; la bande-annonce YouTube, si.
- **Maquette :** pas de barre de navigation. **Code :** une barre en bas (Accueil, Recherche). **Pourquoi :** sur téléphone, le pouce atteint facilement le bas de l'écran pour changer de page.
- **Maquette :** les propositions graphiques (`design/propositions/`) ont un onglet « Profil » dans la barre du bas. **Code :** pas de Profil, la barre a seulement Accueil et Recherche. **Pourquoi :** un profil demande un compte, et Maélys ne veut aucune inscription.

## Ce que j'ai ajouté

L'exemple vu en classe (les lieux du phare) n'a ni note, ni vidéo. Ces deux éléments sont propres à CineMood et pensés pour Maélys, ma persona, qui hésite longtemps le soir et ne veut pas passer d'une plateforme à l'autre.

- **La note des spectateurs AlloCiné.** **Ce que c'est :** la note sur 5 sur chaque carte, une section « Les mieux notés » sur l'accueil et un tri « Mieux notés » dans la recherche. **Pourquoi pour Maélys :** quand elle hésite entre deux films du même mood, la note l'aide à trancher sans ouvrir un autre site. **Où le voir :** en haut à droite de chaque affiche, sur l'accueil, et dans le menu de tri de la recherche.
- **La bande-annonce dans la fiche.** **Ce que c'est :** une image avec ▶ ; la vidéo YouTube se charge seulement après le clic. **Pourquoi pour Maélys :** elle confirme son choix sans quitter l'application, et la page reste rapide sur son téléphone. **Où le voir :** fiche détaillée d'un film, bouton « Voir la bande-annonce ».
- **Alternative écartée :** le bouton « Voir le film » de ma maquette. Je n'ai pas le droit de montrer un film entier, et le regarder demanderait un compte sur une plateforme, alors que Maélys ne veut pas d'inscription. La bande-annonce le remplace.

## Journal IA

### 1. Dessiner les six icônes des moods
- **Outil et date :** Claude (claude.ai), avant le commit `dc53de9` du 01.12.2026
- **Ce que j'ai demandé :**
  > Je crée une application qui permet de sélectionner son mood du jour. J'aimerais que tu me proposes 6 icônes différentes représentant chacune une émotion ou une humeur.
  > Les six moods sont : 1. Réconfortant 2. Drôle 3. Effrayant 4. Romantique 5. Qui fait réfléchir 6. Mystérieux
  > Je voudrais des icônes minimalistes, modernes, harmonieuses et facilement reconnaissables. Elles doivent toutes avoir le même style graphique, avec des formes simples et expressives.
  > Fais en sorte que chaque icône représente vraiment l'émotion correspondante, et pas seulement un visage générique. Elles doivent être adaptées à une interface d'application.
- **Ce que l'IA a rendu de faux ou d'inutile :** les icônes ne reflétaient pas bien l'émotion voulue pour chaque mood.
- **Ce que j'ai corrigé à la main :** j'ai redemandé à Claude, en précisant que chaque icône devait vraiment montrer l'émotion de son mood. J'ai regardé chaque nouvelle icône à côté de son mood avant de la garder dans `icones/moods/` (commit `dc53de9`).

### 2. Compléter data.json jusqu'à 30 films (semaine 10)
- **Outil et date :** ChatGPT (chatgpt.com), avant le commit `39cf430` du 03.11.2026
- **Ce que j'ai demandé :**
  > J'ai commencé une liste de 10 films dans mon fichier data.json. J'aimerais que tu continues cette liste pour arriver à 30 films au total.
  > Garde exactement la même structure JSON que les 10 premiers films. Ajoute 20 nouveaux films en faisant attention à ne pas répéter ceux qui sont déjà présents.
  > Pour chaque film, conserve les mêmes informations et propriétés que dans les entrées existantes.
  > Je veux obtenir un fichier data.json complet, propre, valide et directement utilisable dans mon projet.
- **Ce que l'IA a rendu de faux ou d'inutile :** certains résumés étaient trop longs ou trop vagues. Certains films étaient rangés dans un mood qui ne leur correspond pas : The Batman était classé « Effrayant », alors que c'est plutôt un film d'enquête.
- **Ce que j'ai corrigé à la main :** j'ai raccourci et précisé les résumés trop longs ou trop vagues, et j'ai passé The Batman dans le mood « Mystérieux » (`data.json`). Les moods sont aussi mieux équilibrés : 6 films « Effrayant » au lieu de 7.

### 3. Simplifier et commenter app.js, ranger le dépôt (semaine 14)
- **Outil et date :** Claude (claude.ai), 14.12.2026
- **Ce que j'ai demandé :** « Rends mon code le plus simple possible. »
- **Ce que l'IA a rendu de faux ou d'inutile :** elle m'a donné des étapes pour VS Code alors que j'utilise GitHub Desktop, et le raccourci de navigation privée de Chrome (Cmd+Shift+N) alors que je suis sur Firefox (Cmd+Shift+P). J'ai copié par erreur un bout de ses instructions (« 4. Valide ») dans mon message de commit. Elle a aussi voulu supprimer un dossier elle-même : j'ai refusé et je l'ai supprimé moi-même.
- **Ce que j'ai corrigé à la main :** en relisant le code, on a vu que le champ de recherche disait « Rechercher un film, un genre », alors que la recherche cherche dans le titre, le mood et l'année, pas le genre. Le texte est devenu « un mood » dans `index.html`. J'ai vérifié sur le site : en tapant un genre (« thriller »), on ne trouve aucun film, et en tapant un mood (« drôle »), les films s'affichent. J'ai aussi activé GitHub Pages et vérifié le 200 de `data.json` dans l'onglet Réseau (commit `415d7b1`).

## Sources des icônes

Les six icônes des moods (`icones/moods/`) ont été dessinées pour CineMood, en SVG, avec l'aide d'une IA (Claude). Elles n'ont pas de licence externe à citer. Elles sont à côté du nom du mood, donc `alt=""`.

Les icônes viennent de [Lucide](https://lucide.dev), licence ISC (utilisation et modification libres, en gardant la notice : voir `icones/LICENSE-lucide.txt`). La couleur du trait a été changée en `#FFF4F7` pour rester visible sur le fond bordeaux.

- `icones/maison.svg` : icône « house » de Lucide, licence ISC. Bouton « Accueil », à côté du mot, donc `alt=""`.
- `icones/loupe.svg` : icône « search » de Lucide, licence ISC. Bouton « Recherche » (`alt=""`, le mot est à côté) et bouton seul en haut de page (`alt="Aller à la recherche"`).

Tous les boutons à icône font au moins 44 × 44 pixels.

## Crédits des images

Les affiches sont les affiches officielles des films. Elles appartiennent à leurs distributeurs et sont chargées depuis AlloCiné (`acsta.net`), sur la fiche de chaque film (lien `allocine` dans `data.json`). Elles servent uniquement à illustrer ce projet scolaire.

Si une affiche ne se charge pas, la carte affiche le titre du film sur un dégradé.

## État du projet (grille version 2, mis à jour le 19.12)

| Ligne de la grille | Où j'en suis | Ce qui manque | Semaine prévue |
| --- | --- | --- | --- |
| Recevabilité : Pages en navigation privée | fait | Demander au prof : adresse GitHub Pages ou mediamatique.ch ? | 15 |
| Recevabilité : data.json chargé par fetch | fait (200 dans Network, le 14.12) | | |
| Recevabilité : HTML, CSS, JS seuls | fait | | |
| Recevabilité : dossier release/ | à faire | Dossier `release/`, `RELEASE.md`, commit « Release finale » | 19 |
| 1. Site en ligne, data.json (30 fiches), fetch | fait | | |
| 2. Recherche ou filtre, formulaire #erreurs | fait | | |
| 3. 3 micro-interactions, responsive, SVG | fait | | |
| 4. Commits réguliers et parlants | fait pour la semaine 14 | Au moins un commit en semaines 15, 16 et 17 | 15 à 17 |
| 5. README et journal IA | fait | | |
| 6. Tests (TESTS.md) | à moitié | Plan écrit, à jouer sur le site ; test croisé ; 2 corrections ; nouveau test | 16 et 17 |
| 7. Recherche UX (UX.md) | à moitié | Parties 1 à 3 et 5 faites ; partie 4 après le test croisé | 16 |
| 8. Créativité (« Ce que j'ai ajouté ») | fait | | |
| 9. Rendu professionnel (8 contrôles) | fait | | |
| 10. HTML, CSS et JavaScript seuls | fait | | |
| 11. Dossier release/ | à faire | | 19 |

## À propos de moi (semaine 1)
Je suis médiamaticienne.
## Ce que je veux apprendre
- Créer des interfaces
- Apprendre à utiliser l'IA pour coder.
- Apprendre à faire une petite application fonctionnelle.
## Mon projet 
CineMood : une application qui propose un film selon l'humeur du moment. On choisit un mood (Drôle, Effrayant, Romantique…), on cherche ou on trie les films, et on ouvre une fiche avec la note des spectateurs et la bande-annonce.
## Comment me trouver
- GitHub : Ly5765
