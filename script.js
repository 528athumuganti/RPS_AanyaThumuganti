let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

// IF YOU WANT PLAYER NAME STYLED THEN CHANGE THIS 

let playerWins = 0;
let computerWins = 0;


// FUNCTION THAT PLAYS THE GAME 
function playRound(playerChoice) {

if (playerWins === 2 || computerWins === 2) {
    return;
}

// REMOVE PREVIOUS BACKGROUND
document.body.classList.remove(
    "bea-started",
    "clairo-started",
    "pink-started"
);

// ADD NEW BACKGROUND
if (playerChoice === "bea") {
    document.body.classList.add("bea-started");

} else if (playerChoice === "clairo") {
    document.body.classList.add("clairo-started");

} else if (playerChoice === "pink") {
    document.body.classList.add("pink-started");
}




    console.log("Player picked: " + playerChoice);
    // GET THE COMPUTERS CHOICE 
    

    // You multiply Math.random by the range that you want + makes random number chosen number
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0){
        computerChoice =  "bea";
    } else if (randomNumber === 1) {
        computerChoice = "clairo";
    } else {
        computerChoice = "pink";
    }

    console.log("Computers choice: " + computerChoice);

    // SHOW CHOICES AS IMAGES ON SCREEN

    document.getElementById("playerImg").src = "images/" + playerChoice + ".png";
    document.getElementById("computerImg").src = "images/" + computerChoice + ".png";
    // CHANGES

    document.body.classList.remove("bea-start", "clairo-start", "pink-start");
    

if (playerChoice === computerChoice) {
    console.log("It's a tie!");
} else if (playerChoice === "bea" && computerChoice === "clairo") {
    console.log("Player wins!");
    playerWins++;
} else if (playerChoice === "clairo" && computerChoice === "bea") {
    console.log("Computer wins!");
    computerWins++;
} else if (playerChoice === "clairo" && computerChoice === "pink") {
    console.log("Player wins!");
    playerWins++;
} else if (playerChoice === "pink" && computerChoice === "clairo") {
    console.log("Computer wins!");
    computerWins++;
} else if (playerChoice === "pink" && computerChoice === "bea") {
    console.log("Player wins!");
    playerWins++;
} else if (playerChoice === "bea" && computerChoice === "pink") {
    console.log("Computer wins!");
    computerWins++;
}

document.getElementById("playerScore").textContent = playerWins;

document.getElementById("computerScore").textContent = computerWins;



// THIS IS TO CHECK IF SOMEONE WON THE SERIES

if (playerWins === 2) {
    document.getElementById("winBanner").classList.remove("d-none");
    document.getElementById("winMessage").textContent = playerName + " wins the series!";

} else if (computerWins === 2) {
    document.getElementById("winBanner").classList.remove("d-none");
    document.getElementById("winMessage").textContent = "Computer wins the series!";
}

document.getElementById("resetBtn").addEventListener("click", function() {

    // THIS ACTUALLY MAKES THE SCORING SHOW UP
    playerWins = 0;
    computerWins = 0;

    // UPDATES SCORES
    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;

    // THIS HIDES THE WINNING BANNER
    document.getElementById("winBanner").classList.add("d-none");

    // RESETS IMAGES
    document.getElementById("playerImg").src = "mystery.png";
    document.getElementById("computerImg").src = "mystery.png";

    // RESETS BACKGROUND 
    document.body.classList.remove(
        "bea-started",
        "clairo-started",
        "pink-started"
    );

    // Reset round message
    document.getElementById("roundResult").textContent = "Pick an artist to start!";
});







// END OF SUPER IMPORTANT FUNCTION
}









