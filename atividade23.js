// 🧪 Exercício 23

// 👉 Encontre o segundo número ímpar do array
let numeros = [2, 3, 4, 5, 6, 7, 9, 11, 13, 24, 89]

let contador = 0

for(let i = 0; i < numeros.length; i++){
    if(numeros[i] % 2 !== 0){
        contador ++
        
        if(contador === 2){
            console.log(numeros[i])
            break
        }
    }
}
