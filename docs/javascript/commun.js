
"use strict";

var CLE_PANIER  = "tislit_panier";
var CLE_FAVORIS = "tislit_favoris";
var CLE_SESSION = "tislit_session";
var CLE_COMPTES = "tislit_comptes";   
var CLE_Q       = "tislit_q";         

var EN_CONTENU     = window.location.pathname.indexOf("/content/") !== -1;
var VERS_RACINE    = EN_CONTENU ? "../" : "";
var CHEMIN_CONTENU = EN_CONTENU ? "" : "content/";
var CHEMIN_IMAGES  = VERS_RACINE + "images/";


var RE_EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;            
var RE_NOM   = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,39}$/;       
var RE_MDP   = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;            
var RE_TEL   = /^0[5-7][0-9]{8}$/;                         

function validerEmail(v) { return RE_EMAIL.test(v); }
function validerNom(v)   { return RE_NOM.test(v); }
function validerMdp(v)   { return RE_MDP.test(v); }
function validerTel(v)   { return v === "" || RE_TEL.test(v); }   


function formatPrix(n) {                
    var s = String(n), res = "", c = 0;
    for (var i = s.length - 1; i >= 0; i--) {
        res = s.charAt(i) + res;
        c++;
        if (c % 3 === 0 && i > 0) { res = " " + res; }
    }
    return res + " DA";
}
function produitParId(id) {
    return PRODUITS.filter(function (p) { return p.id === id; })[0];
}


function lirePanier() {
    var brut = localStorage.getItem(CLE_PANIER);
    return brut === null ? [] : JSON.parse(brut);
}
function ecrirePanier(p) { localStorage.setItem(CLE_PANIER, JSON.stringify(p)); }
function ajouterAuPanier(id) {
    var panier = lirePanier(), trouve = false;
    for (var i = 0; i < panier.length; i++) {
        if (panier[i].id === id) { panier[i].qte++; trouve = true; }
    }
    if (!trouve) { panier.push({ id: id, qte: 1 }); }
    ecrirePanier(panier);
    majCompteurs();
}
function totalPanier() {
    return lirePanier().reduce(function (s, l) {
        return s + produitParId(l.id).prix * l.qte;
    }, 0);
}
function nbArticles() {
    return lirePanier().reduce(function (s, l) { return s + l.qte; }, 0);
}

function lireFavoris() {
    var brut = localStorage.getItem(CLE_FAVORIS);
    return brut === null ? [] : JSON.parse(brut);
}
function estFavori(id) { return lireFavoris().indexOf(id) !== -1; }
function basculerFavori(id) {
    var favs = lireFavoris();
    if (favs.indexOf(id) === -1) { favs.push(id); }
    else { favs = favs.filter(function (x) { return x !== id; }); }
    localStorage.setItem(CLE_FAVORIS, JSON.stringify(favs));
    majCompteurs();
}


function lireComptes() {
    var brut = localStorage.getItem(CLE_COMPTES);
    return brut === null ? [] : JSON.parse(brut);
}
function ouvrirSession(utilisateur) {
    localStorage.setItem(CLE_SESSION, JSON.stringify(utilisateur));
}
function lireSession() {
    var brut = localStorage.getItem(CLE_SESSION);
    return brut === null ? null : JSON.parse(brut);
}
function fermerSession() { localStorage.removeItem(CLE_SESSION); }


function majCompteurs() {
    var cp = document.getElementById("compteur-panier");
    var cf = document.getElementById("compteur-favoris");
    if (cp) { cp.textContent = nbArticles(); }
    if (cf) { cf.textContent = lireFavoris().length; }
}
function majNavSession() {
    var lien = document.getElementById("lien-compte");
    if (!lien) { return; }
    var session = lireSession();
    if (session) {
        var prenom = session.nom.split(" ")[0];
        lien.textContent = "\u23FB " + prenom;
        lien.href = "#";
        lien.title = "Se déconnecter";
        lien.addEventListener("click", function (e) {
            e.preventDefault();
            if (confirm("Se déconnecter de votre compte Tislit ?")) {
                fermerSession();
                window.location.href = VERS_RACINE + "index.html";
            }
        });
    } else {
        lien.textContent = "se connecter";
        lien.href = CHEMIN_CONTENU + "connexion.html";
    }
}


function initRechercheGlobale() {
    var input = document.getElementById("recherche");
    if (!input) { return; }
    if (document.getElementById("liste-produits")) { return; } 
    input.addEventListener("keyup", function (e) {
        if (e.key === "Enter" && input.value.trim() !== "") {
            localStorage.setItem(CLE_Q, input.value.trim());
            window.location.href = CHEMIN_CONTENU + "produits.html";
        }
    });
}


function initCommun() {
    majCompteurs();
    majNavSession();
    initRechercheGlobale();
}