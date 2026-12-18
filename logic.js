// Project #1 — the logic: it computes, it never touches the page (no document here).
// Tested by projet-1.test.js (node --test projet-1.test.js).
// A museum is an object of the data set: { Identifiant, Nom_officiel, Ville, Departement, … }.

// US-1 — museumLabel(museum) renvoie « nom - ville » : 'musée de Dinan - Dinan'.
// Le tiret est le signe moins du clavier (-), entouré de deux espaces.
export function museumLabel({Nom_officiel: name, Ville : city}) {
  // Je renvoie le nom, tiret, la ville
  return `${name} - ${city}`;
}

// US-2 — searchMuseums(museums, query) renvoie un NOUVEAU tableau : les musées dont le nom
// OU la ville contient query, sans tenir compte des majuscules ni des espaces autour.
// Une recherche vide ('' ou '   ') renvoie une copie de tous les musées.

export function searchMuseums(museums, query) {
  // TODO: replace the line below with your code.
  
  // La recherche qui à les espaces de chaque bout supprimés avec .trim() mis en minuscules avec .toLowerCase()
  const clearQuery = query.trim().toLowerCase();

// Si la recherche est vide, renvoie toute la liste
  if (clearQuery === '') {
    //[...museums] renvoie tous les musées dans un tableau
    return [...museums];
  }
// ensuite on renvoie un filtre avec une décomposition(Nom_officiel à name et Ville à city) puis dans la fonction fléchée
  return museums.filter(({Nom_officiel: name, Ville: city}) =>
    //name en minuscules avec .tolowerCase() inclus avec .includes la recherche clearquery ou city en minuscules avec .toLowerCase() qui inclus la recherche avec .includes clearquery
    name.toLowerCase().includes(clearQuery) ||
    city.toLowerCase().includes(clearQuery)
  );
}

// US-3 — findMuseum(museums, id) renvoie le musée dont l'Identifiant vaut id, ou undefined.
export function findMuseum(museums, id) {
  // TODO: replace the line below with your code.

  //On find le musée avec un identifiant (id du musée) === id recherché
return museums.find((museum) => museum.Identifiant === id);

}

// Palier 3 — countByDepartment(museums) renvoie un objet : le nombre de musées par département.
// Exemple : { 'Finistère': 13, 'Morbihan': 10, … }. Un tableau vide donne {}.
export function countByDepartment(museums) {
  // TODO: replace the line below with your code.
  return {museums};
}

// T1 : Compteur de musée, quand tu fais la recherche et que les musées correspondants doivent s'afficher
// Affiche aussi le nombre de musées trouvés

// T1 : le compteur, par exemple '12 musées sur 34' (affiche le nombre du musées sur le nombre de musées totaux)
export function resultSummary(shownCount, totalCount) {

  // Aucun musée : le message de US-2 (Si aucun musées)
  if (shownCount === 0) {

    // return renvoie le texte et arrete la fonction
    return 'Aucun musée ne correspond.';
  }

  // Un seul musée : Si le nombre est strictement égal à 1;
  if (shownCount === 1) {

    // Gabarit de texte : 1 musée sur le total se place dans le texte
    return `1 musée sur ${totalCount}`;
  }

  // Plusieurs musées : le pluriel
  return `${shownCount} musées sur ${totalCount}`;
}

export function toggleFavorite(favorites, id) {
  if (favorites.includes(id)) {
    return favorites.filter((favorite) => favorite !== id);
  }
  return [...favorites, id];
}

export function favoritesLabel(count) {
  if (count === 0) return 'Aucun favori';
  if (count === 1) return '1 favori';
  return `${count} favoris`;
}
