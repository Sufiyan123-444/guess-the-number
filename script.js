let randomNumber;
let attempts;
let isPlaying;

const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const resetButton = document.getElementById('resetButton');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');

function startGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    isPlaying = true;
    message.textContent = '';
    attemptsDisplay.textContent = '';
    guessInput.value = '';
    guessInput.disabled = false;
    guessButton.disabled = false;
    guessInput.focus();
}

function checkGuess() {
    if (!isPlaying) return;
    
    const userGuess = parseInt(guessInput.value);
    
    if (!userGuess || userGuess < 1 || userGuess > 100) {
        message.textContent = 'umm... needs to be between 1 and 100';
        message.className = 'message wrong';
        return;
    }
    
    attempts++;
    
    if (userGuess === randomNumber) {
        message.textContent = attempts === 1 ? 
            `WOW! first try!! you got lucky` : 
            attempts < 5 ? 
            `nice! got it in ${attempts} tries` : 
            attempts < 10 ? 
            `finally! took you ${attempts} tries lol` : 
            `okay ${attempts} tries... that was painful`;
        message.className = 'message win';
        isPlaying = false;
        guessInput.disabled = true;
        guessButton.disabled = true;
    } else if (userGuess < randomNumber) {
        const diff = randomNumber - userGuess;
        message.textContent = diff > 30 ? 'way too low!' : diff > 10 ? 'nope, higher' : 'close! go higher';
        message.className = 'message low';
        attemptsDisplay.textContent = `tries so far: ${attempts}`;
    } else {
        const diff = userGuess - randomNumber;
        message.textContent = diff > 30 ? 'wayyyy too high' : diff > 10 ? 'nope, lower' : 'close! go lower';
        message.className = 'message high';
        attemptsDisplay.textContent = `tries so far: ${attempts}`;
    }
    
    guessInput.value = '';
    guessInput.focus();
}

guessButton.addEventListener('click', checkGuess);
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkGuess();
});
resetButton.addEventListener('click', startGame);

startGame();
