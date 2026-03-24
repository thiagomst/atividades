// 🧪 Exercício 26

// 👉 Remova números repetidos de um array
let numeros = [2, 2, 3, 3, 4, 5, 6, 7, 9, 9, 11, 11, 13, 13, 24, 24, 89]

let contador = [...new Set(numeros)]

// for(let i = 0; i < numeros.length; i++) {
//     if(!contador.includes(numeros[i])){
//         contador.push(numeros[i])
//     }
// }


console.log(contador)