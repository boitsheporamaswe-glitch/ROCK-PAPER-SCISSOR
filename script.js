const scores= {Won:0, Lost:0, Draw:0};
const hands = {
    rock: "https://tse1.explicit.bing.net/th/id/OIP.kzC7R_PnOz-b_AASvEEFbAHaE7?r=0&cb=thfvnextfalcon2&pid=ImgDet&w=191&h=127&c=7&o=7&rm=3",
    paper: "https://tse1.explicit.bing.net/th/id/OIP.-HoLf98F3NZTfxMewNKvuwHaFS?r=0&cb=thfvnextfalcon2&pid=ImgDet&w=191&h=136&c=7&o=7&rm=3",
    scissor:"https://media.gettyimages.com/id/539880842/video/hand-of-woman-making-sign-against-black-background-real-time-4k.jpg?s=640x640&k=20&c=rlACJsiGWGt5SIk8_QhmrIK1gWCokyJwZEhZGm3OTq4=",
};

const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");
const drawSound = document.getElementById("drawSound");


const gameContainer = document.querySelector(".game-container");

function playWinEffects() {
    winSound.currentTime = 0;
    winSound.play();
}

function playLoseEffect() {
    loseSound.currentTime = 0;
    loseSound.play();
    
}

function playDrawEffects() {
    drawSound.currentTime = 0;
    drawSound.play(); 
    
}

const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "orange",
    "cyan",
    "pink",
];

setInterval(() => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    gameContainer.style.boxShadow = `0 0 30px ${randomColor}`;
}, 1000);

function play(choice) {
    const selectionScreen = document.getElementById('selection-screen');
    const resultScreen = document.getElementById('result-screen');
    const pHand = document.getElementById('player-hand');
    const cHand = document.getElementById('computer-hand');
    const restText= document.getElementById('result-text');

    selectionScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');


    pHand.src = hands.rock;
    cHand.src = hands.rock;
    restText.innerText = "WAITING...";

    pHand.classList.add('shaking-p');
    cHand.classList.add('shaking-c');

    setTimeout(() => {
        pHand.classList.remove('shaking-p');
        cHand.classList.remove('shaking-c');

        const keys = Object.keys(hands);
        const compChoice = keys[Math.floor(Math.random() * 3)];

        pHand.src = hands[choice];
        cHand.src = hands[compChoice];

        if (choice === compChoice) {
            restText.innerHTML = "IT'S A DRAW";
            restText.style.color = "var(--accent)";
            scores.Draw++;
            
            drawSound.currentTime = 0;
            drawSound.play();

            
            playDrawEffects();

        } else if (
            (choice === 'rock' && compChoice === 'scissor') ||
            (choice === 'paper' && compChoice === 'rock') ||
            (choice === 'scissor' && compChoice === 'paper')
        ) {
            restText.innerText = "YOU WIN";
            restText.style.color = '#4affbb';
            scores.Won++;
            
            winSound.currentTime = 0;
            winSound.play();

            playWinEffects();

        } else {
            restText.innerHTML = "YOU LOSE";
            restText.style.color = '#ff5e5e';
            scores.Lost++;
            
            loseSound.currentTime = 0;
            loseSound.play();

            
            playLoseEffect();
        }

        document.getElementById('win-court').innerText = scores.Won;
        document.getElementById('lost-court').innerText = scores.Lost;
        document.getElementById('draw-court').innerText = scores.Draw;

    }, 1200);

}


function reset () {
    document.getElementById('selection-screen').
    classList.remove('hidden');
    document.getElementById('result-screen').classList.add('hidden');
}
