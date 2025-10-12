function trieur(tab1, tab2){ //fonction permettant de fusionné deux tableaux et de les trier par ordre croissant
let result = []


for ( let i = 0; i < tab2.length; i++ ){
    tab1.push(tab2[i]) // push tout les index du deuxiemme tableau 1 a 1 
    }
result = tab1.sort() // fonction .sort( qui permet le trie des nombre ou element dans le tableau


return result

}
console.log(trieur([1,3,5],[2,4,6]))