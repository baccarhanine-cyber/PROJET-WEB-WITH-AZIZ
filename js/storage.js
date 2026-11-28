// Exception autorisée : localStorage et JSON (cahier des charges, p. 4).
var cle = "eventpass.reservations.v3";

function lireReservations() {
    try {
        var texte = localStorage.getItem(cle);
        if (texte == null) {
            return [];
        }
        var liste = JSON.parse(texte);
        if (Array.isArray(liste)) {
            return liste;
        }
    } catch (erreur) {
        // Ne pas écraser des données illisibles.
    }
    return null;
}

function sauverReservations(liste) {
    try {
        localStorage.setItem(cle, JSON.stringify(liste));
        return true;
    } catch (erreur) {
        return false;
    }
}

function places(event) {
    var liste = lireReservations();
    if (liste == null) {
        return 0;
    }
    var reste = event.capacity;
    for (var i = 0; i < liste.length; i++) {
        if (liste[i].eventId == event.id && liste[i].status == "active") {
            reste = reste - liste[i].quantity;
        }
    }
    return reste;
}

// Une carte est construite uniquement avec les données fictives.
function carte(event, avecDetails) {
    var html = '<article class="event-card"><img src="' + event.image + '" alt="' + event.imageAlt + '">';
    html += "<h3>" + event.title + "</h3>";
    html += '<p class="tag">' + event.category + " - " + event.city + "</p>";
    html += "<p>Date démo : " + dateEvent(event) + "</p>";
    html += "<p>" + event.programme.split(". Date et programme")[0] + "</p>";
    html += '<p class="price">' + prixTND(event.prices.standard) + "</p>";
    html += "<p>Places disponibles : " + places(event) + "</p>";
    if (!futur(event)) {
        html += "<p>Événement passé</p>";
    } else if (places(event) <= 0) {
        html += "<p>Complet ou stockage indisponible</p>";
    } else {
        html += '<p><a class="button" href="reservation.html">Réserver</a></p>';
    }
    if (avecDetails) {
        html += '<button onclick="detailsEvent(\'' + event.id + '\')">Détails</button>';
    }
    return html + "</article>";
}
