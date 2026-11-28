function agenda() {
    var mois = document.getElementById("month").value;
    var html = "";
    for (var i = 0; i < events.length; i++) {
        var e = events[i];
        if (mois == "" || e.startsAt.substring(0, 7) == mois) {
            html += "<article><h3>" + dateEvent(e) + " - " + e.title +
                "</h3><p>" + e.venue + "</p><p>" + e.programme + "</p></article>";
        }
    }
    if (html == "") {
        html = "<p>Aucun événement pour ce mois.</p>";
    }
    document.getElementById("agenda").innerHTML = html;
}

function contact() {
    if (sansEspaces(document.getElementById("contactName").value) == "" ||
        sansEspaces(document.getElementById("subject").value) == "" ||
        sansEspaces(document.getElementById("message").value) == "") {
        document.getElementById("contactStatus").textContent = "Remplissez tous les champs.";
        return;
    }
    // Le navigateur valide les champs required et email avant onsubmit.
    document.getElementById("contactStatus").textContent =
        "Formulaire validé pour la démonstration.";
}
