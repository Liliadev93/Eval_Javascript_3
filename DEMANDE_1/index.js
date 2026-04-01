// Creation du formulaire
const form = document.createElement("form");
form.id = "form1";
form.action = "notes.php"; //renvoie vers fichier php
form.method = "POST"; // avec la méthode post

// Menu deroulant <select>
const select = document.createElement("select");
select.name = "note_classique";

// Option vide par défaut
const defaultOption = document.createElement("option");
defaultOption.value = "";
defaultOption.textContent = "-- Choisir une note --";
select.appendChild(defaultOption);

// Création d'un titre
const titre = document.createElement("h1");
titre.textContent =
    "Correspondance des notes de musique française et américaine";
document.body.appendChild(titre);

// Creation des options de notes + pour chaque note : on crée une option avec sa valeur en minuscule et ajout de cette option au select
const notes = ["Do", "Ré", "Mi", "Fa", "Sol", "La", "Si"];

notes.forEach((note) => {
    const option = document.createElement("option");
    option.value = note.toLowerCase();
    option.textContent = note;
    select.appendChild(option);
});

// Création dʼun paragraphe pour afficher le message
const messageDisplay = document.createElement("p");

// Ajout du select au formulaire
form.appendChild(select);
document.body.appendChild(form);
document.body.appendChild(messageDisplay);

// Evenement au changement de selection en async await (on attend la reponse serveur avant de continuer)
select.addEventListener("change", async () => {
    if (select.value === "") return;

    // AJAX
    // Recupere données formulaire dans un objet FormData
    const data = new FormData(form);

    const requestBody = new URLSearchParams(data);

    // recupere lʼurl depuis lʼattribut action
    const url = form.action;

    // Envoi de la requête AJAX en POST
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: requestBody,
    });

    // Vérification de la réponse du serveur
    if (response.ok) {
        const result = await response.text();
        messageDisplay.innerHTML = result;
    } else {
        messageDisplay.textContent = "Erreur serveur";
    }
});
