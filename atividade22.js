// 🧪 Exercício 22

// 👉 Se não encontrar, mostre:

// "Nenhum número encontrado"

let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let result = numeros.find(n => n % 2 === 0 && n > 24)
if(result) {
    console.log('O valor encontrado foi: ',result)
}else{
    console.log('Nenum número encontrado')
}
