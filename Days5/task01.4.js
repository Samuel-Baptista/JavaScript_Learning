let famille = ["sam", "laura", "jose", "nezha"];

// for (let i = 0; i < famille.length; i++) {
//   console.log(famille[i]);
// }

famille.forEach(function (item, index, array) {
  console.log(item, index);
});