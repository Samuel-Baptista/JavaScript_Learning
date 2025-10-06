function num(nombre) {
  let apresLePoint = false
  let chaine = nombre.toString()
  let float = "";
  for (let i = 0; i < chaine.length; i++) {
    if (chaine[i] == ".") {
        apresLePoint = true}
    else if (apresLePoint == true){
      float += chaine[i];
    }
    }
    return float ; 
  }
  

console.log(num(424242.8412))


