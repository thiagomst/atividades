// 🧪 Exercício 15

// 👉 Conte quantos números são pares

let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let pares = 0

for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] % 2 === 0) {
        pares ++
    }
}

console.log(pares)