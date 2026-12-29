const galerieImage = document.getElementById("allImages");

//Récupérer les informations des images
let titre = "La Salle Soleil";
let imgSource = "/images/salle-soleil.jpg";

let monImage = getImage(titre, imgSource);

galerieImage.innerHTML = monImage;

function getImage(titre, urlImage){
    titre = sanitizeHtml(titre);
    urlImage = sanitizeHtml(urlImage);
    return `<div class="col">
        <div class="photo-admin bg-white border rounded p-3 h-100">
            <img src="${urlImage}" class="rounded w-100 mb-3" alt=""/>
            <h2 class="h6">${titre}</h2>
            <button type="button" class="btn btn-outline-primary btn-sm">Modifier</button>
            <button type="button" class="btn btn-outline-danger btn-sm">Supprimer</button>
        </div>
    </div>`;
}