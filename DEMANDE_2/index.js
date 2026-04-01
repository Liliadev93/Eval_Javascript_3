// Creation du titre + paragraphe qui affiche les résultats
const titre = document.createElement("h1");
titre.textContent =
    "Correspondance des notes de musique française et américaine";
document.body.prepend(titre);

const messageDisplay = document.createElement("p");
messageDisplay.id = "resultat";
document.body.appendChild(messageDisplay);

//Recuperation des elements HTML
const btnNotation = document.getElementById("btn-notation");
const btnFermer = document.getElementById("btn-fermer");
const conteneurForm = document.getElementById("conteneur-form");

//Evenement au click sur le boutton notation
btnNotation.addEventListener("click", async () => {
    btnNotation.style.display = "none";
    btnFermer.style.display = "inline";

    const formExistant = document.getElementById("form1");

    if (formExistant) {
        formExistant.style.display = "block";
    } else {
        const response = await fetch("formulaire.php");

        if (response.ok) {
            const html = await response.text();
            conteneurForm.innerHTML = html;

            const select = document.querySelector(
                'select[name="note_classique"]',
            );
            const form = document.getElementById("form1");

            select.addEventListener("change", async () => {
                if (select.value === "") return;

                const data = new FormData(form);
                const requestBody = new URLSearchParams(data);
                const url = form.action;

                const reponse = await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                    },
                    body: requestBody,
                });

                if (reponse.ok) {
                    const result = await reponse.text();
                    messageDisplay.innerHTML = result;
                } else {
                    messageDisplay.textContent = "Erreur serveur";
                }
            });
        }
    }
});

// Evenement au click sur button fermer
btnFermer.addEventListener("click", () => {
    const formExistant = document.getElementById("form1");
    if (formExistant) {
        formExistant.style.display = "none";
    }
    btnFermer.style.display = "none";
    btnNotation.style.display = "inline";
    messageDisplay.innerHTML = "";
});
