let num = [5, 7, 13, 24, 32, 35, 38, 89]

for (let i = 0; i < num.length; i++) {
    if(num[i] % 2 === 0 && num[i] > 10 ){
        console.log(num[i])
        break
    }
}