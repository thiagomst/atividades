// 🧪 Exercício 11

// 👉 Mostre o primeiro número par e pare

let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

for(let i = 0; i < numeros.length; i++){
    if(numeros[i] % 2 !== 0){
        console.log(numeros[i])
        break
    }
}