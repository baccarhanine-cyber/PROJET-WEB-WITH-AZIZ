# EventPass Studio

EventPass Studio est une application web de démonstration en français pour consulter des événements étudiants et simuler la réservation de billets. Le projet fonctionne entièrement dans le navigateur : il n’y a ni serveur applicatif, ni compte utilisateur, ni paiement en ligne. Les événements, tarifs, capacités et réservations sont des données de démonstration.

## Fonctionnalités

- **Accueil** : affiche un événement à la une avec navigation entre les événements mis en avant, le prochain événement et jusqu’à trois événements à venir, ainsi que des liens de catégories vers le catalogue.
- **Événements** : recherche par titre, filtres par catégorie, ville, date et prix maximum, tri par date ou prix, compteur de résultats et affichage des détails d’un événement. Un lien comportant `?category=...` peut préselectionner une catégorie.
- **Réservation** : choix d’un événement, d’un tarif Standard ou Premium et d’une quantité de 1 à 5 billets. Le code `EVENT10` applique une réduction de 10 %. Le formulaire affiche le calcul avant de confirmer une réservation fictive.
- **Mes billets** : recherche par référence, consultation des billets actifs, impression d’un billet et annulation d’une réservation future après confirmation par la saisie de `OUI`.
- **Programme et contact** : consultation de l’agenda complet ou filtré par mois, FAQ et formulaire de contact de démonstration. Le formulaire valide les champs et affiche un message, mais n’envoie pas de courriel.
- **Pied de page** : navigation vers les pages, lien de contact et liens vers les sites ou fiches des partenaires affichés. Leur présence est illustrative et ne confirme pas un partenariat commercial.

## Lancer le site

Aucune installation ni dépendance n’est nécessaire. Ouvrez `index.html` dans un navigateur. Pour une expérience plus fiable, servez le dossier avec un serveur local, par exemple depuis la racine du projet :

Puis ouvrez [http://localhost:8000](http://localhost:8000). Gardez le même navigateur et la même adresse pour retrouver les réservations : elles sont stockées dans le `localStorage` du navigateur pour cette origine.

## Organisation des fichiers

```text
index.html             Accueil
events.html            Catalogue et filtres
reservation.html       Formulaire de réservation
billets.html           Consultation, impression et annulation des billets
prog&cont.html         Programme, FAQ et contact
css/                   Une feuille de styles dédiée à chaque page
js/events.js           Données communes des événements et fonctions partagées
js/storage.js          Lecture, sauvegarde et calcul des places disponibles
js/home.js             Accueil et navigation des événements à la une
js/catalogue.js        Recherche, filtres et détails du catalogue
js/reservation.js      Calcul et enregistrement des réservations
js/tickets.js          Affichage, impression et annulation des billets
js/programme.js        Agenda et formulaire de contact
assets/images/         Logos et visuels locaux des événements
```

Les noms de feuilles de styles correspondants sont `accueil.css`, `events.css`, `reservation.css`, `billets.css` et `programme.css`. Le site est réalisé en HTML, CSS et JavaScript sans framework ni bibliothèque externe.

## Données et limites de la démonstration

Les événements sont définis dans `js/events.js` : onze événements sont actuellement enregistrés, avec des dates prévues entre janvier et mars 2027, une capacité initiale de 40 places chacun et des tarifs exprimés en millimes tunisiens (TND). Les cartes présentent le prix Standard ; le prix Premium est proposé dans le formulaire et les détails.

Les réservations actives diminuent les places disponibles. L’annulation les libère à nouveau. Les données se trouvent dans le stockage local du navigateur sous la clé `eventpass.reservations.v3` : elles ne sont ni envoyées à un serveur ni partagées entre navigateurs ou appareils. Effacer les données du site dans le navigateur supprime également les réservations de démonstration.

Le formulaire de contact ne transmet pas les messages. Les billets et confirmations ne constituent pas des titres d’accès réels. Le bouton Imprimer mon billet ouvre la boîte de dialogue du navigateur. Aucune mise en page spéciale pour imprimer : le navigateur imprime la page entière.
