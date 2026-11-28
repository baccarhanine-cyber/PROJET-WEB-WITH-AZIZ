// T3ammer liste mta3 les events fel menu, w ta3mel 7seb awal marra.
function initialiserReservation() {
    var html = '<option value="">Choisir un événement</option>';
    for (var i = 0; i < events.length; i++) {
        html += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
    }
    document.getElementById("event").innerHTML = html;
    calculer();
}

// Les variables hedhouma yesta3mlouhom calculer() w reserver() bech yesta3mlou nafs el 7seb.
var unite = 0;
var subtotal = 0;
var discount = 0;
var total = 0;
var confirme = false;

function calculer() {
    // N9raw chnowa e5tar l user fel formulaire.
    var e = trouverEvent(document.getElementById("event").value);
    var q = parseFloat(document.getElementById("quantity").value);
    var tier = document.getElementById("tier").value;
    var promo = sansEspaces(document.getElementById("promo").value).toUpperCase();
    document.getElementById("error").textContent = "";
    // Ken ma e5tar 7atta event, ma nkamlouch el 7seb.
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
    // N5tarou prix 7asb naw3 el billet, n7asbou el majmou3 w remise ken fama.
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
    // Nethabtou mel 7seb, les blayes w ma3loumet el user 9bal ma nsajlou el billet.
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
    // Nlawjou 3la ra9m ma testa3malch 9bal, 7atta ken billet 9dim telgha.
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
    // Hedhom ma3loumet el reservation elli bech nkhaznouhom fel navigateur.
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
