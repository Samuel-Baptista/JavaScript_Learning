function num(nombre) {
  let chaine = nombre.toString();
  let result = 0;

  for (let i = 0; i < chaine.length; i++) {
    result += parseInt(chaine[i]);
  }
   
  return result;
}
console.log(num(12345678904323456));
