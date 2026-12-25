import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/pages/accueil.html"),
    new Route("/disciplines", "Disciplines et tarifs", "/pages/disciplines.html"),
    new Route("/planning", "Planning", "/pages/planning.html"),
    new Route("/connexion", "Connexion", "/pages/connexion.html"),
    new Route("/inscription", "Inscription", "/pages/inscription.html"),
    new Route("/compte", "Mon compte", "/pages/compte.html"),
    new Route("/mes-reservations", "Mes réservations", "/pages/mes-reservations.html"),
    new Route("/reserver", "Réserver", "/pages/reserver.html"),
];

//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "Mon site web";