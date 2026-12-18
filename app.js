// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { museumLabel, searchMuseums, resultSummary, toggleFavorite, favoritesLabel } from './logic.js';
console.log(searchMuseums)
// api.js construit l'adresse de la requête
import { buildMuseumsUrl } from './api.js';
// loading.js demande les musées à cette adresse
import { loadMuseums } from './loading.js';
// favorites.js relit les favoris enregistrés (US-7)
import { FAVORITES_KEY, readFavorites } from './favorites.js';

// Le tableau des musées : vide avant la réponse
let museums = [];
// US-7 : au chargement, les favoris enregistrés
let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));
// US-1 — la liste (live coding du jeudi) :
// TODO 1 : sélectionnez le résumé (#resume) et la liste (#liste).
// TODO 2 : dans le résumé, écrivez « 34 musées » avec museums.length et textContent.
// TODO 3 : pour chaque musée (for...of), créez un <li>, mettez-y museumLabel(museum)
//          avec textContent, puis ajoutez-le à la liste (append).




//QuerySelector sur tout les éléments du HTML




const summary = document.querySelector('#resume');
console.log(summary)
const list = document.querySelector('#liste');
const form = document.querySelector('#recherche');
const field = document.querySelector('#champ-recherche')
const error = document.querySelector('#erreur-recherche')
const favoritesSummary = document.querySelector('#favoris');




//Ajout d'un écouteur d'évenement : Si on clique sur le boutton


// 1- On écris dans la barre de recherche
// Dans la fonction de searchmuseums compare les caractères avec ce que l'on tape et renvoie la liste complète si vide sinon ce qui correspond à la recherche
// 2 - On séléction la barre de recherche avec field = document.querySelector
// 3 - comprarer la recherche avec la function 

function showList(museums) {
        //Un timeout pour vider avant la liste
setTimeout(() => {


    const entree = searchMuseums(museums, field.value);


    //Au bout de 0 secondes la le nombre de recherches ainsi que la liste apparaissent
     summary.textContent = resultSummary(entree.length, museums.length);
    // Already written: the number of favourites and their identifiers.
function showSummary() {
  summary.textContent = `${favorites.length} favori(s) : ${favorites.join(', ')}`;
  
}
showSummary()

    //Une boucle qui lis tout les objets
for(const museum of entree){
    //Création d'une liste
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = museumLabel(museum);
    //Ajouter à la liste
    
    const favoriteButton = document.createElement('button');
    favoriteButton.type = 'button';
    favoriteButton.classList.add('favori');

    favoriteButton.textContent = favorites.includes(museum.Identifiant)
      ? 'Retirer des favoris'
      : 'Ajouter aux favoris';

      favoriteButton.addEventListener('click', () => {
      favorites = toggleFavorite(favorites, museum.Identifiant);
            // US-7 : le tableau en JSON, rangé sous la clé du projet
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

       favoriteButton.textContent = favorites.includes(museum.Identifiant)
        ? 'Retirer des favoris'
        : 'Ajouter aux favoris';

        favoritesSummary.textContent = favoritesLabel(favorites.length);
    });

    item.append(button, favoriteButton);
    list.append(item);
  
}
//Le timeout ci-dessous de 0 correspond à 0 secondes
}, 0);
//Fait en priorité, remet vide la liste n'étant pas dans le timeout est fait instantanément
    list.textContent = "";
}


// form avec un écouteur d'evenement et écoute submit puis déclare event pur la ligne suivante
form.addEventListener('submit', (event) => {

    //event est repris et ne rafraichis pas la page
    event.preventDefault();

    showList(museums)

}
)


// t2-boutton qui efface la recherche

const clearButton = document.querySelector('#effacer');

// Au clic efface ce qui est dans la recherche

clearButton.addEventListener('click', () => {
    // Le champs de recherche est vidé
    field.value = "";
    //Le message d'erreur est vidé
    error.textContent = "";
    // La liste complète
    showList(museums)
})

// async : cette fonction attend la réponse de l'API
// Le paragraphe qui dit où en est le chargement
const stateBox = document.querySelector('#etat');
async function start() {
    try{
        // L'état chargement : le visiteur sait que ça arrive
  stateBox.textContent = 'Chargement des musées...';
        // await : on attend les musées, sans bloquer la page
    const museum = await loadMuseums(buildMuseumsUrl());
  if (museum === null) {
      // Un message clair pour le visiteur
      stateBox.textContent = 'Serveur en panne. Réessayez plus tard.';
      // return : on s'arrête ici
      return;
    }
    // On garde les musées reçus
    museums = museum;
  // L'état succès : le message disparaît
  stateBox.hidden = true;
  // La liste, avec les musées reçus
  showList(museums);
    }catch(error){
        // Pour le développeur : la cause, dans la console
    console.error(error);
    // Pas de réponse : un message clair
    stateBox.textContent = 'Pas de connexion. Rechargez la page.';
    }
}
start()