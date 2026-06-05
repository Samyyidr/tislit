
"use strict";

function err(id, message) { document.getElementById(id).textContent = message; }

function chercherUtilisateur(email, mdp) {
    var tous = UTILISATEURS.concat(lireComptes());   
    var trouve = null;
    tous.forEach(function (u) {
        if (u.email.toLowerCase() === email.toLowerCase() && u.mdp === mdp) {
            trouve = u;
        }
    });
    return trouve;
}

function gererConnexion(e) {
    e.preventDefault();

    var email = document.getElementById("email").value.trim();
    var mdp = document.getElementById("mdp").value;
    var message = document.getElementById("auth-message");
    var ok = true;

    err("err-email", ""); err("err-mdp", "");
    message.style.display = "none";

    if (!validerEmail(email)) { err("err-email", "Adresse email invalide."); ok = false; }
    if (mdp === "") { err("err-mdp", "Veuillez saisir votre mot de passe."); ok = false; }
    if (!ok) { return; }

    var utilisateur = chercherUtilisateur(email, mdp);

    if (utilisateur) {
        ouvrirSession({ nom: utilisateur.nom, email: utilisateur.email });
        message.className = "message-confirmation";
        message.innerHTML = "Connexion r\u00e9ussie. Bonjour <strong>" +
            utilisateur.nom + "</strong> ! Redirection\u2026";
        message.style.display = "block";
        setTimeout(function () { window.location.href = VERS_RACINE + "index.html"; }, 1300);
    } else {
        message.className = "message-erreur";
        message.innerHTML = "Email ou mot de passe incorrect. Veuillez r\u00e9essayer.";
        message.style.display = "block";
    }
}

initCommun();
document.getElementById("form-connexion").addEventListener("submit", gererConnexion);