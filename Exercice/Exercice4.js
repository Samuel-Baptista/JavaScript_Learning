function array(tab) {
 [tab[0],tab[3]]=[tab[3],tab[0]]
  
  return tab;
}
console.log(array([1,2,3,4,5]))