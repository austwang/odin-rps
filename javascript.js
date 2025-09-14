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

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        return `It's a tie! ${humanChoice} and ${computerChoice} cannot beat each other.`;
    } else if (humanChoice === "rock" && computerChoice === "scissors" 
        || humanChoice === "paper" && computerChoice === "rock" 
        || humanChoice === "scissors" && computerChoice === "paper" ) {
        humanScore++;
        return `Human wins! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        return `Computer wins! ${computerChoice} beats ${humanChoice}.`;
    }
}

function playGame() {
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log(`Human: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore === computerScore) {
        return "It's a tie! No one wins the game!";
    } else if (humanScore > computerScore) {
        return "Human wins the game!";
    } else {
        return "Computer wins the game!";
    }
}

const results = document.querySelector("#results");
const selection = document.querySelector("#selection");
selection.addEventListener("click", (event) => {
    const roundResult = document.createElement("p");
    roundResult.textContent = playRound(event.target.value, getComputerChoice());
    results.appendChild(roundResult)
})