function array(tab) { // fonction permettant de trouver le minimun d'un tableau 
  let result = tab[0]; // initialisation d'un variable prenant le premier element du tableau pour le comparer au autres
  for (let i = 1; i < tab.length; i++) {
    if (result > tab[i]) { // parcours du tableau et filtre du plus petit nombre en partant du premier
      result = tab[i];
    }
  }
  return result;
}
console.log(array([8, 6, 6, 4, 7, 2, 8]));