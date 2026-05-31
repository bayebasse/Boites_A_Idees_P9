const ideeForm = document.getElementById("ideeForm");

const titreInput = document.getElementById("titre");

const categorieInput = document.getElementById("categorie");

const descriptionInput = document.getElementById("description");

const listeIdees = document.getElementById("listeIdees");

const totalIdees = document.getElementById("totalIdees");

const filtreCategorie = document.getElementById("filtreCategorie");

let idees = [];


/*   CHARGEMENT DES DONNEES DEPUIS LOCALSTORAGE    */

function chargerIdeesDepuisLocalStorage() {

    const donnees = localStorage.getItem("sunuIdees");

    if (donnees) {

        idees = JSON.parse(donnees);

    }

}

function sauvegarderIdees() {

    localStorage.setItem(
        "sunuIdees",
        JSON.stringify(idees)
    );

}

function obtenirCouleurCategorie(categorie) {

    if (categorie === "Pédagogie") {
        return "bg-blue-900";
    }

    if (categorie === "Événement") {
        return "bg-green-900";
    }

    if (categorie === "Vie de campus") {
        return "bg-yellow-700";
    }

    return "bg-red-900";

}

function afficherIdees() {

    listeIdees.innerHTML = "";


    const categorieChoisie = filtreCategorie.value;


    let ideesFiltrees = idees;


    if (categorieChoisie !== "Toutes") {

        ideesFiltrees = idees.filter((idee) => {

            return idee.categorie === categorieChoisie;

        });

    }

    ideesFiltrees.forEach((idee) => {

        const carte = document.createElement("div");

        carte.className = `
            carte-idee
            bg-zinc-900
            border
            border-zinc-700
            rounded-2xl
            p-5
            shadow-lg
        `;

         carte.innerHTML = `

            <div class="flex justify-between items-start gap-4 mb-4">

                <span class="${obtenirCouleurCategorie(idee.categorie)} text-white px-3 py-1 rounded-full text-sm font-bold">
                    ${idee.categorie}
                </span>

                <div class="flex gap-2">

                    <button
                        class="editBtn bg-yellow-600 hover:bg-yellow-500 px-3 py-1 rounded-lg"
                        data-id="${idee.id}"
                    >
                        Éditer
                    </button>

                    <button
                        class="deleteBtn bg-red-800 hover:bg-red-700 px-3 py-1 rounded-lg"
                        data-id="${idee.id}"
                    >
                        Supprimer
                    </button>

                </div>

            </div>

            <h3 class="text-2xl font-bold text-white mb-3">
                ${idee.titre}
            </h3>

            <p class="text-gray-300 leading-relaxed">
                ${idee.description}
            </p>

        `;


        listeIdees.appendChild(carte);

    });


    totalIdees.textContent = idees.length;


    ajouterEventsBoutons();

}

ideeForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const nouvelleIdee = {

        id: Date.now(),

        titre: titreInput.value,

        categorie: categorieInput.value,

        description: descriptionInput.value

    };


    idees.unshift(nouvelleIdee);


    sauvegarderIdees();


    afficherIdees();


    ideeForm.reset();

});


function supprimerIdee(id) {

    idees = idees.filter((idee) => {

        return idee.id !== id;

    });


    sauvegarderIdees();


    afficherIdees();

}

function modifierIdee(id) {

    const ideeTrouvee = idees.find((idee) => {

        return idee.id === id;

    });


    const nouveauTitre = prompt(
        "Modifier le titre :",
        ideeTrouvee.titre
    );


    const nouvelleDescription = prompt(
        "Modifier la description :",
        ideeTrouvee.description
    );

    if (nouveauTitre && nouvelleDescription) {

        ideeTrouvee.titre = nouveauTitre;

        ideeTrouvee.description = nouvelleDescription;


        sauvegarderIdees();


        afficherIdees();

    }

}



function ajouterEventsBoutons() {

    const boutonsSuppression = document.querySelectorAll(".deleteBtn");


    boutonsSuppression.forEach((button) => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            supprimerIdee(id);

        });

    });

    const boutonsEdition = document.querySelectorAll(".editBtn");


    boutonsEdition.forEach((button) => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            modifierIdee(id);

        });

    });

}


filtreCategorie.addEventListener("change", () => {

    afficherIdees();

});



chargerIdeesDepuisLocalStorage();

afficherIdees();