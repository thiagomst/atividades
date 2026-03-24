// 🧪 Exercício 21

// 👉 Encontre o primeiro número ímpar maior que 10
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let result = numeros.find(n => n % 2 !== 0 && n > 10)
console.log(result)