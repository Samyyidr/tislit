
"use strict";

function carteFavori(p) {
    return '' +
        '<article class="carte-produit">' +
            '<div class="carte-photo-zone">' +
                '<span class="badge-cat">' + p.cat + '</span>' +
                '<button class="btn-fav actif" data-fav="' + p.id + '">&#9829;</button>' +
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

function afficherFavoris() {
    var zone = document.getElementById("liste-favoris");
    var ids = lireFavoris();
    var liste = PRODUITS.filter(function (p) { return ids.indexOf(p.id) !== -1; });

    if (liste.length === 0) {
        zone.innerHTML = '<p class="favoris-vide">Vous n\'avez pas encore de favoris. ' +
            '<a href="produits.html">Parcourir la collection</a></p>';
        return;
    }
    zone.innerHTML = liste.map(carteFavori).join("");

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
            afficherFavoris();   
        });
    });
}

initCommun();
afficherFavoris();