const words = ["APPLE", "BALL", "CAT", "DOG", "FISH", "LION", "BOOK", "GAME", "CODE", "JAVA", "HTML", "CSS", "JUMP", "TREE", "MOON", "STAR", "SKY", "BIRD"];
const container = document.getElementById("game-container");
const scoreboard = document.getElementById("scoreboard");
const startBtn = document.getElementById("start-btn");
const gameOverDiv = document.getElementById("game-over");
const finalScore = document.getElementById("final-score");
const wordInput = document.getElementById("word-input");

let score = 0;
let lives = 3;
let gameInterval;
let bubbleSpeed = 6000; // ms for bubble animation

function updateScoreboard() {
    scoreboard.textContent = `Score: ${score} | Lives: ${lives}`;
}

function createBubble() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    const word = words[Math.floor(Math.random() * words.length)];
    bubble.textContent = word;
    
    const posX = Math.random() * (window.innerWidth - 100);
    bubble.style.left = `${posX}px`;
    bubble.style.animationDuration = `${bubbleSpeed/1000}s`;

    // Remove bubble when it goes out of screen
    bubble.addEventListener("animationend", () => {
        if (container.contains(bubble)) {
            lives--;
            updateScoreboard();
            bubble.remove();
            if (lives <= 0) endGame();
        }
    });

    container.appendChild(bubble);
}

function checkWord(typedWord) {
    typedWord = typedWord.trim().toUpperCase();
    let popped = false;
    const bubbles = document.querySelectorAll(".bubble");

    bubbles.forEach(bubble => {
        if (bubble.textContent === typedWord) {
            score++;
            updateScoreboard();
            bubble.remove();
            popped = true;
        }
    });

    return popped;
}

function startGame() {
    score = 0;
    lives = 3;
    bubbleSpeed = 6000;
    updateScoreboard();
    startBtn.style.display = "none";
    wordInput.disabled = false;
    wordInput.focus();

    gameInterval = setInterval(() => {
        createBubble();
        if (score % 5 === 0 && score !== 0) {
            bubbleSpeed = Math.max(2000, bubbleSpeed - 500); // Increase speed
        }
    }, 1500);
}

function endGame() {
    clearInterval(gameInterval);
    wordInput.disabled = true;
    finalScore.textContent = score;
    gameOverDiv.style.display = "block";
}

// Listen for space key to check word and move to next
wordInput.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        e.preventDefault(); // Prevent space from typing in input
        const typedWord = wordInput.value;
        checkWord(typedWord);
        wordInput.value = ""; // Clear input for next word
    }
});

startBtn.addEventListener("click", startGame);
