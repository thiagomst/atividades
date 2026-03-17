let pares = [5, 6, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 26, 28]

// let result = pares.filter(n => n % 2 === 0 && n > 10)
// console.log(result[0])

// for(let i = 0; i < pares.length ; i++){
//     if(pares[i] % 2 === 1 && pares[i] > 10) {
//         console.log(pares[i])
//     }
// }

let result = pares.filter(n => n % 2 === 1 && n > 10)
console.log(result)

let resulti = pares.filter(n => n % 2 === 0 && n > 10)
console.log(resulti)

let resposta = pares.find(n => n % 2 === 0 && n < 0) || 0

if(resposta !== undefined) {
    console.log(resposta)
}else {
    console.log('Nem um número encontrado')
}