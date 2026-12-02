// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
import { MUSEUMS } from './data/musees-bretagne.js';
import { museumLabel } from './logic.js';

// US-1 — la liste (live coding du jeudi) :
// TODO 1 : sélectionnez le résumé (#resume) et la liste (#liste).
// TODO 2 : dans le résumé, écrivez « 34 musées » avec MUSEUMS.length et textContent.
// TODO 3 : pour chaque musée (for...of), créez un <li>, mettez-y museumLabel(museum)
//          avec textContent, puis ajoutez-le à la liste (append).
//QuerySelector sur tout les éléments du HTML


const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const form = document.querySelector('#recherche')


//Ajout d'un écouteur d'évenement : Si on clique sur le boutton


form.addEventListener('click', (event) => {


    //Ne reset pas la page


    event.preventDefault();


    //déclarer la fonction showList(museums) qui à pour entrée 
function showList(museums){


    //Un timeout pour vider avant la liste
setTimeout(() => {


    //Au bout de 2 secondes la le nombre de recherches ainsi que la liste apparaissent
     summary.textContent = `${MUSEUMS.length} musées`


    //Une boucle qui lis tout les objets
for(const museum of museums){
    //Création d'une liste
    const item = document.createElement('li');
    //Son texte est la logique : museumLabel
    item.textContent = museumLabel(museum);
    //Ajouter à la liste
    list.append(item);
}
//Le timeout ci-dessous de 2000 correspond à 2 secondes
}, 2000);
//Fait en priorité, remet vide la liste n'étant pas dans le timeout est fait instantanément
    list.textContent = "";
}
//Renvoie la fonction une fois executée avec comme entrée MUSEUMS : La liste des musées de Bretagne
return showList(MUSEUMS)
}
)