(function () {
    const galerieAccueil = document.getElementById("galerieAccueil");

    fetch(apiUrl + "picture")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error("Erreur " + response.status);
    })
    .then(photos => {
        if (photos.length === 0) {
            galerieAccueil.innerHTML = "<p>Aucune photo pour le moment.</p>";
            return;
        }
        galerieAccueil.innerHTML = photos.map(getPhoto).join("");
    })
    .catch(error => {
        console.error(error);
        galerieAccueil.innerHTML = "<p>Impossible de charger la galerie.</p>";
    });

    function getPhoto(photo) {
        const titre = sanitizeHtml(photo.title);
        const fichier = encodeURIComponent(photo.fileName);

        return `<div class="col">
            <div class="photo photo-galerie rounded" style="background-image: url(/images/${fichier}); background-size: cover; background-position: center;"></div>
            <p>${titre}</p>
        </div>`;
    }
})();