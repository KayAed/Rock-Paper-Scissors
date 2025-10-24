console.log("Rock, Paper, Scissors");


//The code below uses the Math.random function to generate random numbers,
//then switch categorise them into 3, under Rock, Paper, Scissors.
//.toFixed(3) was added because on checking the output of the original code,
//Rock, Paper, Scissors or some decimal number would be printed. Rounding up
//and restricting the generated numbers to 3dp helps curb that.
let generatedNumber = Math.random().toFixed(3);

if (generatedNumber >= 0.000 && generatedNumber <= 0.339) {
    generatedNumber = "Rock"
} else if (generatedNumber >= 0.340 && generatedNumber <= 0.669) {
    generatedNumber = "Paper"
} else if (generatedNumber >= 0.670 && generatedNumber <= 0.999) {
    generatedNumber = "Scissors"
}

// console.log(generatedNumber);

let userInput = prompt("Rock, Paper, Scissors x2. Play!: ");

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