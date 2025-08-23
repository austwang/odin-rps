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

console.log(getComputerChoice());