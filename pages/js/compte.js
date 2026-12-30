(function () {
    const formCompte = document.getElementById("formCompte");
    const inputPrenom = document.getElementById("PrenomInput");
    const inputNom = document.getElementById("NomInput");
    const inputEmail = document.getElementById("EmailInput");
    const selectNiveau = document.getElementById("NiveauSelect");
    const inputContreIndications = document.getElementById("ContreIndications");
    const messageCompte = document.getElementById("messageCompte");
    const btnSupprimer = document.getElementById("btnSupprimerCompte");

    formCompte.addEventListener("submit", enregistrer);
    btnSupprimer.addEventListener("click", supprimerCompte);

    getInfosUser().then(user => {
        if (!user) {
            afficherMessage("Impossible de charger vos informations.", "text-danger");
            return;
        }
        inputPrenom.value = user.firstName ?? "";
        inputNom.value = user.lastName ?? "";
        inputEmail.value = user.email ?? "";
        selectNiveau.value = user.level ?? "";
        inputContreIndications.value = user.contradictions ?? "";
    });

    function enregistrer(event) {
        event.preventDefault();

        fetch(apiUrl + "account/edit", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "X-AUTH-TOKEN": getToken()
            },
            body: JSON.stringify({
                firstName: inputPrenom.value,
                lastName: inputNom.value,
                email: inputEmail.value,
                level: selectNiveau.value,
                contradictions: inputContreIndications.value
            })
        })
        .then(response => {
            if (response.ok) {
                afficherMessage("Vos informations sont enregistrées.", "text-success");
            }
            else if (response.status === 409) {
                afficherMessage("Cette adresse e-mail est déjà utilisée.", "text-danger");
            }
            else {
                throw new Error("Erreur " + response.status);
            }
        })
        .catch(error => {
            console.error(error);
            afficherMessage("Impossible d'enregistrer vos informations.", "text-danger");
        });
    }

    function supprimerCompte() {
        if (!confirm("Voulez-vous vraiment supprimer votre compte ? Cette action est définitive.")) {
            return;
        }

        fetch(apiUrl + "account", {
            method: "DELETE",
            headers: { "X-AUTH-TOKEN": getToken() }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Erreur " + response.status);
            }
            signout();
        })
        .catch(error => {
            console.error(error);
            alert("Impossible de supprimer votre compte.");
        });
    }

    function afficherMessage(texte, couleur) {
        messageCompte.textContent = texte;
        messageCompte.className = "mt-3 mb-0 " + couleur;
    }
})();