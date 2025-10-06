function mult(nombre) {
  for (let i = -30; i < nombre; i++) {
    if (i % 3 == 0) {
      console.log("Fizz");
    }
    if (i % 5 == 0) {
      console.log("Buzz");
    }
    if (i % 3 == 0 && i % 5 == 0) {
      console.log("Fizz Buzz");
    } else {
      console.log(i);
    }
  }
  return;
}
console.log(mult(30));

