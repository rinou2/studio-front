(function () {
    const listeDisciplines = document.getElementById("listeDisciplines");

    fetch(apiUrl + "discipline")
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error("Erreur " + response.status);
    })
    .then(disciplines => {
        afficherDisciplines(disciplines);
    })
    .catch(error => {
        console.error(error);
        listeDisciplines.innerHTML = "<p>Impossible de charger les disciplines.</p>";
    });

    function afficherDisciplines(disciplines) {
        if (disciplines.length === 0) {
            listeDisciplines.innerHTML = "<p>Aucune discipline pour le moment.</p>";
            return;
        }

        const categories = new Map();
        for (const discipline of disciplines) {
            const nom = discipline.category?.title ?? "Autres";
            if (!categories.has(nom)) {
                categories.set(nom, []);
            }
            categories.get(nom).push(discipline);
        }

        let html = "";
        for (const [nom, liste] of categories) {
            html += `<div class="col">
                <h3 class="text-primary">${sanitizeHtml(nom)}</h3>
                ${liste.map(getDiscipline).join("")}
            </div>`;
        }
        listeDisciplines.innerHTML = html;
    }

    function getDiscipline(discipline) {
        const titre = sanitizeHtml(discipline.title);
        const description = sanitizeHtml(discipline.description);
        const niveau = sanitizeHtml(discipline.level);

        return `<div class="discipline">
            <div class="discipline-titre"><span>${titre}</span><span class="duree">${Number(discipline.duration)} min</span></div>
            <p>${description}</p>
            <span class="niveau rounded">${niveau}</span>
        </div>`;
    }
})();