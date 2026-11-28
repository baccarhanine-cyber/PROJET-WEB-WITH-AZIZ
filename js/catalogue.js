var filtresURLCharges = false;

function lireParametre(nom) {
    var chaine = window.location.search.substring(1);
    if (chaine == "") {
        return "";
    }
    var parties = chaine.split("&");
    for (var i = 0; i < parties.length; i++) {
        var morceau = parties[i].split("=");
        if (decodeURIComponent(morceau[0]) == nom) {
            return decodeURIComponent(morceau[1] || "");
        }
    }
    return "";
}

function chargerFiltresURL() {
    if (filtresURLCharges) {
        return;
    }
    var categorie = lireParametre("category");
    if (categorie != "") {
        document.getElementById("category").value = categorie;
    }
    filtresURLCharges = true;
}

// Lire les filtres, puis parcourir le tableau des événements.
function filtrer() {
    chargerFiltresURL();
    var recherche = document.getElementById("search").value.toUpperCase();
    var categorie = document.getElementById("category").value;
    var ville = document.getElementById("city").value;
    var date = document.getElementById("date").value;
    var prix = document.getElementById("maxPrice").value;
    var liste = [];

    for (var i = 0; i < events.length; i++) {
        var e = events[i];
        if (e.title.toUpperCase().indexOf(recherche) != -1 &&
            (categorie == "" || e.category == categorie) &&
            (ville == "" || e.city == ville) &&
            (date == "" || dateEvent(e) == date) &&
            (prix == "" || e.prices.standard / 1000 <= parseFloat(prix))) {
            liste[liste.length] = e;
        }
    }
    trier(liste);
    afficher(liste);
}

// Échanger deux éléments si leur ordre est incorrect.
function trier(liste) {
    var choix = document.getElementById("sort").value;
    for (var i = 0; i < liste.length; i++) {
        for (var j = i + 1; j < liste.length; j++) {
            var a = liste[i].startsAt;
            var b = liste[j].startsAt;
            if (choix == "price") {
                a = liste[i].prices.standard;
                b = liste[j].prices.standard;
            }
            if (a > b) {
                var temp = liste[i];
                liste[i] = liste[j];
                liste[j] = temp;
            }
        }
    }
}

function afficher(liste) {
    var html = "";
    for (var i = 0; i < liste.length; i++) {
        html += carte(liste[i], true);
    }
    if (liste.length == 0) {
        html = "<p>Aucun événement trouvé.</p>";
    }
    document.getElementById("results").innerHTML = html;
    document.getElementById("count").textContent = liste.length + " événement(s)";
    if (lireReservations() == null) {
        document.getElementById("count").textContent += " - Erreur de stockage";
    }
    fermerDetails();
}

function detailsEvent(id) {
    var e = trouverEvent(id);
    document.getElementById("details").innerHTML =
        "<h2>" + e.title + "</h2><p>" + e.venue + "</p><p>" +
        dateEvent(e) + " : " + e.startsAt.substring(11, 16) + " - " +
        e.endsAt.substring(11, 16) + "</p><p>" + e.programme +
        "</p><p>" + e.conditions + "</p><p>Premium : " +
        prixTND(e.prices.premium) + '</p><button onclick="fermerDetails()">Fermer</button>';
}

function fermerDetails() {
    document.getElementById("details").innerHTML = "";
}

function effacer() {
    document.getElementById("search").value = "";
    document.getElementById("category").value = "";
    document.getElementById("city").value = "";
    document.getElementById("date").value = "";
    document.getElementById("maxPrice").value = "";
    document.getElementById("sort").value = "date";
    filtrer();
}
