
"use strict";

function bandeLosanges(position) {
    var bande = document.createElement("div");
    bande.className = "bande-losanges " + position;
    for (var i = 0; i < 9; i++) {
        var lo = document.createElement("span");
        lo.className = "losange" + (i % 2 === 1 ? " alt" : "");
        bande.appendChild(lo);
    }
    return bande;
}
function etoileCompas() {
    var et = document.createElement("div");
    et.className = "etoile";
    ["v-h", "v-b", "h-g", "h-d"].forEach(function (cls) {
        var s = document.createElement("span");
        s.className = cls;
        et.appendChild(s);
    });
    var coeur = document.createElement("div");
    coeur.className = "etoile-coeur";
    et.appendChild(coeur);
    return et;
}
function construireCategories() {
    var grille = document.getElementById("cat-grille");
    CATEGORIES.forEach(function (c) {
        var carte = document.createElement("div");
        carte.className = "cat-carte " + c.classe;

        var cadre = document.createElement("div");
        cadre.className = "cat-cadre";

        ["coin-tl", "coin-tr", "coin-bl", "coin-br"].forEach(function (k) {
            var coin = document.createElement("span");
            coin.className = "coin " + k;
            cadre.appendChild(coin);
        });
        cadre.appendChild(bandeLosanges("bande-haut"));
        cadre.appendChild(bandeLosanges("bande-bas"));

        var tg = document.createElement("div");
        tg.className = "tifinagh tifinagh-g";
        tg.innerHTML = "&#11817;<br>&#11865;<br>&#11804;";
        var td = document.createElement("div");
        td.className = "tifinagh tifinagh-d";
        td.innerHTML = "&#11816;<br>&#11862;<br>&#11827;";
        cadre.appendChild(tg);
        cadre.appendChild(td);

        var med = document.createElement("div");
        med.className = "medaillon";
        med.appendChild(etoileCompas());
        cadre.appendChild(med);

        var label = document.createElement("div");
        label.className = "cat-label";
        label.innerHTML = c.label;
        cadre.appendChild(label);

        carte.appendChild(cadre);

        
        carte.addEventListener("click", function () {
            window.location.href = CHEMIN_CONTENU + "produits.html#" + c.cible;
        });

        grille.appendChild(carte);
    });
}

function carteApercu(p) {
    return '' +
        '<article class="carte-produit">' +
            '<div class="carte-photo-zone">' +
                '<span class="badge-cat">' + p.cat + '</span>' +
                '<img class="carte-photo" src="' + CHEMIN_IMAGES + p.img + '" alt="Robe kabyle ' + p.nom + '">' +
            '</div>' +
            '<h3 class="carte-nom">' + p.nom + '</h3>' +
            '<div class="carte-bas">' +
                '<span class="carte-prix">' + formatPrix(p.prix) + '</span>' +
                '<a class="btn-ajouter" href="' + CHEMIN_CONTENU + 'produits.html">Voir</a>' +
            '</div>' +
        '</article>';
}
function afficherApercu() {
    var zone = document.getElementById("apercu-produits");
    var trois = PRODUITS.slice(0, 3);            
    zone.innerHTML = trois.map(carteApercu).join("");
}

initCommun();
construireCategories();
afficherApercu();