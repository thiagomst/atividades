// 🧪 Exercício 8

// Encontre o primeiro número

// que seja par

// maior que 10

// mostre ele

let numeros = [2, 5, 6, 7, 8, 12, 14, 3]
// Aqui guardo os valores do meu array
let resultado = []

let resposta = numeros.find(n => n % 2 === 0 && n > 10)
resultado.push(resposta)

console.log(resposta)