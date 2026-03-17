import inquirer from 'inquirer';
function prazer(nome: string): string {
    return "Olá, " + nome
}

let idade = 39;
let ativo: boolean = true;

//console.log(prazer(`Thiago a sua idade é ${idade} anos `  ))

function valor(): void{
    for (let i = 0; i < 100; i++) {
        console.log(`valor: ${i}`)
    }
}

// valor()

async function nome() {
    const resposta = await inquirer.prompt([
        {
            type: 'input',
            name: 'nome', 
            message: 'Diga seu nome: '
        }
    ])

    console.log(nome)
}

nome();