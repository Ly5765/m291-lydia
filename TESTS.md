# Tests

## 1. Mon plan de test

Tests faits le 19.12.2026, à 390 px de large, sur la version du site de ce jour.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : chercher un film qui existe | Écran Recherche, taper « inception » | Une seule carte : Inception ; « 1 film trouvé » | Une carte, Inception ; le compteur dit « 1 film trouvé » | oui |
| 2 | Cas vide : formulaire vide | Écran Recherche, « Proposer un film », cliquer « Proposer » sans rien écrire | Deux messages dans la page (titre et année), pas de fenêtre `alert` | « Erreur : Le titre doit avoir au moins 2 caractères. L'année doit être un nombre entre 1895 et 2026. » sous le formulaire ; aucune fenêtre | oui |
| 3 | Cas vide : aucun résultat | Écran Recherche, taper « zzzz » | Message « Aucun film trouvé… », pas de page vide | « 0 film trouvé » et « Aucun film trouvé. Essaie un autre mood ou une autre recherche. » | oui |
| 4 | Limite : année du formulaire | Titre « Test », année 1894, « Proposer » ; puis année 1895, « Proposer » | 1894 : message d'erreur sur l'année. 1895 : pas d'erreur, le film est ajouté à la liste | 1894 : « Erreur : L'année doit être un nombre entre 1895 et 2026. », toujours 30 films. 1895 : pas d'erreur, « Test » arrive en tête, 31 films | oui |
| 5 | Saisie bizarre : espaces seuls | Écran Recherche, taper trois espaces | Les 30 films restent affichés | Tous les films restent affichés (31, avec le film « Test » ajouté au cas 4) | oui |
| 6 | Saisie bizarre : majuscules et accents | Taper « INCEPTION », puis « drole » (sans accent) | « INCEPTION » trouve Inception ; « drole » trouve les films du mood Drôle | « INCEPTION » : Inception, 1 film. « drole » : 0 film trouvé. Il faut taper « drôle » avec l'accent pour voir les 5 films | **non** |

## 2. Test croisé reçu

- **Camarade :**
- **Date :**
- **Tâche :** Tu as envie de rire ce soir. Trouve un film drôle et ouvre sa bande-annonce.
- **Observations :**
- **Réussite :** réussie / réussie avec aide / abandonnée, et en combien de minutes

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| | | |
| | | |

## 4. Nouveau test

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
