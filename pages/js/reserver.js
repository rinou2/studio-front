(function () {
    const seanceChoisie = document.getElementById("seanceChoisie");
    const formReserver = document.getElementById("formReserver");
    const inputContreIndications = document.getElementById("ContreIndicationsInput");
    const btnReserver = document.getElementById("btnReserver");
    const messageReserver = document.getElementById("messageReserver");
    const seanceId = Number(new URLSearchParams(window.location.search).get("id"));

    if (!seanceId) {
        seanceChoisie.innerHTML = `<h2>Aucune séance choisie</h2>
            <p>Choisissez d'abord une séance dans le planning.</p>
            <a href="/planning" class="btn btn-primary">Voir le planning</a>`;
        return;
    }

    formReserver.addEventListener("submit", reserver);

    fetch(apiUrl + "seance/" + seanceId, {
        method: "GET",
        headers: { "X-AUTH-TOKEN": getToken() }
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error("Erreur " + response.status);
    })
    .then(seance => {
        afficherSeance(seance);
    })
    .catch(error => {
        console.error(error);
        seanceChoisie.innerHTML = "<p>Impossible de charger cette séance.</p>";
    });

    getInfosUser().then(user => {
        if (user && user.contradictions) {
            inputContreIndications.value = user.contradictions;
        }
    });

    function afficherSeance(seance) {
        const debut = lireDate(seance.startAt);
        const duree = Number(seance.discipline.duration);
        const fin = new Date(debut.getTime() + duree * 60000);
        const jour = debut.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

        seanceChoisie.innerHTML = `<p class="petit-titre">SÉANCE CHOISIE</p>
            <h2>${sanitizeHtml(seance.discipline.title)}</h2>
            <p>${jour} · ${heure(debut)} – ${heure(fin)}<br>
               ${sanitizeHtml(seance.room.name)} · avec ${sanitizeHtml(seance.teacher)}<br>
               Niveau conseillé : ${sanitizeHtml(seance.discipline.level)}</p>
            <p class="info mb-0">${Number(seance.room.capacity)} personnes maximum</p>`;

        if (debut < new Date()) {
            afficherMessage("Cette séance est déjà passée.", "text-danger");
            return;
        }
        formReserver.classList.remove("d-none");
    }

    function reserver(event) {
        event.preventDefault();
        btnReserver.disabled = true;

        const places = Number(document.querySelector('input[name="places"]:checked').value);

        fetch(apiUrl + "booking", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-AUTH-TOKEN": getToken()
            },
            body: JSON.stringify({
                seanceId: seanceId,
                places: places,
                contraindications: inputContreIndications.value
            })
        })
        .then(response => {
            if (response.ok) {
                window.location.href = "/mes-reservations";
                return;
            }
            btnReserver.disabled = false;
            if (response.status === 400) {
                afficherMessage("Il n'y a pas assez de places pour cette séance.", "text-danger");
                return;
            }
            throw new Error("Erreur " + response.status);
        })
        .catch(error => {
            console.error(error);
            btnReserver.disabled = false;
            afficherMessage("Impossible de réserver cette séance.", "text-danger");
        });
    }

    function heure(date) {
        return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
    }

    function lireDate(texte) {
        return new Date(texte.replace(" ", "T"));
    }

    function afficherMessage(texte, couleur) {
        messageReserver.textContent = texte;
        messageReserver.className = "mt-3 mb-0 " + couleur;
    }
})();