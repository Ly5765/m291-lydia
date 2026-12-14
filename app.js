"use strict";

// =====================================================================
// CineMood : propose un film selon l'humeur (le "mood") du moment.
//
// Le trajet des données :
//   data.json  --fetch-->  tousLesFilms (un tableau)  -->  des cartes dans la page
//
// Le fichier est rangé en 9 parties :
//   1. Les éléments de la page
//   2. Les variables qui changent
//   3. Petits outils (formater une note, afficher un message)
//   4. Fabriquer une carte de film
//   5. Afficher : l'accueil, la recherche, les filtres
//   6. Changer d'écran : accueil, recherche, fiche détaillée
//   7. Les clics et les touches (événements)
//   8. Charger data.json avec fetch
//   9. Le formulaire "Proposer un film"
// =====================================================================


// ---------------------------------------------------------------------
// 1. LES ÉLÉMENTS DE LA PAGE
// On va chercher une fois les éléments du HTML dont on a besoin.
// ---------------------------------------------------------------------

// Les trois écrans de l'application (un seul est visible à la fois)
const ecranAccueil = document.getElementById("home-screen");
const ecranRecherche = document.getElementById("search-screen");
const ecranDetail = document.getElementById("detail-screen");

// Les zones où on met les cartes de films
const grilleAccueil = document.getElementById("home-films");   // accueil
const grilleRecherche = document.getElementById("liste-cartes"); // recherche

// La recherche
const champRecherche = document.getElementById("film-search");
const champAccueil = document.getElementById("home-search");
const listeFiltres = document.getElementById("filter-list");
const menuTri = document.getElementById("sort-select");
const nombreResultats = document.getElementById("results-count");
const messageVide = document.getElementById("empty-message");

// Les messages d'état ("Chargement…", "Impossible de charger…")
const etatAccueil = document.getElementById("etat");
const etatRecherche = document.getElementById("search-status");

// La liste des moods, dans l'ordre des boutons de filtre
const moods = [
  "Réconfortant",
  "Drôle",
  "Effrayant",
  "Romantique",
  "Qui fait réfléchir",
  "Mystérieux"
];


// ---------------------------------------------------------------------
// 2. LES VARIABLES QUI CHANGENT
// ---------------------------------------------------------------------

// Tous les films. Le tableau est vide tant que data.json n'est pas arrivé.
let tousLesFilms = [];

// Le mood choisi dans les filtres ("" veut dire : tous les moods)
let moodChoisi = "";

// Le film ouvert dans la fiche détaillée
let filmOuvert = null;

// L'écran d'où on vient, pour que le bouton "Retour" y retourne
let ecranPrecedent = "accueil";


// ---------------------------------------------------------------------
// 3. PETITS OUTILS
// ---------------------------------------------------------------------

// Écrit une note à la française : 4.5 devient "4,5" et 4 devient "4,0"
function formaterNote(note) {
  return note.toFixed(1).replace(".", ",");
}

// Écrit un grand nombre avec des espaces : 119093 devient "119 093"
function formaterNombre(nombre) {
  return nombre.toLocaleString("fr");
}

// Écrit le même message d'état sur l'accueil et sur l'écran de recherche.
// Un message vide ("") cache la zone de la recherche.
function afficherEtat(message) {
  etatAccueil.textContent = message;
  etatRecherche.textContent = message;
  etatRecherche.hidden = message === "";
}


