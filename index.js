//The code below uses the Math.random function to generate random numbers,
//then switch categorise them into 3, under Rock, Paper, Scissors.
//.toFixed(3) was added because on checking the output of the original code,
//Rock, Paper, Scissors or some decimal number would be printed. Rounding up
//and restricting the generated numbers to 3dp helps curb that.
function getComputerChoice(generatedNumber) {
    generatedNumber = Math.random().toFixed(3);

    if (generatedNumber >= 0.000 && generatedNumber <= 0.339) {
        generatedNumber = "rock"
    } else if (generatedNumber >= 0.340 && generatedNumber <= 0.669) {
        generatedNumber = "paper"
    } else if (generatedNumber >= 0.670 && generatedNumber <= 0.999) {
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
    console.log("It's a tie!");
    return "tie";

    } else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock");
        return "Computer Wins";

    } else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You Win! Scissors cuts Paper");
        return "User Wins";

    } else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You Win! Paper beats Rock");
        return "User Wins";

    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock crushes Scissors");
        return "Computer Wins";

    } else if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You Win! Rock crushes Scissors");
        return "User Wins";

    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! Scissors cuts Paper");
        return "Computer Wins";

    } else {
        console.log("Wrong Input. Please try again.");
        return "Invalid";
    }
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function playGame (gameRound) {

    for (gameRound = 0; gameRound <= 4; gameRound++) {
        result = playRound();

        if (result === "User Wins") {
            humanScore++;
            console.log("Player " + humanScore + " - " + computerScore + " Computer");
        } else if (result === "Computer Wins") {
            computerScore++;
            console.log("Player " + humanScore + " - " + computerScore + " Computer");
        } else {
            console.log("Try again")
        }

        await delay(2000);
    }

    if (computerScore > humanScore) {
        console.log("Computer Wins this round!");
    } else if (humanScore === computerScore) {
        console.log("It's a tie. No winner this round. Try again!");
    } else {
        console.log("You win the computer! Such luck. hehehehhe");
    }

    return;
}

playGame();



//below is the original attempt before reading all the instructions in the course material.
/*
if (userInput === generatedNumber) {
    console.log("It's a tie!")
} else if (userInput === "Rock" && generatedNumber === "Paper") {
    console.log("You lose!")
} else if (userInput === "Scissors" && generatedNumber === "Paper") {
    console.log("You Win!!!")
} else if (userInput === "Paper" && generatedNumber === "Rock") {
    console.log("You Win!!!")
} else if (userInput === "Scissors" && generatedNumber === "Rock") {
    console.log("Computer Wins")
} else if (userInput === "Rock" && generatedNumber === "Scissors") {
    console.log("You Win!!!")
} else if (userInput === "Paper" && generatedNumber === "Scissors") {
    console.log("You lose!")
} else {
    console.log("Wrong Input. Please try again.")
}
*/