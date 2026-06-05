
"use strict";

function err(id, message) { document.getElementById(id).textContent = message; }

function emailDejaPris(email) {
    var dansListe = UTILISATEURS.some(function (u) {
        return u.email.toLowerCase() === email.toLowerCase();
    });
    var dansComptes = lireComptes().some(function (u) {
        return u.email.toLowerCase() === email.toLowerCase();
    });
    return dansListe || dansComptes;
}

function gererInscription(e) {
    e.preventDefault();

    var nom  = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var tel  = document.getElementById("tel").value.trim();
    var mdp  = document.getElementById("mdp").value;
    var mdp2 = document.getElementById("mdp2").value;
    var cgu  = document.getElementById("cgu").checked;
    var message = document.getElementById("auth-message");
    var ok = true;

    
    ["err-nom", "err-email", "err-tel", "err-mdp", "err-mdp2"].forEach(function (id) { err(id, ""); });
    message.style.display = "none";

   
    if (!validerNom(nom))    { err("err-nom", "Nom invalide (lettres uniquement, 2 minimum)."); ok = false; }
    if (!validerEmail(email)) { err("err-email", "Adresse email invalide."); ok = false; }
    else if (emailDejaPris(email)) { err("err-email", "Cet email a d\u00e9j\u00e0 un compte."); ok = false; }
    if (!validerTel(tel))    { err("err-tel", "T\u00e9l\u00e9phone invalide (ex : 0550000000)."); ok = false; }
    if (!validerMdp(mdp))    { err("err-mdp", "6 caract\u00e8res minimum, avec lettres et chiffres."); ok = false; }
    if (mdp2 !== mdp)        { err("err-mdp2", "Les mots de passe ne correspondent pas."); ok = false; }

    if (!ok) { return; }
    if (!cgu) { alert("Veuillez accepter les conditions d'utilisation."); return; }

    
    var comptes = lireComptes();
    comptes.push({ nom: nom, email: email, mdp: mdp });
    localStorage.setItem(CLE_COMPTES, JSON.stringify(comptes));

  
    ouvrirSession({ nom: nom, email: email });
    message.innerHTML = "Bienvenue <strong>" + nom + "</strong> ! Votre compte a \u00e9t\u00e9 cr\u00e9\u00e9. Redirection\u2026";
    message.style.display = "block";
    setTimeout(function () { window.location.href = VERS_RACINE + "index.html"; }, 1400);
}

initCommun();
document.getElementById("form-inscription").addEventListener("submit", gererInscription);