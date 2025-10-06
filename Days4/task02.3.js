function mult(nombre) {
  for (let i = 0; i < nombre; i++) {
    if (i % 7 == 0) {
      console.log(i);
    }
  }
  return;
}
console.log(mult(1000));
