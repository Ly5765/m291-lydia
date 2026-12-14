# CineMood — Fiche de révision pour l'entretien

## 1. Expliquer le projet en 3 phrases

CineMood propose un film selon l'humeur du moment. On choisit un mood (Drôle, Effrayant…), on voit des cartes de films, on peut chercher, trier, et ouvrir une fiche avec la note AlloCiné et la bande-annonce. C'est fait en HTML, CSS et JavaScript seuls, et les 30 films viennent du fichier `data.json`.

## 2. Mes fichiers (fiche d'architecture)

| Fichier | Son rôle |
| --- | --- |
| `index.html` | La structure : 3 écrans (accueil, recherche, fiche détaillée) dans une seule page. Les cartes n'y sont PAS. |
| `style.css` | L'apparence : couleurs dans `:root`, grille de cartes (Grid), responsive (`@media`), micro-interactions. |
| `app.js` | Le comportement : charge les films, fabrique les cartes, recherche, filtres, formulaire. |
| `data.json` | Les 30 fiches de films (titre, année, durée, mood, affiche, description, note…). |
| `icones/` | Les icônes SVG (Lucide + 6 icônes de moods). |

## 3. Le trajet des données (à savoir dessiner au tableau)

```
data.json ──fetch──> tousLesFilms (tableau) ──filter / sort──> creerCarte(film) ──append──> la page
```

1. `fetch("data.json")` va chercher le fichier.
2. `reponse.json()` transforme le texte en tableau JavaScript.
3. Le tableau est rangé dans `tousLesFilms`.
4. Pour chaque film, `creerCarte(film)` fabrique un `<article>` avec `createElement`.
5. `append` met la carte dans la page.

## 4. Les 9 parties de app.js

1. **Éléments de la page** : `document.getElementById(...)` une seule fois au début.
2. **Variables qui changent** (`let`) : `tousLesFilms`, `moodChoisi`, `filmOuvert`, `ecranPrecedent`.
3. **Petits outils** : `formaterNote` (4.5 → "4,5"), `formaterNombre`, `afficherEtat`.
4. **`creerCarte(film)`** : fabrique une carte. Toute la carte est un bouton → clic = fiche détaillée.
5. **Afficher** : `afficherAccueil` (10 mieux notés), `afficherFiltres` (boutons de mood), `mettreAJourRecherche` (filtrer → trier → afficher).
6. **Changer d'écran** : `montrerEcran(nom)` cache 2 écrans et montre le 3e avec `hidden`.
7. **Événements** : `addEventListener("click" / "input" / "change" / "keydown" / "submit", ...)`.
8. **fetch** : chargement de `data.json`, avec message d'erreur si ça rate.
9. **Formulaire** : 2 règles, erreurs dans `#erreurs`.

## 5. Questions probables et mes réponses

**Pourquoi `fetch("data.json")` et pas `fetch("/data.json")` ?**
La barre `/` au début cherche à la racine de github.io : le fichier n'y est pas, les cartes ne s'afficheraient pas sur GitHub Pages.

**Comment marche la recherche ?**
À chaque lettre tapée (événement `input`), `mettreAJourRecherche` garde avec `filter` les films dont le titre, le mood ou l'année contient le mot, et qui ont le bon mood. Puis elle trie avec `sort`, vide la grille et refait une carte par film trouvé.

**Et si on tape un mot absurde ?**
Il y a 0 film : on montre le message « Aucun film trouvé » (`messageVide.hidden = false`) au lieu d'une page vide.

**Comment marche le tri ?**
`sort` compare deux films `a` et `b`. `b.note - a.note` met le mieux noté en premier. `localeCompare` trie les titres de A à Z en gérant les accents. « Populaires » garde l'ordre de `data.json`.

**Comment marche le formulaire ?**
`event.preventDefault()` empêche la page de se recharger. Je lis les champs, je mets chaque erreur dans un tableau `erreurs`. S'il y en a, je les écris dans `#erreurs` (pas de `alert`) et je m'arrête avec `return`. Sinon j'ajoute le film au début du tableau avec `unshift` et je réaffiche.

**Pourquoi le film proposé disparaît au rechargement ?**
Il est seulement dans le tableau en mémoire. Il n'y a pas de serveur pour l'enregistrer dans `data.json`.

**Pourquoi 1895 ?**
C'est l'année du premier film (les frères Lumière).

**Que fait `.then` ? Et `.catch` ?**
`fetch` prend du temps. `.then` dit « quand la réponse est arrivée, fais ceci ». `.catch` attrape les problèmes (fichier introuvable, JSON cassé, pas d'internet) et affiche un message dans la page.

**C'est quoi `hidden` ?**
Un attribut HTML qui cache un élément. `ecranAccueil.hidden = true` cache l'accueil. C'est comme ça que je passe d'un écran à l'autre sans changer de page.

**Pourquoi `alt=""` sur la loupe à côté de « Recherche » ?**
Le mot dit déjà l'action : l'icône est décorative, le lecteur d'écran la saute. La loupe seule en haut a `alt="Aller à la recherche"`, car il n'y a pas de texte.

**Mes 3 micro-interactions ?**
1. Les boutons changent de couleur en douceur avec un halo rose au survol : « ceci se clique ».
2. Les cartes apparaissent en fondu : « la liste a changé ».
3. Les erreurs du formulaire apparaissent en fondu : « regardez ici ».
Toutes coupées avec `@media (prefers-reduced-motion: reduce)`.

**C'est quoi `aria-label`, `aria-pressed`, `role="status"` ?**
Des informations pour les lecteurs d'écran : `aria-label` donne un nom à un bouton, `aria-pressed` dit si un filtre est choisi, `role="status"` fait lire les messages qui changent.

**Pourquoi la bande-annonce est d'abord une image ?**
La vidéo YouTube est lourde. Elle ne se charge qu'après le clic : la page reste rapide.

**Responsive ?**
CSS Grid : 2 colonnes sur téléphone, 3 dès 600 px, 4 dès 900 px, 5 dès 1200 px (`@media (min-width: ...)`).

## 6. Mots à connaître

- `const` : ne change pas. `let` : peut changer.
- `function nom(param) { ... }` : un bloc de code qu'on peut appeler.
- `addEventListener("click", fonction)` : « quand on clique, lance cette fonction ».
- `createElement("article")` : crée une balise. `append(...)` : la met dans une autre.
- `textContent` : le texte d'un élément. `textContent = ""` le vide.
- `filter` : garde certains éléments d'un tableau. `sort` : les trie. `slice(0, 10)` : garde les 10 premiers.
- `for (const film of liste)` : répète pour chaque film.
- `trim()` : enlève les espaces autour. `toLowerCase()` : met en minuscules.
- `===` : égal. `!==` : différent. `&&` : et. `||` : ou. `!` : le contraire.

## 7. Les 3 conditions de recevabilité (sinon note max 3,5)

1. L'adresse GitHub Pages s'ouvre en navigation privée, cartes comprises.
2. Les cartes viennent de `data.json`, chargé par `fetch`.
3. HTML, CSS et JavaScript seuls (pas de Bootstrap, React, Sass).

## 8. Encore à faire avant le rendu

- [ ] Vérifier GitHub Pages (Settings → Pages → branche `main`, dossier `/ (root)`), puis ouvrir l'adresse en navigation privée.
- [x] Adresse du site dans le README : https://ly5765.github.io/m291-lydia/
- [ ] Remplir « Écarts avec la maquette » (au moins 2).
- [ ] Remplir 3 entrées du journal IA, avec ce que j'ai corrigé à la main.
- [ ] Faire un commit : « Simplifie et commente app.js ».