// ---------------------------------------------------------------------
// 4. FABRIQUER UNE CARTE DE FILM
// Reçoit une fiche de data.json, rend un <article> prêt à mettre dans la page.
// La carte entière est un bouton : un clic ouvre la fiche détaillée.
// ---------------------------------------------------------------------
function creerCarte(film) {
  const carte = document.createElement("article");
  carte.className = "film-card";

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "film-card-button";

  // Ce que lit un lecteur d'écran, par ex. "Voir les détails de Inception, noté 4,5 sur 5"
  let texteLu = "Voir les détails de " + film.titre;
  if (film.note) {
    texteLu = texteLu + ", noté " + formaterNote(film.note) + " sur 5";
  }
  bouton.setAttribute("aria-label", texteLu);

  // --- L'affiche ---
  const affiche = document.createElement("span");
  affiche.className = "poster";
  affiche.setAttribute("aria-hidden", "true"); // décorative : le titre est déjà lu

  // Si le film a une image, on la met. Sinon le CSS montre le titre sur un dégradé.
  if (film.affiche) {
    affiche.classList.add("has-image");

    const image = document.createElement("img");
    image.className = "poster-image";
    image.src = film.affiche;
    image.alt = "";
    image.loading = "lazy"; // l'image se charge seulement quand on s'en approche

    // Si l'image ne se charge pas, on l'enlève : le dégradé apparaît
    image.addEventListener("error", function () {
      image.remove();
      affiche.classList.remove("has-image");
    });

    affiche.append(image);
  }

  // Le titre en majuscules, visible sur le dégradé quand il n'y a pas d'image
  const titreAffiche = document.createElement("span");
  titreAffiche.className = "poster-label";
  titreAffiche.textContent = film.titre.toUpperCase();
  affiche.append(titreAffiche);

  // La note AlloCiné en haut à droite (les films proposés n'en ont pas)
  if (film.note) {
    const note = document.createElement("span");
    note.className = "poster-note";
    note.textContent = "★ " + formaterNote(film.note);
    affiche.append(note);
  }

  // --- Le texte sous l'affiche ---
  const titre = document.createElement("span");
  titre.className = "film-title";
  titre.textContent = film.titre;

  const annee = document.createElement("span");
  annee.className = "film-year";
  annee.textContent = film.annee;

  const mood = document.createElement("span");
  mood.className = "mood-badge";
  mood.textContent = "✦ " + film.mood;

  // On assemble : affiche + titre + année + mood dans le bouton, le bouton dans la carte
  bouton.append(affiche, titre, annee, mood);
  carte.append(bouton);

  // Un clic sur la carte ouvre la fiche détaillée de ce film
  bouton.addEventListener("click", function () {
    ouvrirDetail(film);
  });

  return carte;
}


// ---------------------------------------------------------------------
// 5. AFFICHER : L'ACCUEIL, LA RECHERCHE, LES FILTRES
// ---------------------------------------------------------------------

// Accueil : les 10 films les mieux notés.
// (Le CSS en cache une partie sur les petits écrans.)
function afficherAccueil() {
  grilleAccueil.textContent = ""; // on vide d'abord

  // Seulement les films qui ont une note
  const filmsNotes = tousLesFilms.filter(function (film) {
    return film.note;
  });

  // Du mieux noté au moins bien noté
  filmsNotes.sort(function (a, b) {
    return b.note - a.note;
  });

  // On garde les 10 premiers et on fait une carte pour chacun
  const dixPremiers = filmsNotes.slice(0, 10);
  for (const film of dixPremiers) {
    grilleAccueil.append(creerCarte(film));
  }
}

// Fabrique les boutons de filtre : "Tous" puis un bouton par mood.
// aria-pressed="true" marque le bouton choisi (le CSS le colore).
function afficherFiltres() {
  listeFiltres.textContent = "";

  // Le bouton "Tous"
  const boutonTous = document.createElement("button");
  boutonTous.type = "button";
  boutonTous.className = "filter-chip";
  boutonTous.textContent = "Tous";
  boutonTous.setAttribute("aria-pressed", moodChoisi === "");
  boutonTous.addEventListener("click", function () {
    moodChoisi = "";
    afficherFiltres();   // pour mettre à jour le bouton coloré
    mettreAJourRecherche();
  });
  listeFiltres.append(boutonTous);

  // Un bouton par mood
  for (const mood of moods) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "filter-chip";
    bouton.textContent = mood;
    bouton.setAttribute("aria-pressed", moodChoisi === mood);

    bouton.addEventListener("click", function () {
      // Un 2e clic sur le même mood l'enlève
      if (moodChoisi === mood) {
        moodChoisi = "";
      } else {
        moodChoisi = mood;
      }
      afficherFiltres();
      mettreAJourRecherche();
    });

    listeFiltres.append(bouton);
  }
}

