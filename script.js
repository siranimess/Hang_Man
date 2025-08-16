// Get reference to HTML elements
let container = document.querySelector(".container");
let keyboardBox = container.querySelector(".keyboard-box");
let wordSpotlight = container.querySelector(".guess-word .wordSpotlight");
let wrongGuessTxt = container.querySelector(".wrong-guess");
let maxWrongTxt = container.querySelector(".max-wrong");
let resultBox = container.querySelector(".result-box");
let gameBox = container.querySelector(".game-box");
let message = container.querySelector(".result-box .message");
let result_box_answer = container.querySelector(".result-box .result-answer");
let resetBtn = container.querySelector(".reset-btn");
let newGameBtn = container.querySelector(".result-box .new-game-btn");

// Defining a possible list of fruits
const fruits = [
    'BANANA',
    'APPLE',
    'ORANGE',
    'MANGO',
    'GRAPES',
    'PINEAPPLE',
    'PAPAYA',
    'WATERMELON',
    'STRAWBERRY',
    'POMEGRANATE',
]

// Initializing the game variables
let answer = ""; // The randomly choosen word
let wordStatus = null; // The current status of the word
let guessed = []; // The letters that have been guessed
let wrongGuess = 0; // The current number of incorrect guesses
let maxWrong = 6; // The maximum number of incorect guesses
// Generating keys
let generateButtons =() =>{
    // Create a string of HTML buttons for each letter of the alphabet
    let buttonWord = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('').map(letter =>
        `<button
        class="keyboard-btn"
        id="`+letter+`"
        onclick = "Guess('`+ letter +`')">
        `+letter+`
        </button>`
    ).join('');

    keyboardBox.innerHTML = buttonWord;
    maxWrongTxt.innerHTML = maxWrong;
}

// Generating a random word from the list
let generateRandomWord = ()=>{
    answer = fruits[Math.floor(Math.random()*fruits.length)];
}

// Updating the word guess display
let wordGuess = () =>{
    // Create a string of the current word StaticRange, with guessed letters reaveled
    wordStatus = answer.split('').map(letter => (guessed.indexOf(letter) >= 0 ? letter : "_")).join('');

    wordSpotlight.innerHTML = wordStatus;
}

// Handling a player's guess
let Guess = (choosenLetter) =>{
    // Adding the guessed letter to the list of guesses letters
    guessed.indexOf(choosenLetter) === -1 ? guessed.push(choosenLetter) : null;
    
    // Disabling the guessed letter's button and change it's appearence
    document.getElementById(choosenLetter).setAttribute('disabled', true);
    document.getElementById(choosenLetter).style.backgroundColor = "#F5F5F5";
    document.getElementById(choosenLetter).style.border = "1px solid #808080";
    document.getElementById(choosenLetter).style.color = "#808080";

    // Check if the guess is correct or incorrect
    if (answer.indexOf(choosenLetter) >= 0){
        wordGuess();
        gameWon();
    } else if (answer.indexOf(choosenLetter) === -1){
        wrongGuess++;
        updateWrongGuess();
        hangmanUpdate();
        gameLost();
    }
}

// Updating the display of wrong guesses
let updateWrongGuess = () => {
    wrongGuessTxt.innerHTML = wrongGuess;
}

let hangmanUpdate = () =>{
    switch (wrongGuess){
        case 1:
            document.querySelector(".face").style.display = "block";
            break;
        case 2:
            document.querySelector(".stomach").style.display = "block";
            break;
        case 3:
            document.querySelector(".hand-one").style.display = "block";
            break;
        case 4:
            document.querySelector(".hand-two").style.display = "block";
            break;
        case 5:
            document.querySelector("#leg-one").style.display = "block";
            break;
        case 6:
            document.querySelector("#leg-two").style.display = "block";
            break;
    }
}

// Checking if the player has won the game
let gameWon = () =>{
    if (wordStatus === answer){
        resultBox.style.display = "block";
        gameBox.style.display = "none";
        //message.innerHTML = "You Win!"
        //message.style.color = "#adff2f";
        result_box_answer.innerHTML = answer;
    }
}

// Checking if the player has lost the game
let gameLost = () =>{
    if(wrongGuess === maxWrong){
        resultBox.style.display = "block";
        gameBox.style.display = "none";
        message.innerHTML = "You Lose!"
        message.style.color = "#f08080";
        result_box_answer.innerHTML = answer;
    }
}

// Reset the game stats
let resetGame = () =>{
    // Resetting game variable
    wrongGuess = 0;
    guessed = [];
    generateRandomWord();
    wordGuess();
    updateWrongGuess();
    hangmanUpdate();
    generateButtons();

    // Hiding hangman graphics elements
    document.querySelector(".face").style.display = "none";
    document.querySelector(".stomach").style.display = "none";
    document.querySelector(".hand-one").style.display = "none";
    document.querySelector(".hand-two").style.display = "none";
    document.querySelector("#leg-one").style.display = "none";
    document.querySelector("#leg-two").style.display = "none";
}

// Starting a new game
let newGame = () => {
    // Hiding the result box and show the game box
    resultBox.style.display = "none";
    gameBox.style.display = "block";
    resetGame();
}

// Adding event listener to the reset btn and new game button
resetBtn.addEventListener("click", resetGame)
newGameBtn.addEventListener("click", newGame)

generateButtons();
generateRandomWord();
wordGuess();