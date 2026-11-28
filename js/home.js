// El liste hedhi fiha les events elli bech yodhhorou fel accueil.
var vedettes = [];
// Houni n7ottou ra9m l event elli yet3aredh taw.
var position = 0;

// T7adher l accueil: tjamma3 les events elli fiha vedette,
// tal9a a9reb event jey w t3aredh awel 3 events jeyin.
function accueil() {
    vedettes = [];
    position = 0;
    var html = "";
    var prochain = null;
    var nombre = 0;
    // Ndourou 3la les events lkol w n7adhrou chnowa bech yodhhor fel page.
    for (var i = 0; i < events.length; i++) {
        var e = events[i];
        if (e.featured) {
            vedettes[vedettes.length] = e;
        }
        if (futur(e)) {
            if (prochain == null) {
                prochain = e;
            }
            if (nombre < 3) {
                html += carte(e);
                nombre++;
            }
        }
    }
    // N7ottou les cartes elli 7adharnahom fel blayes mta3hom fel HTML.
    document.getElementById("upcoming").innerHTML = html;
    if (prochain != null) {
        document.getElementById("next").textContent = prochain.title + " - " + dateEvent(prochain);
    } else {
        document.getElementById("next").textContent = "Aucun événement à venir.";
    }
    afficherVedette();
}

// Twarri l event elli ra9mou fel position w ta7t mennou ra9mou fel liste.
function afficherVedette() {
    if (vedettes.length > 0) {
        document.getElementById("featured").innerHTML =
            carte(vedettes[position]) + "<p>" + (position + 1) + " / " + vedettes.length + "</p>";
    }
}

// Temchi lel event elli ba3dou; ken tousel lel ekher tarja3 lel awel.
function suivant() {
    position++;
    if (position >= vedettes.length) {
        position = 0;
    }
    afficherVedette();
}

// Tarja3 lel event elli 9ablou; ken enti fel awel temchi lel ekher.
function precedent() {
    position--;
    if (position < 0) {
        position = vedettes.length - 1;
    }
    afficherVedette();
}