// LE CŒUR DE LA RECHERCHE. Appelée à chaque lettre tapée, filtre ou tri.
// 1) on garde les films qui correspondent, 2) on trie, 3) on affiche.
function mettreAJourRecherche() {
  // Ce qu'on a tapé, sans espaces autour, en minuscules
  const motCherche = champRecherche.value.trim().toLowerCase();

  // 1) FILTRER
  const filmsTrouves = tousLesFilms.filter(function (film) {
    // Le bon mood ? (si aucun mood n'est choisi, tous passent)
    const bonMood = moodChoisi === "" || film.mood === moodChoisi;

    // Le mot tapé est-il dans le titre, le mood ou l'année ?
    const texte = (film.titre + " " + film.mood + " " + film.annee).toLowerCase();
    const bonMot = texte.includes(motCherche);

    return bonMood && bonMot;
  });

  // 2) TRIER selon le menu (« Populaires » garde l'ordre de data.json)
  const tri = menuTri.value;
  if (tri === "title") {
    // A → Z ; localeCompare sait trier les accents (É avec E)
    filmsTrouves.sort(function (a, b) {
      return a.titre.localeCompare(b.titre, "fr");
    });
  } else if (tri === "recent") {
    // Le plus récent d'abord
    filmsTrouves.sort(function (a, b) {
      return b.annee - a.annee;
    });
  } else if (tri === "rating") {
    // Le mieux noté d'abord ; un film sans note compte 0 et va à la fin
    filmsTrouves.sort(function (a, b) {
      return (b.note || 0) - (a.note || 0);
    });
  }

  // 3) AFFICHER une carte par film trouvé
  grilleRecherche.textContent = "";
  for (const film of filmsTrouves) {
    grilleRecherche.append(creerCarte(film));
  }

  // Le compteur : "1 film trouvé" ou "12 films trouvés"
  const nombre = filmsTrouves.length;
  if (nombre > 1) {
    nombreResultats.textContent = nombre + " films trouvés";
  } else {
    nombreResultats.textContent = nombre + " film trouvé";
  }

  // Aucun résultat → on montre "Aucun film trouvé" au lieu d'une page vide.
  // (Pas pendant le chargement, quand il n'y a encore aucun film.)
  messageVide.hidden = !(nombre === 0 && tousLesFilms.length > 0);
}


// ---------------------------------------------------------------------
// 6. CHANGER D'ÉCRAN
// Il n'y a qu'une page HTML : on cache deux écrans et on montre le troisième.
// ---------------------------------------------------------------------

// nom = "accueil", "recherche" ou "detail"
function montrerEcran(nom) {
  ecranAccueil.hidden = nom !== "accueil";
  ecranRecherche.hidden = nom !== "recherche";
  ecranDetail.hidden = nom !== "detail";

  // La flèche "Retour" en haut n'apparaît pas sur l'accueil
  document.getElementById("back-button").hidden = nom === "accueil";

  // Sur téléphone, la barre du bas se cache sur la fiche détaillée
  document.querySelector(".bottom-nav").classList.toggle("nav-cachee", nom === "detail");

  // Le bouton de l'écran actuel est marqué "active" dans la barre du bas
  document.getElementById("nav-home").classList.toggle("active", nom === "accueil");
  document.getElementById("nav-search").classList.toggle("active", nom === "recherche");

  window.scrollTo(0, 0); // on remonte en haut de la page
}

// Accueil
function ouvrirAccueil() {
  montrerEcran("accueil");
  document.getElementById("logo").focus();
}

// Recherche, avec un mood déjà choisi ou non
function ouvrirRecherche(mood) {
  moodChoisi = mood;
  champRecherche.value = "";
  afficherFiltres();
  mettreAJourRecherche();
  montrerEcran("recherche");
  champRecherche.focus(); // on peut taper tout de suite
}

