// 👉 Faça:

// pegue números maiores que 5

// multiplique por 2

// encontre o primeiro resultado maior que 20

let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

const result = numeros
    .filter(n => n > 5)    
    .map(n => n * 2)
    .find(n => n > 20)
    
console.log(result)