# UX

## 1. Pour qui, pour quoi

- **Persona :** Maélys, 22 ans, étudiante en bachelor. Le soir, sur son canapé, téléphone dans une main, elle hésite longtemps sur le film à regarder et ne veut pas passer d'une plateforme à l'autre. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Je veux trouver vite un film qui correspond à mon humeur de ce soir, sans créer de compte. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** elle choisit un mood, voit les films qui y correspondent avec leur note, et confirme son choix sur la fiche avec la bande-annonce, sans quitter l'application.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| 1. Accueil : une liste de films organisée par ambiance, sans compte | Six tuiles de mood, puis les 10 films les mieux notés. Aucun compte. | Non | Accueil |
| 2. Filtrage : un mood choisi, la liste se met à jour tout de suite | Boutons « Tous » + 6 moods, recherche à chaque lettre, tri, compteur « x films trouvés » | Oui : en plus de la recherche par mood, un champ de recherche et un tri | Accueil → une tuile de mood |
| 3. Fiche détaillée : genre, durée, année, description | Année, durée, mood, synopsis, note AlloCiné avec étoiles, bande-annonce | Oui : la note et la bande-annonce sont en plus | Clic sur une carte |
| 4. Action / clôture : bouton « suggestion aléatoire » | Pas fait : le site s'arrête à la fiche détaillée | Oui : le bouton aléatoire n'existe pas | — |

Liens utiles : [design/brief.md](design/brief.md) · [design/wireframes/](design/wireframes/) · [design/propositions/](design/propositions/)

## 3. Les cinq critères

Mesures faites le 19.12.2026 sur le site, à 390 px de large (taille calculée par le navigateur, contraste calculé entre la couleur du texte et celle du fond).

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Le synopsis, les boutons de filtre, les champs du formulaire et ses erreurs font 16 px. Les titres des cartes font 14 px ; les badges de mood et la barre du bas, 11 à 12 px (voir partie 5). | Fiche détaillée ; recherche ; `style.css`, `:root` (`--font-size-base: 1rem`) |
| Navigation | La barre du bas (Accueil, Recherche) montre l'écran actuel en couleur **et** en gras. Un bouton « ← Retour » ramène à l'écran d'avant ; le logo ramène à l'accueil. | Barre du bas ; fiche détaillée |
| Retour visuel | Survol : halo rose sur les boutons. Recherche : compteur « x films trouvés » et cartes qui apparaissent en fondu. Erreur : message dans `#erreurs`. Chargement : « Chargement des films… ». | Recherche ; formulaire « Proposer un film » envoyé vide |
| Cohérence | Toutes les cartes sont fabriquées par la même fonction (`creerCarte` dans `app.js`) : même affiche, même badge de mood. Les couleurs sont toutes dans `:root`. | Accueil et recherche ; `app.js`, partie 4 |
| Accessibilité visuelle | Texte principal (#FFF4F7 sur #481225) : 14,07:1. Texte secondaire : 8,93:1. Contraste le plus faible mesuré : 5,33:1 (onglet actif de la barre du bas), donc tout est au-dessus de 4,5:1. Le filtre choisi est en couleur **et** en gras ; les erreurs commencent par le mot « Erreur : ». | Toute la page |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** À COMPLÉTER après le test croisé de la semaine 16 · `TESTS.md`, partie 2
- **Ce que j'ai changé :** À COMPLÉTER
- **Commit :** À COMPLÉTER (adresse du commit sur GitHub)
- **Avant / après :** À COMPLÉTER

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la lisibilité des petits textes. Les badges de mood (11,2 px), la barre du bas (12 px) et les titres des cartes (14 px) sont sous 16 px, alors que Maélys lit sur son téléphone, tenu dans une main.
- **Ce que je changerais avec une semaine de plus :** ajouter le bouton « suggestion aléatoire » prévu dans mon user flow (écran 4), pour les soirs où Maélys n'arrive vraiment pas à choisir.
