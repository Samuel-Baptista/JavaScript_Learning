function array(tab) {
  let result = tab[0];
  for (let i = 0; i < tab.length; i++) {
    if (result > tab[i]) {
      result = tab[i];
    }
  }
  return result;
}
console.log(array([8, 6, 6, 4, 7, 2, 8]));
