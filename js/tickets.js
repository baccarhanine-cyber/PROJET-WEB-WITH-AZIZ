// Tjib les reservations w twarri les billets elli mazelt active w ttab9ou m3a recherche.
function afficherBillets() {
    var liste = lireReservations();
    var zone = document.getElementById("tickets");
    zone.innerHTML = "";
    if (liste == null) {
        zone.textContent = "Erreur de stockage.";
        return;
    }
    var recherche = document.getElementById("referenceSearch").value.toUpperCase();
    var nombre = 0;
    for (var i = 0; i < liste.length; i++) {
        var b = liste[i];
        if (b.status == "active" && b.reference.toUpperCase().indexOf(recherche) != -1) {
            var e = trouverEvent(b.eventId);
            if (e != null) {
                zone.appendChild(creerBillet(b, e, i));
                nombre++;
            }
        }
    }
    if (nombre == 0) {
        zone.textContent = "Aucun billet trouvé";
    }
}

// T7adher carte billet wa7da: chnowa el event, chkoun 3mel réservation, el prix w les boutons.
function creerBillet(billet, evenement, index) {
    var carte = document.createElement("article");
    carte.className = "ticket-card";
    carte.id = "ticket-" + index;

    var entete = document.createElement("div");
    entete.className = "ticket-heading";
    entete.appendChild(creerElement("span", "ticket-kicker", "EVENTPASS / BILLET NUMÉRIQUE"));
    entete.appendChild(creerElement("span", "ticket-status", "RÉSERVATION SIMULÉE"));
    carte.appendChild(entete);

    var presentation = document.createElement("div");
    presentation.className = "ticket-presentation";
    var image = document.createElement("img");
    image.className = "ticket-image";
    image.src = evenement.image;
    image.alt = evenement.imageAlt;
    presentation.appendChild(image);

    var resume = document.createElement("div");
    resume.className = "ticket-summary";
    resume.appendChild(creerElement("p", "ticket-category", evenement.category));
    resume.appendChild(creerElement("h3", "ticket-title", evenement.title));
    resume.appendChild(creerElement("p", "ticket-venue", evenement.venue + " · " + evenement.city));
    presentation.appendChild(resume);
    carte.appendChild(presentation);

    var details = document.createElement("div");
    details.className = "ticket-details";
    ajouterChamp(details, "Participant", billet.firstName + " " + billet.lastName);
    ajouterChamp(details, "Date", new Date(evenement.startsAt).toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }));
    ajouterChamp(details, "Heure", new Date(evenement.startsAt).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit"
    }));
    ajouterChamp(details, "Type de billet", billet.tier == "premium" ? "Premium" : "Standard");
    ajouterChamp(details, "Quantité", billet.quantity);
    ajouterChamp(details, "Total", prixTND(billet.total));
    carte.appendChild(details);

    var pied = document.createElement("div");
    pied.className = "ticket-footer";
    var reference = document.createElement("div");
    reference.className = "ticket-reference";
    reference.appendChild(creerElement("span", "", "Référence de réservation"));
    reference.appendChild(creerElement("strong", "", billet.reference));
    pied.appendChild(reference);
    pied.appendChild(creerElement("p", "ticket-note", "Billet de démonstration — réservation fictive."));

    var actions = document.createElement("div");
    actions.className = "ticket-actions";
    var boutonImprimer = document.createElement("button");
    boutonImprimer.type = "button";
    boutonImprimer.className = "ticket-print";
    boutonImprimer.textContent = "Imprimer mon billet";
    boutonImprimer.setAttribute("aria-label", "Imprimer le billet " + billet.reference);
    boutonImprimer.onclick = function () {
        imprimerBillet(index);
    };
    actions.appendChild(boutonImprimer);
    if (futur(evenement)) {
        var boutonAnnuler = document.createElement("button");
        boutonAnnuler.type = "button";
        boutonAnnuler.className = "ticket-cancel";
        boutonAnnuler.textContent = "Annuler";
        boutonAnnuler.onclick = function () {
            demanderAnnulation(index);
        };
        actions.appendChild(boutonAnnuler);
    }
    pied.appendChild(actions);
    carte.appendChild(pied);
    return carte;
}

// Fonction sghira t3awen tebni element DOM b tari9a wa7da kol marra.
function creerElement(balise, classe, texte) {
    var element = document.createElement(balise);
    element.className = classe;
    element.textContent = texte;
    return element;
}

// Tzid ma3louma jdida fi carte el billet: esmha w 9imetha.
function ajouterChamp(conteneur, libelle, valeur) {
    var champ = document.createElement("div");
    champ.className = "ticket-field";
    champ.appendChild(creerElement("span", "", libelle));
    champ.appendChild(creerElement("strong", "", valeur));
    conteneur.appendChild(champ);
}

// T7ell impression fel navigateur; bla CSS mta3 impression, el page lkol tetba3.
function imprimerBillet(index) {
    var billet = document.getElementById("ticket-" + index);
    if (billet == null) {
        document.getElementById("ticketMessage").textContent = "Billet introuvable.";
        return;
    }
    var ancienneCible = document.querySelector(".ticket-card.print-target");
    if (ancienneCible != null) {
        ancienneCible.classList.remove("print-target");
    }
    billet.classList.add("print-target");
    document.body.classList.add("printing-ticket");
    window.onafterprint = function () {
        document.body.classList.remove("printing-ticket");
        billet.classList.remove("print-target");
    };
    window.print();
}

// Tes2el el user y2akked; ba3d telghi el billet ken mazal actif w l event mazel jey.
function demanderAnnulation(i) {
    var liste = lireReservations();
    if (liste == null || liste[i] == null) {
        return;
    }
    // Prompt ywarri sou2el lel user w yakhou el ijeba mte3ou.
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
