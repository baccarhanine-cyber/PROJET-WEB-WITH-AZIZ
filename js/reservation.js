// Remplir la liste à partir du tableau commun.
function initialiserReservation() {
    var html = '<option value="">Choisir un événement</option>';
    for (var i = 0; i < events.length; i++) {
        html += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
    }
    document.getElementById("event").innerHTML = html;
    calculer();
}

// Calculer le prix sans enregistrer de réservation.
var unite = 0;
var subtotal = 0;
var discount = 0;
var total = 0;
var confirme = false;

function calculer() {
    var e = trouverEvent(document.getElementById("event").value);
    var q = parseFloat(document.getElementById("quantity").value);
    var tier = document.getElementById("tier").value;
    var promo = sansEspaces(document.getElementById("promo").value).toUpperCase();
    document.getElementById("error").textContent = "";
    if (e == null) {
        document.getElementById("summary").textContent = "Choisissez un événement.";
        document.getElementById("eventInfo").textContent = "";
        return false;
    }
    document.getElementById("eventInfo").textContent =
        dateEvent(e) + " - " + e.venue + " - Places : " + places(e);
    if (!(q >= 1 && q <= 5 && q == Math.floor(q))) {
        document.getElementById("summary").textContent = "Quantité : entier de 1 à 5.";
        return false;
    }
    unite = e.prices.standard;
    if (tier == "premium") {
        unite = e.prices.premium;
    }
    subtotal = unite * q;
    discount = 0;
    if (promo == "EVENT10") {
        discount = Math.round(subtotal * 0.10);
    }
    total = subtotal - discount;
    document.getElementById("summary").textContent =
        "Prix unitaire : " + prixTND(unite) + " | Sous-total : " + prixTND(subtotal) +
        " | Réduction : " + prixTND(discount) + " | Total : " + prixTND(total);
    if (promo != "" && promo != "EVENT10") {
        document.getElementById("error").textContent = "Code invalide. Utilisez EVENT10 ou effacez le code.";
        return false;
    }
    return true;
}

function reserver() {
    if (confirme || !calculer()) {
        return;
    }
    var e = trouverEvent(document.getElementById("event").value);
    var q = parseInt(document.getElementById("quantity").value);
    var liste = lireReservations();
    if (liste == null) {
        document.getElementById("error").textContent = "Stockage inaccessible.";
        return;
    }
    if (!futur(e) || q > places(e)) {
        document.getElementById("error").textContent = "Événement passé ou places insuffisantes.";
        return;
    }
    // Référence unique, même après une annulation.
    var numero = liste.length + 1;
    var reference = "EP-" + numero;
    var i = 0;
    while (i < liste.length) {
        if (liste[i].reference == reference) {
            numero++;
            reference = "EP-" + numero;
            i = 0;
        } else {
            i++;
        }
    }
    var prenom = sansEspaces(document.getElementById("firstName").value);
    var nom = sansEspaces(document.getElementById("lastName").value);
    if (prenom == "" || nom == "") {
        document.getElementById("error").textContent = "Saisissez un nom et un prénom.";
        return;
    }
    var billet = {
        reference: reference,
        eventId: e.id,
        firstName: prenom,
        lastName: nom,
        email: document.getElementById("email").value,
        tier: document.getElementById("tier").value,
        quantity: q,
        unitPrice: unite,
        subtotal: subtotal,
        discount: discount,
        total: total,
        status: "active",
        createdAt: new Date()
    };
    liste[liste.length] = billet;
    if (sauverReservations(liste)) {
        confirme = true;
        document.getElementById("submitBooking").disabled = true;
        document.getElementById("bookingMessage").textContent =
            "Réservation simulée confirmée : " + reference;
    } else {
        document.getElementById("error").textContent = "Impossible de sauvegarder.";
    }
}
