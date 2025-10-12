function search(num){ // recherche dun nombre dans le tableau et trouver son index
    let result = [];
    let tab = [4, 8, 15, 16, 23, 42];
for(let i = 0 ; i < tab.length ; i ++ ){
    if ( tab[i] === num ){ // si le num demandé ets bien dans le tableau retourner sa position 
        result = i ;
}      
}
    return result; // sinon il ne resortiras aucun index ce qui voudras dire que le numero n'est pas dedans 

}
console.log(search(15))