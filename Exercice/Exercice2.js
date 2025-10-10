function array(tab) {
   let arr = []
  for (let i = 0; i < tab.length; i++) {
    arr.push(tab[i]);
  }
  return arr;
} 

console.log(array([3,4,4,7]))