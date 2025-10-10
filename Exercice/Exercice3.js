function longueurtab(tab) {
  let result = 0;
  for (let i = 0; i < tab.length; i++) {
    result += 1;
  }
  return result;
}

console.log(longueurtab([9, 8, 8, 0, 9, 7, 9, 0]));