// Fiche détaillée d'un film
function ouvrirDetail(film) {
  // On retient d'où on vient, pour le bouton "Retour"
  if (ecranAccueil.hidden) {
    ecranPrecedent = "recherche";
  } else {
    ecranPrecedent = "accueil";
  }
  filmOuvert = film;

  // On remplit les textes
  document.getElementById("detail-title").textContent = film.titre;
  document.getElementById("detail-year").textContent = film.annee;
  document.getElementById("detail-duration").textContent = film.duree;
  document.getElementById("detail-mood").textContent = "✦ " + film.mood;
  document.getElementById("detail-description").textContent = film.description;

  // L'affiche en grand. Le cadre a role="img" : c'est lui qui porte le nom lu.
  const cadre = document.getElementById("detail-poster");
  cadre.textContent = "";
  cadre.setAttribute("aria-label", "Affiche indisponible pour " + film.titre);

  if (film.affiche) {
    const image = document.createElement("img");
    image.src = film.affiche;
    image.alt = "";
    image.addEventListener("error", function () {
      image.remove();
      cadre.setAttribute("aria-label", "Affiche indisponible pour " + film.titre);
    });
    cadre.setAttribute("aria-label", "Affiche de " + film.titre);
    cadre.append(image);
  }

  afficherNote(film);
  preparerBandeAnnonce(film);

  // Le bouton "Voir la bande-annonce" seulement si le film en a une
  document.getElementById("watch-button").hidden = !film.bandeAnnonce;

  montrerEcran("detail");
  document.getElementById("detail-back").focus();
}

// Le bloc "note des spectateurs" de la fiche détaillée : étoiles + 4,5 / 5 + source
function afficherNote(film) {
  const bloc = document.getElementById("detail-rating");
  bloc.textContent = "";

  // Pas de note (film proposé par le formulaire) → on cache le bloc
  if (!film.note) {
    bloc.hidden = true;
    return;
  }
  bloc.hidden = false;

  // Ligne 1 : ★★★★★ 4,5 / 5
  const ligneNote = document.createElement("p");
  ligneNote.className = "rating-value";

  // Phrase invisible à l'écran, lue par les lecteurs d'écran
  const phraseLue = document.createElement("span");
  phraseLue.className = "sr-only";
  phraseLue.textContent = "Note des spectateurs : " + formaterNote(film.note) + " sur 5.";

  // Les étoiles : le CSS colore une partie selon --note (4,5/5 = 0.9 = 90 %)
  const etoiles = document.createElement("span");
  etoiles.className = "stars";
  etoiles.setAttribute("aria-hidden", "true");
  etoiles.style.setProperty("--note", film.note / 5);
  etoiles.textContent = "★★★★★";

  const chiffre = document.createElement("strong");
  chiffre.textContent = formaterNote(film.note);

  const surCinq = document.createElement("span");
  surCinq.textContent = " / 5";

  ligneNote.append(phraseLue, etoiles, chiffre, surCinq);

  // Ligne 2 : Spectateurs AlloCiné · 119 093 notes · Voir sur AlloCiné
  const ligneSource = document.createElement("p");
  ligneSource.className = "rating-source";

  let texte = "Spectateurs AlloCiné";
  if (film.nbNotes) {
    texte = texte + " · " + formaterNombre(film.nbNotes) + " notes";
  }
  ligneSource.textContent = texte + " · ";

  const lien = document.createElement("a");
  lien.href = film.allocine;
  lien.target = "_blank";   // s'ouvre dans un nouvel onglet
  lien.rel = "noopener";    // sécurité : l'autre site ne contrôle pas notre page
  lien.textContent = "Voir sur AlloCiné";
  ligneSource.append(lien);

  bloc.append(ligneNote, ligneSource);
}

