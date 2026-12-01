"use strict";

// CineMood : la page qui affiche les films.
// Les 30 fiches sont dans data.json. Elles arrivent avec fetch.

// Éléments HTML
const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

const screens = {
  home: document.querySelector("#home-screen"),
  search: document.querySelector("#search-screen"),
  detail: document.querySelector("#detail-screen")
};

const homeFilms = document.querySelector("#home-films");
const filterList = document.querySelector("#filter-list");
const searchInput = document.querySelector("#film-search");
const homeSearch = document.querySelector("#home-search");
const resultsCount = document.querySelector("#results-count");
const emptyMessage = document.querySelector("#empty-message");
const searchStatus = document.querySelector("#search-status");

const moodNames = [
  "Réconfortant",
  "Drôle",
  "Effrayant",
  "Romantique",
  "Qui fait réfléchir",
  "Mystérieux"
];

// La pile de toutes les fiches. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLieux = [];
let selectedMood = "";
let currentFilm = null;
let previousScreen = "home";

// Recopie le message de zoneEtat sur l'écran de recherche.
function copierEtat() {
  searchStatus.textContent = zoneEtat.textContent;
  searchStatus.hidden = zoneEtat.textContent === "";
}

// Fabrique une carte pour une fiche.
function creerCarte(film) {
  const carte = document.createElement("article");
  carte.className = "film-card";

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "film-card-button";
  let etiquetteBouton = "Voir les détails de " + film.titre;
  if (typeof film.note === "number") {
    etiquetteBouton += ", noté " + formaterNote(film.note) + " sur 5";
  }
  bouton.setAttribute("aria-label", etiquetteBouton);

  const affiche = document.createElement("span");
  affiche.className = "poster has-image";
  affiche.setAttribute("aria-hidden", "true");

  const etiquette = document.createElement("span");
  etiquette.className = "poster-label";
  etiquette.textContent = film.titre.toUpperCase();

  // Une fiche proposée par le formulaire n'a pas d'affiche : on garde le dégradé.
  if (film.affiche) {
    const image = document.createElement("img");
    image.className = "poster-image";
    image.src = film.affiche;
    image.alt = "";
    image.loading = "lazy";

    image.addEventListener("error", () => {
      image.remove();
      affiche.classList.remove("has-image");
    });

    affiche.append(image);
  } else {
    affiche.classList.remove("has-image");
  }

  affiche.append(etiquette);

  // Note des spectateurs AlloCiné, en haut à droite de l'affiche
  if (typeof film.note === "number") {
    const note = document.createElement("span");
    note.className = "poster-note";
    note.textContent = "★ " + formaterNote(film.note);
    affiche.append(note);
  }

  const titre = document.createElement("span");
  titre.className = "film-title";
  titre.textContent = film.titre;

  const annee = document.createElement("span");
  annee.className = "film-year";
  annee.textContent = film.annee;

  const mood = document.createElement("span");
  mood.className = "mood-badge";
  mood.textContent = "✦ " + film.mood;

  bouton.append(affiche, titre, annee, mood);
  carte.append(bouton);

  bouton.addEventListener("click", () => {
    showDetail(film);
  });

  return carte;
}

// Montre une carte par fiche de la liste qu'on lui donne.
// Elle efface d'abord les cartes déjà affichées.
function afficherLieux(liste) {
  conteneur.textContent = "";

  for (const film of liste) {
    conteneur.append(creerCarte(film));
  }
}

// L'accueil montre les 10 films les mieux notés.
// Le CSS en cache une partie sur les petits écrans.
function afficherAccueil() {
  homeFilms.textContent = "";

  const mieuxNotes = tousLesLieux
    .filter((film) => typeof film.note === "number")
    .sort((a, b) => b.note - a.note)
    .slice(0, 10);

  for (const film of mieuxNotes) {
    homeFilms.append(creerCarte(film));
  }
}

