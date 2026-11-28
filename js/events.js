// Hedhi liste mta3 les events lkol; les pages lkol ya5dhou menha ma3loumet.
// Kol event fih ra9m, esm, naw3, blassa, wa9t, 9addech blayes, prix w taswira.
// StartsAt w endsAt fihom wa9t mratteb b format ISO; featured y9oul ken el event yodhher fel accueil.
// Les prix bel millimes; programme w conditions fihom ma3loumet zeyda 3la l event.
var events = [
  {
    id: "01",
    title: "Rugby Beach",
    category: "Sport",
    city: "Sousse",
    venue: "Plage Boujaafar",
    startsAt: "2027-01-10T14:00:00+01:00",
    endsAt: "2027-01-10T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-1.jpg",
    imageAlt: "Rugby Beach",
    programme: "Date du visuel : 23 août 2026",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: true,
  },
  {
    id: "02",
    title: "Summer Bootcamp",
    category: "Formation",
    city: "Sousse",
    venue: "Campus École Polytechnique de Sousse",
    startsAt: "2027-01-15T14:00:00+01:00",
    endsAt: "2027-01-15T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-2.jpg",
    imageAlt: "Summer Bootcamp",
    programme: "Date du visuel : 28–30 août",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: true,
  },
  {
    id: "03",
    title: "Électromécanique connectée et véhicule intelligent",
    category: "Orientation",
    city: "Sousse",
    venue: "École Polytechnique de Sousse",
    startsAt: "2027-01-20T14:00:00+01:00",
    endsAt: "2027-01-20T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-3.jpg",
    imageAlt: "Électromécanique connectée et véhicule intelligent",
    programme: "Date du visuel : 28-29 decembre",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "04",
    title: "Code to Rise V3.0 — AI for Business",
    category: "Formation",
    city: "Sousse",
    venue: "École Polytechnique de Sousse",
    startsAt: "2027-01-25T14:00:00+01:00",
    endsAt: "2027-01-25T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-4.jpg",
    imageAlt: "Code to Rise V3.0 — AI for Business",
    programme: "Date du visuel : 4–5 septembre 2026",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: true,
  },
  {
    id: "05",
    title: "Code to Rise V3.1 — Laravel in Action",
    category: "Formation",
    city: "Sousse",
    venue: "École Polytechnique de Sousse",
    startsAt: "2027-01-30T14:00:00+01:00",
    endsAt: "2027-01-30T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-5.jpg",
    imageAlt: "Code to Rise V3.1 — Laravel in Action",
    programme: "Date du visuel : 7–9 septembre 2026",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "06",
    title: "Les Journées des Clubs",
    category: "Vie campus",
    city: "Sousse",
    venue: "Campus École Polytechnique de Sousse",
    startsAt: "2027-02-04T14:00:00+01:00",
    endsAt: "2027-02-04T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-6.jpg",
    imageAlt: "Les Journées des Clubs",
    programme: "Date du visuel : 30 septembre et 1–2 octobre",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: true,
  },
  {
    id: "07",
    title: "Rencontre AeroBot",
    category: "Vie campus",
    city: "Non précisée",
    venue: "Campus GFI",
    startsAt: "2027-02-09T14:00:00+01:00",
    endsAt: "2027-02-09T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-7.jpg",
    imageAlt: "Photo de groupe AeroBot sur un stand étudiant",
    programme: "Photo fournie : équipe AeroBot sur un stand étudiant.",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "08",
    title: "Les Gestes qui Sauvent — Octobre Rose",
    category: "Sensibilisation",
    city: "Sousse",
    venue: "Campus GFI",
    startsAt: "2027-02-14T14:00:00+01:00",
    endsAt: "2027-02-14T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-8.jpg",
    imageAlt: "Les Gestes qui Sauvent — Octobre Rose",
    programme: "Date du visuel : Jeudi 29 octobre . ",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "09",
    title: "Poly Food Day",
    category: "Vie campus",
    city: "Sousse",
    venue: "Campus GFI",
    startsAt: "2027-02-19T14:00:00+01:00",
    endsAt: "2027-02-19T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-9.jpg",
    imageAlt: "Poly Food Day",
    programme: "Date du visuel : 16 novembre ",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "10",
    title: "Learn Beyond Borders",
    category: "Mobilité",
    city: "Non précisée",
    venue: "Campus GFI",
    startsAt: "2027-02-24T14:00:00+01:00",
    endsAt: "2027-02-24T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-10.jpg",
    imageAlt: "Learn Beyond Borders",
    programme: "Date du visuel : 01/01/2027",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: false,
  },
  {
    id: "11",
    title: "De la Confiance Numérique à l’Entrepreneuriat",
    category: "Conférence",
    city: "Sousse",
    venue: "Campus GFI, Amphi A",
    startsAt: "2027-03-01T14:00:00+01:00",
    endsAt: "2027-03-01T17:00:00+01:00",
    capacity: 40,
    prices: {
      standard: 10000,
      premium: 15000,
    },
    image: "assets/images/event-11.jpg",
    imageAlt: "De la Confiance Numérique à l’Entrepreneuriat",
    programme: "Date du visuel : 19 novembre 2026 à 10h",
    conditions: "Réservation fictive uniquement. Tarifs et places simulés.",
    featured: true,
  },
];

// Tlawwej 3la event b ra9mou; ken ma fama ch, tarja3 null.
function trouverEvent(id) {
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == id) {
      return events[i];
    }
  }
  return null;
}

function prixTND(prix) {
  // Prix makhzoun bel millimes; na9smou 3la 1000 bech yodhher b TND.
  return prix / 1000 + " TND";
}

function dateEvent(event) {
  // Tarja3 ken nhar men date mratba kima ISO.
  return event.startsAt.substring(0, 10);
}

function futur(event) {
  // Tethabet ken el event mawjoud w wa9tou mazal ma fet.
  return event != null && new Date(event.startsAt) > new Date();
}

// Tna7i les espaces men louel w men lekher, ama tkhallehom ken fel west.
function sansEspaces(texte) {
  // Tna7i les espaces men louel w lekher; elli fel west ma tbaddelhomch.
  while (texte.charAt(0) == " ") {
    texte = texte.substring(1, texte.length);
  }
  while (texte.charAt(texte.length - 1) == " ") {
    texte = texte.substring(0, texte.length - 1);
  }
  return texte;
}