// La bande-annonce. D'abord une simple image avec ▶ :
// la vidéo YouTube ne se charge qu'après le clic, la page reste légère.
function preparerBandeAnnonce(film) {
  const section = document.querySelector(".trailer-section");
  const zone = document.getElementById("trailer");
  const zoneLien = document.getElementById("trailer-link");
  zone.textContent = "";
  zoneLien.textContent = "";

  // Pas de bande-annonce → on cache toute la section
  if (!film.bandeAnnonce) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  // Le bouton : l'image de YouTube + le symbole ▶
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "trailer-play";
  bouton.setAttribute("aria-label", "Lire la bande-annonce de " + film.titre);

  const image = document.createElement("img");
  image.src = "https://i.ytimg.com/vi/" + film.bandeAnnonce + "/hqdefault.jpg";
  image.alt = "";
  image.loading = "lazy";

  const symbole = document.createElement("span");
  symbole.className = "trailer-icon";
  symbole.setAttribute("aria-hidden", "true");
  symbole.textContent = "▶";

  bouton.append(image, symbole);
  bouton.addEventListener("click", function () {
    lancerBandeAnnonce(film);
  });
  zone.append(bouton);

  // Un lien de secours, si une vidéo refuse de s'afficher dans la page
  const lien = document.createElement("a");
  lien.href = "https://www.youtube.com/watch?v=" + film.bandeAnnonce;
  lien.target = "_blank";
  lien.rel = "noopener";
  lien.textContent = "Ouvrir la bande-annonce sur YouTube";
  zoneLien.append(lien);
}

// Remplace l'image par la vraie vidéo YouTube (une <iframe>)
function lancerBandeAnnonce(film) {
  const video = document.createElement("iframe");
  video.src = "https://www.youtube-nocookie.com/embed/" + film.bandeAnnonce + "?autoplay=1&rel=0";
  video.title = "Bande-annonce de " + film.titre;
  video.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  video.allowFullscreen = true;

  const zone = document.getElementById("trailer");
  zone.textContent = "";
  zone.append(video);
}

// Le bouton "Retour" : depuis la fiche, on revient d'où on vient ; sinon à l'accueil
function retour() {
  if (!ecranDetail.hidden && ecranPrecedent === "recherche") {
    montrerEcran("recherche");
    champRecherche.focus();
  } else {
    ouvrirAccueil();
  }
}


// ---------------------------------------------------------------------
// 7. LES CLICS ET LES TOUCHES (ÉVÉNEMENTS)
// On dit à chaque bouton quelle fonction lancer.
// ---------------------------------------------------------------------

// Les 6 tuiles de mood de l'accueil : ouvrent la recherche avec ce mood.
// Le mood est écrit dans le HTML : data-mood="Drôle" → bouton.dataset.mood
const tuilesMood = document.querySelectorAll(".mood-tile");
for (const tuile of tuilesMood) {
  tuile.addEventListener("click", function () {
    ouvrirRecherche(tuile.dataset.mood);
  });
}

// Champ de recherche de l'accueil : Entrée → écran de recherche avec ce mot
champAccueil.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const mot = champAccueil.value;
    ouvrirRecherche("");
    champRecherche.value = mot;
    mettreAJourRecherche();
  }
});

// La recherche se met à jour à chaque lettre tapée ("input")
champRecherche.addEventListener("input", mettreAJourRecherche);

// …et à chaque changement du menu de tri
menuTri.addEventListener("change", mettreAJourRecherche);

// Les boutons qui ouvrent la recherche (loupe du haut, flèche "→", barre du bas)
document.getElementById("search-button").addEventListener("click", function () {
  ouvrirRecherche("");
});
document.getElementById("all-films-button").addEventListener("click", function () {
  ouvrirRecherche("");
});
document.getElementById("nav-search").addEventListener("click", function () {
  ouvrirRecherche("");
});

// Les boutons qui ramènent à l'accueil
document.getElementById("nav-home").addEventListener("click", ouvrirAccueil);
document.getElementById("home-button").addEventListener("click", ouvrirAccueil);
document.getElementById("logo").addEventListener("click", function (event) {
  event.preventDefault(); // le logo est un lien "#" : on empêche de sauter en haut
  ouvrirAccueil();
});