// 4.5 devient "4,5"
function formaterNote(note) {
  return note.toLocaleString("fr", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

// 119093 devient "119 093"
function formaterNombre(nombre) {
  return nombre.toLocaleString("fr");
}

// Cinq étoiles, remplies selon la note (sur 5)
function creerEtoiles(note) {
  const etoiles = document.createElement("span");
  etoiles.className = "stars";
  etoiles.setAttribute("aria-hidden", "true");
  etoiles.style.setProperty("--note", String(note / 5));
  etoiles.textContent = "★★★★★";
  return etoiles;
}

// Créer les filtres par humeur
function renderFilters() {
  filterList.replaceChildren();

  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "filter-chip";
  allButton.textContent = "Tous";
  allButton.setAttribute("aria-pressed", String(!selectedMood));

  allButton.addEventListener("click", () => {
    selectedMood = "";
    renderFilters();
    mettreAJourRecherche();
  });

  filterList.append(allButton);

  moodNames.forEach((mood) => {
    const chip = document.createElement("button");

    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = mood;
    chip.setAttribute("aria-pressed", String(selectedMood === mood));

    chip.addEventListener("click", () => {
      selectedMood = selectedMood === mood ? "" : mood;

      renderFilters();
      mettreAJourRecherche();
    });

    filterList.append(chip);
  });
}

// Rechercher, trier, puis afficher les films avec afficherLieux
function mettreAJourRecherche() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const sort = document.querySelector("#sort-select").value;

  const filmsTrouves = tousLesLieux.filter((film) => {
    const matchesMood = !selectedMood || film.mood === selectedMood;

    const searchableText = (film.titre + " " + film.mood + " " + film.annee)
      .toLocaleLowerCase("fr");

    return matchesMood && searchableText.includes(query);
  });

  if (sort === "title") {
    filmsTrouves.sort((a, b) => a.titre.localeCompare(b.titre, "fr"));
  } else if (sort === "recent") {
    filmsTrouves.sort((a, b) => b.annee - a.annee);
  } else if (sort === "rating") {
    // Les fiches sans note (proposées par le formulaire) vont à la fin
    filmsTrouves.sort((a, b) => (b.note ?? -1) - (a.note ?? -1));
  }

  afficherLieux(filmsTrouves);

  const count = filmsTrouves.length;

  resultsCount.textContent =
    count + " film" + (count > 1 ? "s" : "") + " trouvé" + (count > 1 ? "s" : "");

  emptyMessage.hidden = tousLesLieux.length === 0 || count !== 0;
}

// Changer d'écran
function showScreen(name) {
  Object.entries(screens).forEach(([key, screen]) => {
    screen.hidden = key !== name;
  });

  document.querySelector("#back-button").hidden = name === "home";
  // Sur téléphone, la barre du bas disparaît sur la fiche détaillée.
  // Sur ordinateur, le CSS la garde en haut de la page.
  document.querySelector(".bottom-nav").classList.toggle("nav-cachee", name === "detail");

  document.querySelector("#nav-home").classList.toggle("active", name === "home");
  document.querySelector("#nav-search").classList.toggle("active", name === "search");

  window.scrollTo(0, 0);
}

// Ouvrir la recherche
function showSearch(mood = "") {
  selectedMood = mood;
  searchInput.value = "";

  renderFilters();
  mettreAJourRecherche();
  showScreen("search");

  searchInput.focus();
}

// Ouvrir les détails d'un film
function showDetail(film) {
  previousScreen = screens.home.hidden ? "search" : "home";
  currentFilm = film;

  document.querySelector("#detail-title").textContent = film.titre;
  document.querySelector("#detail-year").textContent = film.annee;
  document.querySelector("#detail-duration").textContent = film.duree;
  document.querySelector("#detail-mood").textContent = "✦ " + film.mood;
  document.querySelector("#detail-description").textContent = film.description;

  const poster = document.querySelector("#detail-poster");
  poster.replaceChildren();

  if (film.affiche) {
    // Le cadre porte déjà role="img" et le nom : l'image elle-même a un alt vide.
    const image = document.createElement("img");
    image.src = film.affiche;
    image.alt = "";
    image.style.objectPosition = "center";

    image.addEventListener("error", () => {
      image.remove();
      poster.setAttribute("aria-label", "Affiche indisponible pour " + film.titre);
    });

    poster.setAttribute("aria-label", "Affiche de " + film.titre);
    poster.append(image);
  } else {
    poster.setAttribute("aria-label", "Affiche indisponible pour " + film.titre);
  }

  afficherNote(film);
  preparerBandeAnnonce(film);

  document.querySelector("#watch-message").textContent = "";
  document.querySelector("#watch-button").hidden = !film.bandeAnnonce;

  showScreen("detail");
  document.querySelector("#detail-back").focus();
}

// Bloc "note des spectateurs" de la fiche détaillée
function afficherNote(film) {
  const bloc = document.querySelector("#detail-rating");
  bloc.replaceChildren();

  if (typeof film.note !== "number") {
    bloc.hidden = true;
    return;
  }
  bloc.hidden = false;

  const valeur = document.createElement("p");
  valeur.className = "rating-value";

  const chiffre = document.createElement("strong");
  chiffre.textContent = formaterNote(film.note);

  const surCinq = document.createElement("span");
  surCinq.textContent = " / 5";

  const lu = document.createElement("span");
  lu.className = "sr-only";
  lu.textContent = "Note des spectateurs : " + formaterNote(film.note) + " sur 5.";

  valeur.append(lu, creerEtoiles(film.note), chiffre, surCinq);

  const source = document.createElement("p");
  source.className = "rating-source";

  let texte = "Spectateurs AlloCiné";
  if (typeof film.nbNotes === "number") {
    texte += " · " + formaterNombre(film.nbNotes) + " notes";
  }
  source.textContent = texte + " · ";

  const lien = document.createElement("a");
  lien.href = film.allocine;
  lien.target = "_blank";
  lien.rel = "noopener";
  lien.textContent = "Voir sur AlloCiné";
  source.append(lien);

  bloc.append(valeur, source);
}

// La bande-annonce : une image cliquable d'abord, la vidéo YouTube seulement
// après le clic. La page reste légère et YouTube ne charge rien avant.
function preparerBandeAnnonce(film) {
  const section = document.querySelector(".trailer-section");
  const zone = document.querySelector("#trailer");
  const lienZone = document.querySelector("#trailer-link");
  zone.replaceChildren();
  lienZone.replaceChildren();

  if (!film.bandeAnnonce) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "trailer-play";
  bouton.setAttribute("aria-label", "Lire la bande-annonce de " + film.titre);

  const vignette = document.createElement("img");
  vignette.src = "https://i.ytimg.com/vi/" + film.bandeAnnonce + "/hqdefault.jpg";
  vignette.alt = "";
  vignette.loading = "lazy";
  vignette.addEventListener("error", () => vignette.remove());

  const icone = document.createElement("span");
  icone.className = "trailer-icon";
  icone.setAttribute("aria-hidden", "true");
  icone.textContent = "▶";

  bouton.append(vignette, icone);
  bouton.addEventListener("click", () => lancerBandeAnnonce(film));
  zone.append(bouton);

  const lien = document.createElement("a");
  lien.href = "https://www.youtube.com/watch?v=" + film.bandeAnnonce;
  lien.target = "_blank";
  lien.rel = "noopener";
  lien.textContent = "Ouvrir la bande-annonce sur YouTube";
  lienZone.append(lien);
}

function lancerBandeAnnonce(film) {
  const zone = document.querySelector("#trailer");
  const video = document.createElement("iframe");
  video.src = "https://www.youtube-nocookie.com/embed/" + film.bandeAnnonce + "?autoplay=1&rel=0";
  video.title = "Bande-annonce de " + film.titre;
  video.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  video.allowFullscreen = true;
  zone.replaceChildren(video);
  video.focus();
}

// Retour à l'accueil
function showHome() {
  showScreen("home");
  document.querySelector("#logo").focus();
}

// Retour à l'écran précédent
function goBack() {
  if (!screens.detail.hidden) {
    showScreen(previousScreen);

    if (previousScreen === "search") {
      searchInput.focus();
    } else {
      document.querySelector("#logo").focus();
    }
  } else {
    showHome();
  }
}

// Boutons des humeurs de l'accueil
document.querySelectorAll(".mood-tile").forEach((button) => {
  button.addEventListener("click", () => {
    showSearch(button.dataset.mood);
  });
});

// Recherche depuis l'accueil
homeSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const query = homeSearch.value;

    showSearch("");
    searchInput.value = query;
    mettreAJourRecherche();
  }
});

