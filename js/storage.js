// Houni nkhaznou les reservations fel navigateur; JSON y7awwel liste l texte w l3aks.
var cle = "eventpass.reservations.v3";

// Tjib les reservations mel localStorage. Tarja3 liste fergha ken ma fama chay,
// w tarja3 null ken fama mochkel, bech ma nbadlouch données ma9rouyin ghalet.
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
        // Ken les données ma yethamlouch, ma nfasa5ouhomch.
    }
    return null;
}

// T7awwel liste l texte w tkhazzenha; true ya3ni tkhaznet bel behi.
function sauverReservations(liste) {
    try {
        localStorage.setItem(cle, JSON.stringify(liste));
        return true;
    } catch (erreur) {
        return false;
    }
}

// T7seb 9addech mazelou blayes ba3d ma tna7i les billets elli mazelt active.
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

// T7adher carte HTML mta3 event; avecDetails t9ol ken nzidou bouton details.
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
