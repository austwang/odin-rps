let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randomValue = Math.floor((Math.random() * 3)) + 1;
    switch (randomValue) {
        case 3:
            return "rock";
        case 2:
            return "paper";
        case 1:
            return "scissors";
        default:
    }
}

function getHumanChoice() {
    return prompt("Which hand do you choose? Enter either rock, paper, or scissors.");
}

console.log(getHumanChoice())