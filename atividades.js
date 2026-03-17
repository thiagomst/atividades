// 📘 APOSTILA DE EXERCÍCIOS – LÓGICA COM JAVASCRIPT
// 🧠 REGRAS DE USO (IMPORTANTE)

// Antes de tudo:

// Tente sozinho por 15–20 minutos

// Só depois peça dica

// Nunca copie direto

// Sempre explique o que seu código faz

// 🔰 NÍVEL 1 – FUNDAMENTOS (for + if)
// 🧪 Exercício 1

// Dado:

let numeros = [2, 5, 6, 7, 8, 12, 3]

let result = numeros.filter(n => n % 2 === 0 && n > 10)
console.log(result)
// o for vai percorrer minha lista e o I vai começar em zero e I for menor que numeros.lenth vai me mostrar os valores do array, e i++ icrementa + 1
for (let i = 0; i <  numeros.length; i++){
    // Minha condição se numeros for impares e maior que 10 imprima 
    if(numeros[i] % 2 === 0 && numeros[i] > 10){
        console.log(numeros[i])
    }
}





// 🧪 Exercício 7

// 👉 Mostre números pares e maiores que 5

// 🧪 Exercício 8

// 👉 Mostre números ímpares e menores que 10

// 🧪 Exercício 9

// 👉 Mostre números maiores que 5 ou menores que 3

// 💡 dica: use ||

// 🔥 NÍVEL 3 – CONTROLE DE FLUXO (break)
// 🧪 Exercício 10

// 👉 Mostre o primeiro número maior que 10 e pare o loop

// 🧪 Exercício 11

// 👉 Mostre o primeiro número par e pare

// 🧪 Exercício 12

// 👉 Mostre o primeiro número ímpar maior que 5 e pare

// 🚀 NÍVEL 4 – ACUMULADORES
// 🧪 Exercício 13

// 👉 Some todos os números do array

// 🧪 Exercício 14

// 👉 Conte quantos números são maiores que 5

// 🧪 Exercício 15

// 👉 Conte quantos números são pares

// ⚡ NÍVEL 5 – FILTER
// 🧪 Exercício 16

// 👉 Crie um novo array com números maiores que 5

// 🧪 Exercício 17

// 👉 Crie um array só com números pares

// 🧪 Exercício 18

// 👉 Crie um array com números ímpares maiores que 10

// 💎 NÍVEL 6 – FIND
// 🧪 Exercício 19

// 👉 Encontre o primeiro número maior que 10

// 🧪 Exercício 20

// 👉 Encontre o primeiro número par

// 🧪 Exercício 21

// 👉 Encontre o primeiro número ímpar maior que 10

// 🧪 Exercício 22

// 👉 Se não encontrar, mostre:

// "Nenhum número encontrado"
// 🧠 NÍVEL 7 – DESAFIOS REAIS
// 🧪 Exercício 23

// 👉 Encontre o segundo número ímpar do array

// 🧪 Exercício 24

// 👉 Retorne o maior número do array

// 🧪 Exercício 25

// 👉 Retorne o menor número do array

// 🧪 Exercício 26

// 👉 Remova números repetidos de um array

// 🏆 DESAFIO FINAL (NÍVEL JÚNIOR)

// Dado:

// let numeros = [5, 7, 7, 12, 14, 15, 15, 20]

// 👉 Faça um código que:

// Mostre apenas números únicos (não repetidos)

// Mostre apenas pares maiores que 10

// Encontre o primeiro valor válido

// Se não existir, mostre mensagem

// 📌 COMO USAR ESSA APOSTILA

// Faça 3 a 5 exercícios por dia

// Sempre explique seu código em voz alta

// Me manda suas soluções → eu corrijo

// 🚀 SE QUISER EVOLUIR MAIS RÁPIDO

// Posso:

// corrigir seus exercícios

// aumentar dificuldade

// transformar isso em projeto real (tipo sistema CRUD simples)