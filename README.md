# PROJET-WEB-WITH-AZIZ
# EventPass Studio — édition présentation

Design original : bleu nuit, vert citron, affiches locales, cartes et formulaires. CSS séparés, sans règles @. Les propriétés display:inline-block, vertical-align, max-width et min-height sont des exceptions de présentation non vérifiées dans le cours CSS; elles permettent aux cartes de revenir à la ligne sans media queries. I couldn’t verify this in the course files. Aucun framework. Les limitations fonctionnelles de l’édition débutant restent applicables.

# EventPass — Beginner edition

Fictional student events. No payment, backend, external library or API.
Five pages, five independent CSS files. No CSS at-rules. All images are original local PNG illustrations.
The file names and IDs 01–12 follow your uploaded version, not the suggested names in the specification.

## Start
1. Extract the ZIP, open EventPass_Beginner in VS Code.
2. Open index.html with Live Server, or run `python -m http.server 8000` in the folder and open http://localhost:8000/index.html.
3. Keep the same URL, port and browser profile for all five pages.
4. Open events.html, search Web, choose Sousse, click Rechercher. Open Détails.
5. Go to Réservation and select Web Design Lab manually. Choose Standard, quantity 2, Demo Student, demo@example.com, EVENT10. Total 45 TND.
6. Confirm, open Mes billets, refresh, search the reference, then cancel by typing OUI. Catalogue should show 12 seats again.
7. Test January and March 2027 in Programme. Try an invalid email and then a valid contact form.
8. To print, use the browser's Print command (Ctrl+P); this prints the page, not an isolated ticket.

## Files
- index.html / css/accueil.css / js/home.js
- events.html / css/events.css / js/catalogue.js
- reservation.html / css/reservation.css / js/reservation.js
- billets.html / css/billets.css / js/tickets.js
- prog&cont.html / css/programme.css / js/programme.js
- js/events.js: 12 event objects and small shared functions.
- js/storage.js: read, save, available seats and card HTML.
- assets/images: four local category illustrations.

## Rebuild in six small stages
1. HTML and CSS: link each page to its own stylesheet. Try changing `header { background-color: #17394d; }` in accueil.css. Only the home page changes. CSS atelier pp. 2–8; HTML atelier pp. 4–8.
2. Data: in events.js, read `events[0].title`. Try `events[1].title`; expected Student Cyber Quiz. JS slides 12–14.
3. DOM and loop: in catalogue.js, study `for (var i = 0; i < events.length; i++)`. Try building `html += "<p>" + events[i].title + "</p>";` then assigning it to results.innerHTML. Expected 12 titles. JS slides 10, 17–18, 33–36 (DOM concept).
4. Filters and home: study `if (ville == "" || e.city == ville)`. Try Sousse: six events. Then read suivant() and precedent(): three featured events cycle. JS slides 16–18, 22, 25, 28–30.
5. Reservation and storage: study `subtotal = unite * q;` then `discount = Math.round(subtotal * 0.10);`. Try two Standard tickets for Web Design Lab: 50000 millimes, discount 5000, total 45000. JS slides 21, 25–26; HTML atelier pp. 10–16; storage exception below.
6. Tickets and programme: study `liste[i].status = "cancelled";` and save the list again. Expected two seats restored. Try month 2027-03: two events. JS slides 16–19, 22, 25–29; specification pp. 2–4.

## localStorage practice (specification p. 4; previously authorized)
A variable disappears on reload. localStorage keeps text in the same browser and origin. JSON converts the array to text and back.
Open the browser console on the local site and type:
```js
var example = [{ reference: "EP-DEMO", eventId: "01", quantity: 2 }];
localStorage.setItem("eventpass.practice", JSON.stringify(example));
var restored = JSON.parse(localStorage.getItem("eventpass.practice"));
console.log(restored[0].quantity);
```
Expected 2. Refresh and type:
```js
JSON.parse(localStorage.getItem("eventpass.practice"))
```
Expected the same booking. Chrome/Edge DevTools > Application > Local Storage shows the key.
Remove only the practice record:
```js
localStorage.removeItem("eventpass.practice");
```
The real app uses eventpass.reservations.v1. lireReservations reads and parses; sauverReservations converts and saves; places subtracts active quantities. To reset the real demo (deletes all demo tickets):
```js
localStorage.removeItem("eventpass.reservations.v1");
```

