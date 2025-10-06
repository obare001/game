
// Get elements from Dom
const input = document.querySelector("#input");
const guessBtn = document.querySelector(".btn");
const resetBtn = document.querySelector(".btn-reset");
const container = document.querySelector(".container");

// Variables
let randomNumber;
let attempts;

// Initialize game
function startGame() {
//   randomNumber = Math.floor(Math.random() * 100) + 1; 
    randomNumber =  26
  attempts = 0;
  input.value = "";
  container.style.backgroundColor = ""; 
  input.disabled = false;
  guessBtn.disabled = false;
  console.log("Secret Number (for testing):", randomNumber);
}

// Check guess
function checkGuess() {
  const guess = parseInt(input.value);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert("Please enter a number between 1 and 100");
    return;
  }

  attempts++;

  if (guess === randomNumber) {
    container.style.backgroundColor = "lightgreen";
    alert(`Correct! You guessed it in ${attempts} tries.`);
    input.disabled = true;
    guessBtn.disabled = true;
  } else if (attempts >= 10) {
    container.style.backgroundColor = "lightcoral";
    alert(`Game Over! The number was ${randomNumber}.`);
    input.disabled = true;
    guessBtn.disabled = true;
  } else if (guess < randomNumber) {
    alert(`Too low! Attempts: ${attempts}/10`);
  } else {
    alert(`Too high! Attempts: ${attempts}/10`);
  }

  input.value = "";
}

// Event listeners
guessBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", startGame);

// Start first game
startGame();

