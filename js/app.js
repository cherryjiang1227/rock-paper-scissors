const choices = ["rock", "paper", "scissors"];
let playerChoice, computerChoice, msg;
const resultDisplay = document.getElementById("result"); 

document.getElementById("rock").addEventListener("click", play);
document.getElementById("paper").addEventListener("click", play);
document.getElementById("scissors").addEventListener("click", play);

function play(event) {
  playerChoice = event.currentTarget.id; 
  getComputerChoice();
  compare();
  render();
}

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  computerChoice = choices[randomIndex];
}

function compare() {
  if (playerChoice === computerChoice) {
    msg = 'You tied!'
  } else if (playerChoice === choices[0] && computerChoice === choices[2]) {
    msg = "Congrats! You win!"
  } else if (playerChoice === choices[1] && computerChoice === choices[0]) {
    msg = "Congrats! You win!"
  } else if (playerChoice === choices[2] && computerChoice === choices[1]) {
    msg = "Congrats! You win!"
  } else {
    msg = "You lose! Try again?"
  }
}

function render() {
  resultDisplay.textContent = `You chose ${playerChoice} and the computer chose ${computerChoice}. ${msg}`;
}
