// Store choices in an array
const choices = ["Bear", "Hunter", "Ninja"];

// Track win counts
let playerWins = 0;
let computerWins = 0;

// Elements
const initialScreen = document.getElementById("initial-screen");
const resultsScreen = document.getElementById("results-screen");
const resultText = document.getElementById("result-text");
const winCounter = document.getElementById("win-counter");
const choiceButtons = document.querySelectorAll(".choice-btn");
const playAgainBtn = document.getElementById("play-again-btn");

// Add click listeners for choice buttons
choiceButtons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.getAttribute("data-choice");

    // Computer choice from random array index
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    // Determine winner
    let outcome = "";
    if (playerChoice === computerChoice) {
      outcome = `It's a tie! You both chose ${playerChoice}.`;
    } else if (
      (playerChoice === "Bear" && computerChoice === "Ninja") ||
      (playerChoice === "Ninja" && computerChoice === "Hunter") ||
      (playerChoice === "Hunter" && computerChoice === "Bear")
    ) {
      outcome = `You win! ${playerChoice} beats ${computerChoice}.`;
      playerWins++;
    } else {
      outcome = `Computer wins! ${computerChoice} beats ${playerChoice}.`;
      computerWins++;
    }

    // Update results display
    resultText.textContent = outcome;
    winCounter.textContent = `Player Wins: ${playerWins} | Computer Wins: ${computerWins}`;

    // Show results screen, hide initial screen
    initialScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");
  });
});

// Play again button returns to initial screen
playAgainBtn.addEventListener("click", () => {
  resultsScreen.classList.add("hidden");
  initialScreen.classList.remove("hidden");
});
