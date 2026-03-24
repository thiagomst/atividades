// 🧪 Exercício 7

// 👉 Mostre números pares e maiores que 5

let numeros = [2, 5, 6, 7, 8, 12, 3]
// Aqui guardo os valores do meu array
let resultado = []

for(let i = 0; i < numeros.length; i++){
    //Minha condição se numeros forem pares e maior que 5 salve na minha lista de ARRAY depois imprima
    if(numeros[i] % 2 === 0 && numeros[i] > 5){
        resultado.push(numeros[i])
    }
}

// Saida da minha lista de array com valores maiores que 5 e pares
console.log('O resultado da minha atividade é:', resultado)