(function () {
    const planning = document.getElementById("planning");
    const titreSemaine = document.getElementById("titreSemaine");
    const btnAvant = document.getElementById("semaineAvant");
    const btnApres = document.getElementById("semaineApres");
    const nomsJours = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."];
 
    let seances = [];
    let lundi = trouverLundi(new Date());
 
    btnAvant.addEventListener("click", () => changerSemaine(-7));
    btnApres.addEventListener("click", () => changerSemaine(7));
 
    chargerSeances();
 
    function chargerSeances() {
        fetch(apiUrl + "seance")
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error("Erreur " + response.status);
        })
        .then(result => {
            seances = result;
            afficherSemaine();
        })
        .catch(error => {
            console.error(error);
            planning.innerHTML = "<p>Impossible de charger le planning.</p>";
        });
    }
 
    function afficherSemaine() {
        const samedi = ajouterJours(lundi, 5);
        titreSemaine.textContent = "Du " + dateEnTexte(lundi) + " au " + dateEnTexte(samedi);
 
        let html = "";
        for (let i = 0; i < 6; i++) {
            const jour = ajouterJours(lundi, i);
            const seancesDuJour = seances.filter(s => lireDate(s.startAt).toDateString() === jour.toDateString());
 
            html += `<div class="col">
                <h3 class="jour">${nomsJours[i]} ${jour.getDate()}</h3>
                ${seancesDuJour.map(getSeance).join("")}
            </div>`;
        }
        planning.innerHTML = html;
    }
 
    function getSeance(seance) {
        const date = lireDate(seance.startAt);
        const heure = seance.startAt.substring(11, 16).replace(":", "h");
        const cours = sanitizeHtml(seance.discipline.title);
        const salle = sanitizeHtml(seance.room.name);
        const prof = sanitizeHtml(seance.teacher);
        const niveau = sanitizeHtml(seance.discipline.level);
 
        if (date < new Date()) {
            return `<div class="seance seance-complet border rounded">
                <span class="heure">${heure}</span>
                <span class="cours">${cours}</span>
                <span class="salle">${salle} · ${prof}</span>
                <span class="complet rounded">Terminée</span>
            </div>`;
        }
 
        return `<a href="/reserver?id=${Number(seance.id)}" class="seance bg-white border rounded">
            <span class="heure text-primary">${heure}</span>
            <span class="cours">${cours}</span>
            <span class="salle">${salle} · ${prof}</span>
            <span class="niveau rounded">${niveau}</span>
        </a>`;
    }
 

    function changerSemaine(nombreJours) {
        lundi = ajouterJours(lundi, nombreJours);
        afficherSemaine();
    }
 
    function lireDate(texte) {
        return new Date(texte.replace(" ", "T"));
    }
 
    function ajouterJours(date, nombre) {
        const copie = new Date(date);
        copie.setDate(copie.getDate() + nombre);
        return copie;
    }
 
    function trouverLundi(date) {
        const numeroJour = (date.getDay() + 6) % 7;
        return ajouterJours(date, -numeroJour);
    }
 
    function dateEnTexte(date) {
        return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    }
})();
 