function getComputedChoise(number)
{
    if(number === 0)
        return "Piedra";
    if(number === 1)
        return "Papel";
    if(number === 2)
        return "Tijera";
}

function getHumanChoise(choise)
{
    return choise;
}

function playRound(humanChoise, computerChoise)
{
    if(humanChoise === "PIEDRA" && computerChoise === "PAPEL"){
        computerscore++;
        return console.log("Gana la computadora!!");
    }
    if(humanChoise === "PIEDRA" && computerChoise === "TIJERA"){
        humanscore++;
        return console.log("Gana el humano!!");
    }
    if(humanChoise === "PIEDRA" && computerChoise === "PIEDRA")
        return console.log("Empate!!");
    if(humanChoise === "PAPEL" && computerChoise === "TIJERA"){
        computerscore++;
        return console.log("Gana la computadora!!");
    }
    if(humanChoise === "PAPEL" && computerChoise === "PAPEL")
        return console.log("Empate!!");
    if(humanChoise === "PAPEL" && computerChoise === "PIEDRA"){
        humanscore++;
        return console.log("Gana el humano!!");
    }
    if(humanChoise === "TIJERA" && computerChoise === "TIJERA")
        return console.log("Empate!!");
    if(humanChoise === "TIJERA" && computerChoise === "PAPEL"){
        humanscore++;
        return console.log("Gana el humano!!");
    }
    if(humanChoise === "TIJERA" && computerChoise === "PIEDRA"){
        computerscore++;
        return console.log("Gana la computadora!!");
    }
}

function playGame()
{
    for(let i = 0; i < 5; i++)
        playRound(getHumanChoise(prompt("Escoga piedra, papel o tijera: ")).toUpperCase(), getComputedChoise(Math.floor(Math.random() * 3)).toUpperCase());

    if(humanscore > computerscore)
        return "Gananador final: Humano!!";
    else
        return "Gananador final: Computadora!!";
}

let humanscore = 0;
let computerscore = 0;

console.log(playGame());

console.log(humanscore);
console.log(computerscore);
