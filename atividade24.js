// 🧪 Exercício 24

// 👉 Retorne o maior número do array
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let maior = [0]
for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] > maior){
        maior = numeros[i]
    }
}
console.log(maior)