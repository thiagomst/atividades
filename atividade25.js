// 🧪 Exercício 25

// 👉 Retorne o menor número do array
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let menor = numeros[0]

for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] < menor) {
        menor = numeros[i]
    }
}
console.log(menor)