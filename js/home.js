var vedettes = [];
var position = 0;

function accueil() {
    vedettes = [];
    position = 0;
    var html = "";
    var prochain = null;
    var nombre = 0;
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
    document.getElementById("upcoming").innerHTML = html;
    if (prochain != null) {
        document.getElementById("next").textContent = prochain.title + " - " + dateEvent(prochain);
    } else {
        document.getElementById("next").textContent = "Aucun événement à venir.";
    }
    afficherVedette();
}

function afficherVedette() {
    if (vedettes.length > 0) {
        document.getElementById("featured").innerHTML =
            carte(vedettes[position]) + "<p>" + (position + 1) + " / " + vedettes.length + "</p>";
    }
}

function suivant() {
    position++;
    if (position >= vedettes.length) {
        position = 0;
    }
    afficherVedette();
}

function precedent() {
    position--;
    if (position < 0) {
        position = vedettes.length - 1;
    }
    afficherVedette();
}