// Les deux boutons "Retour"
document.getElementById("back-button").addEventListener("click", retour);
document.getElementById("detail-back").addEventListener("click", retour);

// "Voir la bande-annonce" : descend jusqu'à la vidéo et la lance
document.getElementById("watch-button").addEventListener("click", function () {
  document.querySelector(".trailer-section").scrollIntoView({ block: "center" });
  lancerBandeAnnonce(filmOuvert);
});

// Bouton "Profil" : pas encore de page. Un message s'écrit DANS la page
// (pas de alert), puis disparaît après 3 secondes.
const messageProfil = document.getElementById("nav-message");
let minuteur = null;

document.getElementById("nav-profile").addEventListener("click", function () {
  messageProfil.textContent = "La section Profil sera ajoutée plus tard.";
  messageProfil.hidden = false;

  clearTimeout(minuteur); // si on clique 2 fois, on recommence les 3 secondes
  minuteur = setTimeout(function () {
    messageProfil.hidden = true;
  }, 3000); // 3000 millisecondes = 3 secondes
});


// ---------------------------------------------------------------------
// 8. CHARGER data.json AVEC FETCH (semaine 11)
// Les 30 films ne sont PAS dans le HTML : ils viennent de data.json.
// Attention : "data.json" sans barre au début, sinon ça casse sur GitHub Pages.
// ---------------------------------------------------------------------
afficherEtat("Chargement des films…");

fetch("data.json")
  // Étape 1 : la réponse arrive. Si le fichier n'est pas trouvé (404…), on s'arrête.
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    return reponse.json(); // on transforme le texte JSON en tableau JavaScript
  })
  // Étape 2 : on a le tableau des films
  .then(function (films) {
    tousLesFilms = films;

    // Le fichier est vide
    if (tousLesFilms.length === 0) {
      afficherEtat("Aucun film pour le moment.");
      return;
    }

    // Tout va bien : on enlève "Chargement…" et on affiche
    afficherEtat("");
    afficherAccueil();
    afficherFiltres();
    mettreAJourRecherche();
  })
  // En cas de problème (fichier manquant, JSON cassé, pas d'internet)
  .catch(function (erreur) {
    console.error(erreur);
    afficherEtat("Impossible de charger les films. Recharge la page dans un moment.");
  });


// ---------------------------------------------------------------------
// 9. LE FORMULAIRE "PROPOSER UN FILM" (semaine 12)
// On vérifie 2 règles. Les erreurs s'écrivent dans #erreurs, jamais avec alert.
// ---------------------------------------------------------------------
const formulaire = document.getElementById("proposer");
const zoneErreurs = document.getElementById("erreurs");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // empêche la page de se recharger

  // On lit les deux champs
  const titre = document.getElementById("champ-titre").value.trim();
  const annee = Number(document.getElementById("champ-annee").value.trim());

  // On note chaque erreur dans une liste
  const erreurs = [];

  // Règle 1 : un titre d'au moins 2 caractères
  if (titre.length < 2) {
    erreurs.push("Le titre doit avoir au moins 2 caractères.");
  }

  // Règle 2 : une année entière entre 1895 (le premier film) et 2026
  if (!Number.isInteger(annee) || annee < 1895 || annee > 2026) {
    erreurs.push("L'année doit être un nombre entre 1895 et 2026.");
  }

  // S'il y a des erreurs : on les écrit dans la page et on s'arrête là
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
    return;
  }

  // Pas d'erreur : on efface l'ancien message…
  zoneErreurs.textContent = "";

  // …et on ajoute le film au DÉBUT du tableau (unshift).
  // Il disparaît au rechargement : il n'y a pas de serveur pour l'enregistrer.
  tousLesFilms.unshift({
    titre: titre,
    annee: annee,
    duree: "À confirmer",
    mood: "À classer",
    affiche: "",
    description: "Proposé par un visiteur, à vérifier."
  });

  mettreAJourRecherche(); // le nouveau film apparaît dans la liste
  formulaire.reset();     // on vide les champs
});
