let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "Player";
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!";
document.getElementById("playerLabel").textContent = playerName;

// IF YOU WANT PLAYER NAME STYLED THEN CHANGE THIS 

let playerWins = 0;
let computerWins = 0;

// fucntion that plays the game 
function playRound(playerChoice) {

    document.body.classList.add(
    "bea-started",
    "clairo-started",
    "pink-started"
);


document.body.classList.add("bea-started");


    console.log("Player picked: " + playerChoice);
    // GET THE COMPUTERS CHOICE 
    

    // You multiply Math.random by the range that you want + makes random number chosen number
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice;

    if (randomNumber === 0){
        computerChoice = "bea";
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
    
}

const winner = "tie";

if (playerChoice === computerChoice) {
 2       console.log("It's a tie!");
 3   } else if (playerChoice === "bea" && computerChoice === "clairo") {
 4       console.log("Player wins!");
 5   } else if (playerChoice === "clairo" && computerChoice === "bea") {
 6       console.log("Computer wins!");
 7   } else if (playerChoice === "clairo" && computerChoice === "pink") {
        console.log("Player wins!");
    } else if (playerChoice === "pink" && computerChoice === "clairo") {
        console.log("Computer wins!");
    }





