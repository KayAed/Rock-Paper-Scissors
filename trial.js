function getComputerChoice(generatedNumber) {
    generatedNumber = Math.random().toFixed(3);

    if (generatedNumber >= 0.000 && generatedNumber <= 0.339) {
        generatedNumber = "rock"
    } else if (generatedNumber >= 0.340 && generatedNumber <= 0.669) {
        generatedNumber = "paper"
    } else if (generatedNumber >= 0.670 && generatedNumber <= 1.000) {
        generatedNumber = "scissors"
    }

    return generatedNumber;
}

function getHumanChoice(userInput) {
    input = prompt("Rock, Paper, Scissors x2. Play!: ");
    userInput = input.toLowerCase();

    return userInput;
}

let computerScore = 0;
let humanScore = 0;

function playRound (humanChoice, computerChoice) {
    humanChoice = getHumanChoice();
    computerChoice = getComputerChoice();

    if (humanChoice === computerChoice) {
    let result = console.log("It's a tie!");
    return result;

    } else if (humanChoice === "rock" && computerChoice === "paper") {
        result = console.log("You lose! Paper beats Rock");
        return result;

    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        result = console.log("You Win! Scissors cuts Paper");
        return result;

    } else if (humanChoice === "paper" && computerChoice === "rock") {
        result = console.log("You Win! Paper beats Rock");
        return result;

    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        result = console.log("You lose! Rock crushes Scissors");
        return result;

    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        result = console.log("You Win! Rock crushes Scissors");
        return result;;

    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        result = console.log("You lose! Scissors cuts Paper");
        return result;

    } else {
        result = console.log("Wrong Input. Please try again.");
        return result;
    }
}

// getComputerChoice();
// getHumanChoice();
playRound();