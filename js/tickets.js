function afficherBillets() {
    var liste = lireReservations();
    var zone = document.getElementById("tickets");
    zone.innerHTML = "";
    if (liste == null) {
        zone.textContent = "Erreur de stockage.";
        return;
    }
    var recherche = document.getElementById("referenceSearch").value.toUpperCase();
    var html = "";
    var nombre = 0;
    for (var i = 0; i < liste.length; i++) {
        var b = liste[i];
        if (b.status == "active" && b.reference.toUpperCase().indexOf(recherche) != -1) {
            var e = trouverEvent(b.eventId);
            if (e != null) {
                html += '<article><p class="kicker">EVENTPASS / BILLET NUMÉRIQUE</p><h3 id="ref' + i + '"></h3><p id="nom' + i + '"></p>';
                html += '<p id="info' + i + '"></p>';
                if (futur(e)) {
                    html += '<button onclick="demanderAnnulation(' + i + ')">Annuler</button>';
                }
                html += '</article>';
                nombre++;
            }
        }
    }
    zone.innerHTML = html;
    // Les noms saisis ne sont jamais interprétés comme du HTML.
    for (var i = 0; i < liste.length; i++) {
        var b = liste[i];
        var e = trouverEvent(b.eventId);
        if (document.getElementById("nom" + i) != null) {
            document.getElementById("ref" + i).textContent = b.reference;
            document.getElementById("nom" + i).textContent = b.firstName + " " + b.lastName;
            document.getElementById("info" + i).textContent =
                e.title + " | " + dateEvent(e) + " | " + b.tier + " | Quantité : " +
                b.quantity + " | Total : " + prixTND(b.total) + " | Actif - Simulation";
        }
    }
    if (nombre == 0) {
        zone.textContent = "Aucun billet trouvé";
    }
}

function demanderAnnulation(i) {
    var liste = lireReservations();
    if (liste == null || liste[i] == null) {
        return;
    }
    // prompt est présenté dans le cours, diapositive 19.
    var reponse = prompt("Écrivez OUI pour annuler " + liste[i].reference, "");
    if (reponse == "OUI" && liste[i].status == "active" && futur(trouverEvent(liste[i].eventId))) {
        liste[i].status = "cancelled";
        if (sauverReservations(liste)) {
            document.getElementById("ticketMessage").textContent = "Billet annulé";
            afficherBillets();
        } else {
            document.getElementById("ticketMessage").textContent = "Impossible de sauvegarder";
        }
    }
}