## Course boundaries and differences from the full specification
Course references: Atelier_Structure_CSS_V2.pdf pp. 2–8; Atelier_HTML5_Formulaires.pdf pp. 4–16; cours_JAVASCRIPT.pptx slides 8, 10–26, 28–36; EventPass_Specifications(1).pdf pp. 1–6.
I couldn’t verify this in the course files: exact getElementById, innerHTML, textContent, object literal syntax, external script src, return false event cancellation, Date comparison with ISO strings, disabled property, try/catch, Array.isArray, JSON and localStorage. These are retained as existing project fundamentals or storage error-handling necessities; DOM concepts are covered but not these exact APIs. textContent is explicitly required by the specification. No new advanced UI APIs were added.
I couldn’t verify this in the course files: oninput, setInterval, native dialog and focus restoration, URLSearchParams, details/summary, print APIs and CSS media queries. These are intentionally omitted. Search updates on change or button, details are inline below the list, next event is a date not a live countdown, reservation selection is manual, FAQ is expanded, printing is browser-wide, and layout is a single fluid column rather than a 1/2/3-column responsive grid. Native HTML validation and one JS error message replace individual field messages. No accessible live status implementation. Names and promo trim ordinary spaces only. Event dates are Jan–Mar 2027; update them for a later demonstration. Storage is local, not synchronized across tabs or devices.
This is a learning edition, not a fully compliant final submission. Ask the professor before adding the missing features.

## Verification
All seven JS files passed Node syntax checks. HTML script, stylesheet and navigation paths and static DOM IDs were checked. A Node test with mock DOM/storage passed combined filters, promo calculation, booking, duplicate prevention, stock, cancellation, carousel and month filtering. These are not browser tests; manually test HTML validation, visual layout and persistence in Live Server. No Git operations were performed.


## Footer sponsors (demo)
Both sponsor logos appear only in the footer on all five pages. Sponsorship is simulated and no partnership has been confirmed.
- Polytechnique Sousse: user-provided images(1).png, included locally as assets/images/polytechnique-sousse.png.
- Étoile Sportive du Sahel: crest downloaded from the official club website, https://www.etoile-du-sahel.com/icon.png (source page: https://www.etoile-du-sahel.com/fr/index.php), retrieved 28 November 2026; included locally as assets/images/etoile-sportive-du-sahel.png. Logo identity was verified against the official site; this does not verify sponsorship.
The existing JavaScript and the content outside the footer are unchanged. No dependency or external request is needed to display the logos.


## Mise à jour AS Gabès et événement 07
AS Gabès ajouté dans le footer des cinq pages avec le logo fourni. Les trois partenariats restent présentés comme du sponsoring de démonstration.
Événement 07 : ancienne visite remplacée par la photo AeroBot fournie et l’intitulé de démonstration « Rencontre AeroBot », catégorie Vie campus. Date réelle et lieu non confirmés ; date, tarifs et capacité de démonstration conservés. L’identifiant 07 est conservé pour les réservations.


## Mise à jour AS Gabès et événement 07
AS Gabès ajouté dans le footer des cinq pages avec le logo fourni. Les trois partenariats restent présentés comme du sponsoring de démonstration.
Événement 07 : ancienne visite remplacée par la photo AeroBot fournie et l’intitulé de démonstration « Rencontre AeroBot », catégorie Vie campus. Date réelle et lieu non confirmés ; date, tarifs et capacité de démonstration conservés. L’identifiant 07 est conservé pour les réservations.


## Mise à jour AS Gabès et événement 07
AS Gabès ajouté dans le footer des cinq pages avec le logo fourni. Les trois partenariats restent présentés comme du sponsoring de démonstration.
Événement 07 : ancienne visite remplacée par la photo AeroBot fournie et l’intitulé de démonstration « Rencontre AeroBot », catégorie Vie campus. Date réelle et lieu non confirmés ; date, tarifs et capacité de démonstration conservés. L’identifiant 07 est conservé pour les réservations.
