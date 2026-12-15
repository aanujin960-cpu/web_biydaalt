const userChoiceDisplay = document.getElementById("user-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");
const resultDisplay = document.getElementById("result");

const userScoreDisplay = document.getElementById("user-score");
const computerScoreDisplay = document.getElementById("computer-score");

const possibleChoices = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset");

let userChoice;
let computerChoice;

let userScore = 0;
let computerScore = 0;

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};


// User choice

possibleChoices.forEach(function (choice) {

    choice.addEventListener("click", function (e) {

        userChoice = e.currentTarget.id;

        userChoiceDisplay.textContent = emojis[userChoice];

        generateComputerChoice();
        getResult();

    });

});


// Computer choice

function generateComputerChoice() {

    const randomNumber = Math.floor(Math.random() * 3);

    switch (randomNumber) {

        case 0:
            computerChoice = "rock";
            break;

        case 1:
            computerChoice = "paper";
            break;

        case 2:
            computerChoice = "scissors";
            break;
    }

    computerChoiceDisplay.textContent = emojis[computerChoice];
}


// Determine the winner

function getResult() {

    let result;

    switch (userChoice + "-" + computerChoice) {

        case "rock-rock":
        case "paper-paper":
        case "scissors-scissors":

            result = "It's a draw!";
            resultDisplay.className = "draw";
            break;


        case "rock-scissors":
        case "paper-rock":
        case "scissors-paper":

            result = "You win!";
            userScore++;
            resultDisplay.className = "win";
            break;


        case "rock-paper":
        case "paper-scissors":
        case "scissors-rock":

            result = "You lose!";
            computerScore++;
            resultDisplay.className = "lose";
            break;
    }

    resultDisplay.textContent = result;

    userScoreDisplay.textContent = userScore;
    computerScoreDisplay.textContent = computerScore;
}


// Reset game

resetBtn.addEventListener("click", function () {

    userScore = 0;
    computerScore = 0;

    userChoice = "";
    computerChoice = "";

    userScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;

    userChoiceDisplay.textContent = "?";
    computerChoiceDisplay.textContent = "?";

    resultDisplay.textContent = "Make your choice!";
    resultDisplay.className = "";

});