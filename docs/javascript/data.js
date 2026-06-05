
"use strict";

var PRODUITS = [
    { id: 1, nom: "Dihya",        cat: "Mariage",        prix: 145000,
      desc: "Robe de mari&eacute;e bleu nuit, broderie fil d'or et perles, ceinture fettoul.",
      img: "dihya.jpg" },
    { id: 2, nom: "Lalla Fadhma", cat: "Mariage",        prix: 138000,
      desc: "Robe d'apparat ivoire, plastron brod&eacute; main et bijoux d'argent kabyles.",
      img: "lalla.jpg" },
    { id: 3, nom: "Tafsut",       cat: "Traditionnelle", prix: 72000,
      desc: "Taqendurt blanche aux motifs berb&egrave;res multicolores, esprit f&ecirc;te de village.",
      img: "tafsut.jpg" },
    { id: 4, nom: "Tanina",       cat: "Mariage",        prix: 119000,
      desc: "&Eacute;paules d&eacute;nud&eacute;es, broderie grenat et or, longue tra&icirc;ne brod&eacute;e.",
      img: "tanina.jpg" },
    { id: 5, nom: "Taziri",       cat: "Moderne",        prix: 86000,
      desc: "Robe satin&eacute;e vert d'eau, coupe &eacute;paules nues et broderies dor&eacute;es.",
      img: "taziri.jpg" },
    { id: 6, nom: "Tafat",        cat: "Traditionnelle", prix: 64000,
      desc: "Robe kabyle cr&egrave;me &agrave; rayures tiss&eacute;es et pompons, ceinture de laine.",
      img: "tafat.jpg" },
    { id: 7, nom: "Tilelli",      cat: "Moderne",        prix: 78000,
      desc: "Robe blanche fluide, perlage berb&egrave;re color&eacute; et manches voile.",
      img: "tilelli.jpg" },
    { id: 8, nom: "Tamaynut",     cat: "Moderne",        prix: 58000,
      desc: "Gandoura ivoire &eacute;pur&eacute;e, galon dor&eacute; et boutons, coupe quotidienne chic.",
      img: "tamaynut.jpg" }
];


var CATEGORIES = [
    { classe: "cat-berbere",    label: "berb&egrave;re",  cible: "Traditionnelle" },
    { classe: "cat-moderne",    label: "moderne",         cible: "Moderne" },
    { classe: "cat-chargee",    label: "charg&eacute;e",  cible: "Mariage" },
    { classe: "cat-accessoire", label: "accessoires",     cible: "tout" }
];


var UTILISATEURS = [
    { nom: "Lina Amrani",  email: "lina@tislit.dz",  mdp: "Azul1234" },
    { nom: "Dihya Saidi",  email: "dihya@tislit.dz", mdp: "Kabylie22" },
    { nom: "Admin Tislit", email: "admin@tislit.dz", mdp: "Tislit2024" }
];