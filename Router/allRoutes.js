import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/pages/accueil.html"),
    new Route("/disciplines", "Disciplines et tarifs", "/pages/disciplines.html"),
    new Route("/planning", "Planning", "/pages/planning.html"),
    new Route("/connexion", "Connexion", "/pages/connexion.html"),
    new Route("/inscription", "Inscription", "/pages/inscription.html","/pages/js/inscription.js"),
    new Route("/compte", "Mon compte", "/pages/compte.html"),
    new Route("/mes-reservations", "Mes réservations", "/pages/mes-reservations.html"),
    new Route("/reserver", "Réserver", "/pages/reserver.html"),
    new Route("/admin/reservations", "Admin réservations", "/pages/admin/admin-reservations.html"),
    new Route("/admin/disciplines", "Admin disciplines", "/pages/admin/admin-disciplines.html"),
    new Route("/admin/seances", "Admin séances", "/pages/admin/admin-seances.html"),
    new Route("/admin/formules", "Admin formules", "/pages/admin/admin-formules.html"),
    new Route("/admin", "Tableau de bord", "/pages/admin/admin-dashboard.html"),
    new Route("/admin/studio", "Admin studio", "/pages/admin/admin-studio.html"),
    new Route("/admin/galerie", "Admin galerie", "/pages/admin/admin-galerie.html"),
];

//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "Mon site web";