// Bouton de recherche en haut
document.querySelector("#search-button").addEventListener("click", () => {
  showSearch("");
});

// Voir tous les films
document.querySelector("#all-films-button").addEventListener("click", () => {
  showSearch("");
});

// Recherche instantanée
searchInput.addEventListener("input", mettreAJourRecherche);

// Tri des films
document.querySelector("#sort-select").addEventListener("change", mettreAJourRecherche);

// Navigation du bas
document.querySelector("#nav-home").addEventListener("click", showHome);

document.querySelector("#nav-search").addEventListener("click", () => {
  showSearch("");
});

// Le message s'écrit dans la page (pas de fenêtre alert), puis disparaît.
const navMessage = document.querySelector("#nav-message");
let navMessageTimer = null;

document.querySelector("#nav-profile").addEventListener("click", () => {
  navMessage.textContent = "La section Profil sera ajoutée plus tard.";
  navMessage.hidden = false;

  clearTimeout(navMessageTimer);
  navMessageTimer = setTimeout(() => {
    navMessage.hidden = true;
    navMessage.textContent = "";
  }, 3000);
});

// Boutons de retour
document.querySelector("#back-button").addEventListener("click", goBack);
document.querySelector("#detail-back").addEventListener("click", goBack);

// Retour à l'accueil depuis les détails
document.querySelector("#home-button").addEventListener("click", showHome);

