// Twarri programme lkol, wala ken les events mta3 chhar elli e5tarou el user.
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

// Formulaire tajribi: yethabet elli les cases ma3mrin w ywarri message, ama ma yab3ath chay.
function contact() {
    if (sansEspaces(document.getElementById("contactName").value) == "" ||
        sansEspaces(document.getElementById("subject").value) == "" ||
        sansEspaces(document.getElementById("message").value) == "") {
        document.getElementById("contactStatus").textContent = "Remplissez tous les champs.";
        return;
    }
    // El navigateur yethabet mel champs elli lezem yet3ammrou w mel email 9bal ma ykammel.
    document.getElementById("contactStatus").textContent =
        "Formulaire validé pour la démonstration.";
}
