(function () {
    const listeAdmin = document.getElementById("listeAdminDisciplines");
    const btnAjouter = document.getElementById("btnAjouterDiscipline");
    const btnFermer = document.getElementById("btnFermerDiscipline");
    const formDiscipline = document.getElementById("formDiscipline");
    const titreForm = document.getElementById("titreFormDiscipline");
    const inputTitre = document.getElementById("TitreInput");
    const inputDescription = document.getElementById("DescriptionInput");
    const selectNiveau = document.getElementById("NiveauDiscipline");
    const inputDuree = document.getElementById("DureeInput");
    const selectCategorie = document.getElementById("CategorieSelect");
    const messageAdmin = document.getElementById("messageAdmin");

    let disciplines = [];
    let idModifie = null;

    btnAjouter.addEventListener("click", () => ouvrirFormulaire(null));
    btnFermer.addEventListener("click", fermerFormulaire);
    formDiscipline.addEventListener("submit", enregistrer);
    listeAdmin.addEventListener("click", clicTableau);

    chargerCategories();
    chargerDisciplines();

    function chargerCategories() {
        appelerApi("category", "GET")
        .then(categories => {
            selectCategorie.innerHTML = categories.map(c => `<option value="${Number(c.id)}">${sanitizeHtml(c.title)}</option>`).join("");
        })
        .catch(error => {
            console.error(error);
            afficherMessage("Impossible de charger les catégories.", "text-danger");
        });
    }

    function chargerDisciplines() {
        appelerApi("discipline", "GET")
        .then(result => {
            disciplines = result;
            listeAdmin.innerHTML = disciplines.map(getLigne).join("") || `<tr><td colspan="5">Aucune discipline.</td></tr>`;
        })
        .catch(error => {
            console.error(error);
            afficherMessage("Impossible de charger les disciplines.", "text-danger");
        });
    }

    function getLigne(discipline) {
        const id = Number(discipline.id);
        return `<tr>
            <td class="fw-bold">${sanitizeHtml(discipline.title)}</td>
            <td>${sanitizeHtml(discipline.category?.title ?? "")}</td>
            <td>${sanitizeHtml(discipline.level)}</td>
            <td>${Number(discipline.duration)} min</td>
            <td>
                <button type="button" class="btn btn-outline-primary btn-sm" data-action="modifier" data-id="${id}">Modifier</button>
                <button type="button" class="btn btn-outline-danger btn-sm" data-action="supprimer" data-id="${id}">Supprimer</button>
            </td>
        </tr>`;
    }

    function clicTableau(event) {
        const action = event.target.dataset.action;
        const discipline = disciplines.find(d => d.id === Number(event.target.dataset.id));
        if (!discipline) {
            return;
        }
        if (action === "modifier") {
            ouvrirFormulaire(discipline);
        }
        if (action === "supprimer") {
            supprimer(discipline);
        }
    }

    function ouvrirFormulaire(discipline) {
        formDiscipline.reset();
        afficherMessage("", "");
        idModifie = discipline ? discipline.id : null;
        titreForm.textContent = discipline ? "Modifier la discipline" : "Ajouter une discipline";

        if (discipline) {
            inputTitre.value = discipline.title;
            inputDescription.value = discipline.description;
            selectNiveau.value = discipline.level;
            inputDuree.value = discipline.duration;
            selectCategorie.value = discipline.category?.id ?? "";
        }
        formDiscipline.classList.remove("d-none");
    }

    function fermerFormulaire() {
        formDiscipline.classList.add("d-none");
    }

    function enregistrer(event) {
        event.preventDefault();

        const donnees = {
            title: inputTitre.value,
            description: inputDescription.value,
            level: selectNiveau.value,
            duration: Number(inputDuree.value),
            categoryId: Number(selectCategorie.value)
        };
        const adresse = idModifie ? "discipline/" + idModifie : "discipline";
        const methode = idModifie ? "PUT" : "POST";

        appelerApi(adresse, methode, donnees)
        .then(() => {
            fermerFormulaire();
            afficherMessage("La discipline est enregistrée.", "text-success");
            chargerDisciplines();
        })
        .catch(error => {
            console.error(error);
            afficherMessage("Impossible d'enregistrer la discipline.", "text-danger");
        });
    }

    function supprimer(discipline) {
        if (!confirm(`Voulez-vous vraiment supprimer « ${discipline.title} » ?`)) {
            return;
        }

        appelerApi("discipline/" + discipline.id, "DELETE")
        .then(() => {
            afficherMessage("La discipline est supprimée.", "text-success");
            chargerDisciplines();
        })
        .catch(error => {
            console.error(error);
            afficherMessage("Impossible de supprimer cette discipline. Elle est peut-être utilisée par une séance.", "text-danger");
        });
    }

    function appelerApi(adresse, methode, donnees) {
        const options = {
            method: methode,
            headers: { "X-AUTH-TOKEN": getToken() }
        };
        if (donnees) {
            options.headers["Content-Type"] = "application/json";
            options.body = JSON.stringify(donnees);
        }

        return fetch(apiUrl + adresse, options).then(response => {
            if (!response.ok) {
                throw new Error("Erreur " + response.status);
            }
            return response.status === 204 ? null : response.json();
        });
    }

    function afficherMessage(texte, couleur) {
        messageAdmin.textContent = texte;
        messageAdmin.className = couleur;
    }
})();