// Logo
document.querySelector("#logo").addEventListener("click", (event) => {
  event.preventDefault();
  showHome();
});

// Bouton "Voir la bande-annonce" : descend jusqu'à la vidéo et la lance
document.querySelector("#watch-button").addEventListener("click", () => {
  if (currentFilm && currentFilm.bandeAnnonce) {
    document.querySelector(".trailer-section").scrollIntoView({ block: "center" });
    lancerBandeAnnonce(currentFilm);
  }
});

// ----- Chargement de data.json (semaine 11) -----
zoneEtat.textContent = "Chargement des films…";
copierEtat();
fetch("data.json")
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    return reponse.json();
  })
  .then(function (donnees) {
    zoneEtat.textContent = "";
    tousLesLieux = donnees;
    if (tousLesLieux.length === 0) {
      zoneEtat.textContent = "Aucun film pour le moment.";
      copierEtat();
      return;
    }
    copierEtat();
    afficherAccueil();
    renderFilters();
    mettreAJourRecherche();
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneEtat.textContent = "Impossible de charger les films. Recharge la page dans un moment.";
    copierEtat();
  });

// ----- Formulaire : proposer un film (semaine 12) -----
const formulaire = document.getElementById("proposer");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  const donnees = new FormData(formulaire);
  const titre = donnees.get("titre").trim();
  const annee = Number(donnees.get("annee").trim());

  const erreurs = [];

  if (titre.length < 2) {
    erreurs.push("Le titre doit avoir au moins 2 caractères.");
  }
  if (!Number.isInteger(annee) || annee < 1895 || annee > 2026) {
    erreurs.push("L'année doit être un nombre entre 1895 et 2026.");
  }

  const zoneErreurs = document.getElementById("erreurs");
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
    return;
  }
  zoneErreurs.textContent = "";

  tousLesLieux.unshift({
    id: tousLesLieux.length + 1,
    titre: titre,
    annee: annee,
    duree: "À confirmer",
    mood: "À classer",
    affiche: "",
    description: "Proposé par un visiteur, à vérifier."
  });

  afficherAccueil();
  mettreAJourRecherche();
  formulaire.reset();
});
