// 🧪 Exercício 14

// 👉 Conte quantos números são maiores que 5
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let contador = 0

// o for vai percorrer minha lista e o I vai começar em zero e I for menor que numeros.lenth vai me mostrar os valores do array, e i++ icrementa + 1
for(let i = 0; i < numeros.length; i++){
    // meu if vai comparar se os numeros trago do meu array são maiores que 5, se forem vou icrementar ao contator ++
    if(numeros[i] > 5 ){
       contador ++
    }
}
console.log(contador) // resultado numeros maiores que 5 são 7