import Route from "./Route.js";

//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/pages/accueil.html",[],"/pages/js/accueil.js"),
    new Route("/disciplines", "Disciplines et tarifs", "/pages/disciplines.html",[],"/pages/js/disciplines.js"),
    new Route("/planning", "Planning", "/pages/planning.html",[], "/pages/js/planning.js"),
    new Route("/connexion", "Connexion", "/pages/connexion.html",["disconnected"],"/pages/js/connexion.js"),
    new Route("/inscription", "Inscription", "/pages/inscription.html",["disconnected"],"/pages/js/inscription.js"),
    new Route("/compte", "Mon compte", "/pages/compte.html",["client"],"/pages/js/compte.js"),
    new Route("/mes-reservations", "Mes réservations", "/pages/mes-reservations.html",["client"],"/pages/js/mes-reservations.js"),
    new Route("/reserver", "Réserver", "/pages/reserver.html",["client"],"/pages/js/reserver.js"),
    new Route("/admin/reservations", "Admin réservations", "/pages/admin/admin-reservations.html",["admin"]),
    new Route("/admin/disciplines", "Admin disciplines", "/pages/admin/admin-disciplines.html",["admin"], "/pages/js/admin-disciplines.js"),
    new Route("/admin/seances", "Admin séances", "/pages/admin/admin-seances.html",["admin"]),
    new Route("/admin/formules", "Admin formules", "/pages/admin/admin-formules.html",["admin"]),
    new Route("/admin", "Tableau de bord", "/pages/admin/admin-dashboard.html",["admin"]),
    new Route("/admin/studio", "Admin studio", "/pages/admin/admin-studio.html",["admin"]),
    new Route("/admin/galerie", "Admin galerie", "/pages/admin/admin-galerie.html",["admin"], "/pages/js/galerie.js"),
];

//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "Mon site web";