(function () {
    const listeAVenir = document.getElementById("aVenir");
    const listePassees = document.getElementById("passees");
    const ongletAVenir = document.getElementById("ongletAVenir");
    const ongletPassees = document.getElementById("ongletPassees");

    listeAVenir.addEventListener("click", clicAnnuler);

    chargerReservations();

    function chargerReservations() {
        fetch(apiUrl + "booking", {
            method: "GET",
            headers: { "X-AUTH-TOKEN": getToken() }
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error("Erreur " + response.status);
        })
        .then(reservations => {
            afficherReservations(reservations);
        })
        .catch(error => {
            console.error(error);
            listeAVenir.innerHTML = "<p>Impossible de charger vos réservations.</p>";
        });
    }

    function afficherReservations(reservations) {
        const maintenant = new Date();
        reservations.sort((a, b) => lireDate(a.seance.startAt) - lireDate(b.seance.startAt));

        const aVenir = reservations.filter(r => lireDate(r.seance.startAt) >= maintenant);
        const passees = reservations.filter(r => lireDate(r.seance.startAt) < maintenant);

        ongletAVenir.textContent = `À venir (${aVenir.length})`;
        ongletPassees.textContent = `Passées (${passees.length})`;

        listeAVenir.innerHTML = aVenir.map(r => getReservation(r, true)).join("") || "<p>Aucune réservation à venir.</p>";
        listePassees.innerHTML = passees.map(r => getReservation(r, false)).join("") || "<p>Aucune réservation passée.</p>";
    }

    function getReservation(reservation, peutAnnuler) {
        const seance = reservation.seance;
        const date = lireDate(seance.startAt);
        const jour = date.getDate();
        const mois = date.toLocaleDateString("fr-FR", { month: "short" });
        const dateComplete = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
        const heure = date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
        const cours = sanitizeHtml(seance.discipline.title);
        const salle = sanitizeHtml(seance.room.name);
        const prof = sanitizeHtml(seance.teacher);
        const places = Number(reservation.places);

        let bouton = "";
        if (peutAnnuler) {
            bouton = `<button type="button" class="btn btn-outline-danger" data-id="${Number(reservation.id)}">Annuler</button>`;
        }

        return `<div class="reservation bg-white border rounded">
            <div class="date-seance rounded">${jour}<br>${mois}</div>
            <div class="flex-grow-1">
                <h2 class="h5 mb-1">${cours}</h2>
                <p class="info mb-0">${dateComplete} · ${heure} · ${salle} · ${prof} · ${places} place${places > 1 ? "s" : ""}</p>
            </div>
            ${bouton}
        </div>`;
    }

    function clicAnnuler(event) {
        const id = event.target.dataset.id;
        if (!id || !confirm("Voulez-vous vraiment annuler cette réservation ?")) {
            return;
        }

        fetch(apiUrl + "booking/" + id, {
            method: "DELETE",
            headers: { "X-AUTH-TOKEN": getToken() }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Erreur " + response.status);
            }
            chargerReservations();
        })
        .catch(error => {
            console.error(error);
            alert("Impossible d'annuler cette réservation.");
        });
    }

    function lireDate(texte) {
        return new Date(texte.replace(" ", "T"));
    }
})();


