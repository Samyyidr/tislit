
"use strict";

function changerQte(id, delta) {
    var panier = lirePanier();
    panier.forEach(function (l) { if (l.id === id) { l.qte += delta; } });
    panier = panier.filter(function (l) { return l.qte > 0; });
    ecrirePanier(panier);
    majCompteurs();
    afficherPanier();
}
function retirer(id) {
    ecrirePanier(lirePanier().filter(function (l) { return l.id !== id; }));
    majCompteurs();
    afficherPanier();
}
function viderPanier() {
    if (lirePanier().length === 0) { return; }
    if (confirm("Vider votre panier ?")) {
        localStorage.removeItem(CLE_PANIER);
        majCompteurs();
        afficherPanier();
    }
}

function afficherPanier() {
    var zone = document.getElementById("contenu-panier");
    var panier = lirePanier();
    if (panier.length === 0) {
        zone.innerHTML = '<p class="panier-vide">Votre panier est vide. ' +
            '<a href="produits.html" style="color:#a94b2f;text-decoration:underline;">Voir la collection</a></p>';
        return;
    }
    var lignes = "";
    panier.forEach(function (l) {
        var p = produitParId(l.id);
        var sous = p.prix * l.qte;
        lignes += '' +
            '<tr>' +
                '<td>' + p.nom + ' <span style="color:#9b8050">&middot; ' + p.cat + '</span></td>' +
                '<td class="col-d">' + formatPrix(p.prix) + '</td>' +
                '<td class="col-c">' +
                    '<button class="btn-qte" data-id="' + p.id + '" data-a="moins">&minus;</button>' +
                    '<span style="padding:0 8px;">' + l.qte + '</span>' +
                    '<button class="btn-qte" data-id="' + p.id + '" data-a="plus">+</button>' +
                '</td>' +
                '<td class="col-d">' + formatPrix(sous) + '</td>' +
                '<td class="col-c"><button class="btn-suppr" data-id="' + p.id + '">Retirer</button></td>' +
            '</tr>';
    });
    zone.innerHTML = '' +
        '<table class="tableau-panier">' +
            '<caption>R&eacute;capitulatif de votre s&eacute;lection</caption>' +
            '<thead><tr>' +
                '<th>Robe</th><th class="col-d">Prix</th><th class="col-c">Quantit&eacute;</th>' +
                '<th class="col-d">Sous-total</th><th class="col-c">Action</th>' +
            '</tr></thead>' +
            '<tbody>' + lignes + '</tbody>' +
        '</table>' +
        '<div class="panier-pied">' +
            '<button class="btn btn-vide" id="btn-vider">Vider le panier</button>' +
            '<p class="panier-total">Total : <strong>' + formatPrix(totalPanier()) + '</strong></p>' +
        '</div>';

    zone.querySelectorAll(".btn-qte").forEach(function (b) {
        b.addEventListener("click", function () {
            changerQte(Number(b.getAttribute("data-id")), b.getAttribute("data-a") === "plus" ? 1 : -1);
        });
    });
    zone.querySelectorAll(".btn-suppr").forEach(function (b) {
        b.addEventListener("click", function () { retirer(Number(b.getAttribute("data-id"))); });
    });
    document.getElementById("btn-vider").addEventListener("click", viderPanier);
}

function montrerErreur(idErr, message) {
    document.getElementById(idErr).textContent = message;
}
function gererCommande(e) {
    e.preventDefault();
    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var tel = document.getElementById("tel").value.trim();
    var cgv = document.getElementById("cgv").checked;
    var msg = document.getElementById("message-confirmation");
    var ok = true;

    montrerErreur("err-nom", ""); montrerErreur("err-email", ""); montrerErreur("err-tel", "");

    if (!validerNom(nom))   { montrerErreur("err-nom", "Nom invalide (2 lettres minimum)."); ok = false; }
    if (!validerEmail(email)) { montrerErreur("err-email", "Adresse email invalide."); ok = false; }
    if (!validerTel(tel))   { montrerErreur("err-tel", "T\u00e9l\u00e9phone invalide (ex : 0550000000)."); ok = false; }

    if (!ok) { return; }
    if (!cgv) { alert("Veuillez accepter les conditions de vente."); return; }
    if (lirePanier().length === 0) { alert("Votre panier est vide : ajoutez une robe d'abord."); return; }
    if (!confirm("Confirmer la commande pour un total de " + totalPanier() + " DA ?")) { return; }

    msg.className = "message-confirmation";
    msg.innerHTML = "Tanemmirt <strong>" + nom + "</strong> ! Votre commande est enregistr&eacute;e. " +
        "Un email de confirmation sera envoy&eacute; &agrave; " + email + ".";
    msg.style.display = "block";
    localStorage.removeItem(CLE_PANIER);
    majCompteurs();
    afficherPanier();
    document.getElementById("formulaire-commande").reset();
}

function init() {
    initCommun();
    afficherPanier();

    var session = lireSession();
    if (session) {
        document.getElementById("nom").value = session.nom;
        document.getElementById("email").value = session.email;
    }
    document.getElementById("formulaire-commande").addEventListener("submit", gererCommande);
}
init();