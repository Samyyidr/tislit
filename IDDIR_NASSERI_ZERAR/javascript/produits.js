
"use strict";


function carteProduit(p) {
    var fav = estFavori(p.id);
    return '' +
        '<article class="carte-produit">' +
            '<div class="carte-photo-zone">' +
                '<span class="badge-cat">' + p.cat + '</span>' +
                '<button class="btn-fav ' + (fav ? "actif" : "") + '" data-fav="' + p.id + '">' +
                    (fav ? "&#9829;" : "&#9825;") + '</button>' +
                '<img class="carte-photo" src="' + CHEMIN_IMAGES + p.img + '" alt="Robe kabyle ' + p.nom + '">' +
            '</div>' +
            '<h3 class="carte-nom">' + p.nom + '</h3>' +
            '<p class="carte-desc">' + p.desc + '</p>' +
            '<div class="carte-bas">' +
                '<span class="carte-prix">' + formatPrix(p.prix) + '</span>' +
                '<button class="btn-ajouter" data-add="' + p.id + '">Ajouter</button>' +
            '</div>' +
        '</article>';
}

function afficherProduits(liste) {
    var zone = document.getElementById("liste-produits");
    var vide = document.getElementById("aucun-resultat");
    if (liste.length === 0) { zone.innerHTML = ""; vide.style.display = "block"; return; }
    vide.style.display = "none";
    zone.innerHTML = liste.map(carteProduit).join("");

   
    zone.querySelectorAll(".btn-ajouter").forEach(function (b) {
        b.addEventListener("click", function () {
            ajouterAuPanier(Number(b.getAttribute("data-add")));
            b.textContent = "Ajout\u00e9 \u2713";
            var ref = b;
            setTimeout(function () { ref.textContent = "Ajouter"; }, 1100);
        });
    });
   
    zone.querySelectorAll(".btn-fav").forEach(function (b) {
        b.addEventListener("click", function () {
            basculerFavori(Number(b.getAttribute("data-fav")));
            appliquerFiltres();
        });
    });
}


function appliquerFiltres() {
    var cat = document.getElementById("filtre-cat").value;
    var tri = document.getElementById("tri-prix").value;
    var rech = document.getElementById("recherche").value.toLowerCase().trim();

    var liste = PRODUITS.slice();
    if (cat !== "tout") {
        liste = liste.filter(function (p) { return p.cat === cat; });
    }
    if (rech !== "") {
        liste = liste.filter(function (p) {
            return p.nom.toLowerCase().indexOf(rech) !== -1
                || p.cat.toLowerCase().indexOf(rech) !== -1;
        });
    }
    switch (tri) {
        case "croissant":   liste.sort(function (a, b) { return a.prix - b.prix; }); break;
        case "decroissant": liste.sort(function (a, b) { return b.prix - a.prix; }); break;
        case "nom":         liste.sort(function (a, b) { return a.nom > b.nom ? 1 : -1; }); break;
        default: break;
    }
    afficherProduits(liste);
}

function init() {
    initCommun();

    var hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (hash === "Mariage" || hash === "Traditionnelle" || hash === "Moderne") {
        document.getElementById("filtre-cat").value = hash;
    }
    var q = localStorage.getItem(CLE_Q);
    if (q) { document.getElementById("recherche").value = q; localStorage.removeItem(CLE_Q); }

    document.getElementById("filtre-cat").addEventListener("change", appliquerFiltres);
    document.getElementById("tri-prix").addEventListener("change", appliquerFiltres);
    document.getElementById("recherche").addEventListener("keyup", appliquerFiltres);

    appliquerFiltres();
}
init();