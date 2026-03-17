// 🧪 Exercício 5

// 👉 Mostre apenas números ímpares

let numeros = [2, 5, 6, 7, 8, 12, 3]
let resultado = []
// o for vai percorrer minha lista e o I vai começar em zero e I for menor que numeros.lenth vai me mostrar os valores do array, e i++ icrementa + 1
for(let i = 0; i < numeros.length; i++) {
    //Minha condição se numeros fo impar imprima
    if(numeros[i] % 2 !== 0) {
        resultado.push(numeros[i])
    }
}
// aqui estou imprimindo a saida da estrutura do meu codigo 
console.log('Os números ímpares são:', resultado)