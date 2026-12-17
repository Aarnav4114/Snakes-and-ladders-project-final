const boardEl = document.getElementById("board");

const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const howModal = document.getElementById("howModal");

const dieEl = document.getElementById("die");
const rollBtn = document.getElementById("rollBtn");
const diceResult = document.getElementById("diceResult");

const turnName = document.getElementById("turnName");
const turnDot = document.getElementById("turnDot");
const turnHint = document.getElementById("turnHint");

const p1Position = document.getElementById("p1Position");
const p2Position = document.getElementById("p2Position");

const toast = document.getElementById("toast");

const snakes = {
    17: 7,
    54: 34,
    62: 19,
    64: 60,
    87: 24,
    93: 73,
    95: 75,
    98: 79
};

const ladders = {
    4: 14,
    9: 31,
    20: 38,
    28: 84,
    40: 59,
    51: 67,
    63: 81,
    71: 91
};

const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

let positions = [0, 0];
let currentPlayer = 0;
let busy = false;
let soundOn = true;
let toastTimer;


// CREATE BOARD

function boardOrder() {
    const order = [];

    for (let row = 9; row >= 0; row--) {
        const nums = Array.from(
            { length: 10 },
            (_, i) => row * 10 + i + 1
        );

        if ((9 - row) % 2 === 1) {
            nums.reverse();
        }

        order.push(...nums);
    }

    return order;
}


// DISPLAY BOARD

function renderBoard() {
    boardEl.innerHTML = "";

    boardOrder().forEach(number => {
        const cell = document.createElement("div");
        cell.className = "cell";

        if (snakes[number] || ladders[number]) {
            cell.classList.add("special");
        }

        const num = document.createElement("span");
        num.className = "cell-number";
        num.textContent = number;

        cell.appendChild(num);

        if (ladders[number]) {
            cell.title = `Ladder up to ${ladders[number]}`;
        }

        if (snakes[number]) {
            cell.title = `Snake down to ${snakes[number]}`;
        }

        const markers = document.createElement("span");
        markers.className = "markers";

        positions.forEach((pos, player) => {
            if (pos === number) {
                const token = document.createElement("i");

                token.className =
                    `token ${player === 0 ? "one" : "two"}`;

                markers.appendChild(token);
            }
        });

        cell.appendChild(markers);
        boardEl.appendChild(cell);
    });
}


// UPDATE PLAYER INFORMATION

function updateStatus() {
    p1Position.textContent =
        positions[0] ? positions[0] : "START";

    p2Position.textContent =
        positions[1] ? positions[1] : "START";

    turnName.textContent = `PLAYER ${currentPlayer + 1}`;

    turnDot.className =
        `player-dot ${currentPlayer === 0 ? "" : "p2"}`;

    turnHint.textContent =
        `Player ${currentPlayer + 1}, it's your turn.`;

    renderBoard();
}


// POPUP MESSAGE

function showToast(message) {
    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 2300);
}


// START GAME

function startGame() {
    homeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    howModal.classList.add("hidden");

    resetGame();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// RESET GAME

function resetGame() {
    positions = [0, 0];
    currentPlayer = 0;
    busy = false;

    rollBtn.disabled = false;

    dieEl.textContent = "⚄";
    diceResult.textContent = "Ready when you are!";

    updateStatus();
}


// ROLL DICE

function rollDice() {
    if (busy) return;

    busy = true;
    rollBtn.disabled = true;

    let ticks = 0;

    const finalRoll = Math.floor(Math.random() * 6) + 1;

    const animation = setInterval(() => {
        dieEl.textContent =
            diceFaces[Math.floor(Math.random() * 6)];

        ticks++;

        if (ticks >= 9) {
            clearInterval(animation);
            finishMove(finalRoll);
        }
    }, 75);
}


// MOVE PLAYER

function finishMove(roll) {
    dieEl.textContent = diceFaces[roll - 1];

    diceResult.textContent = `You rolled a ${roll}!`;

    let next = positions[currentPlayer] + roll;

    if (next > 100) {
        showToast("You need an exact roll to reach 100!");
        endTurn();
        return;
    }

    positions[currentPlayer] = next;

    renderBoard();

    setTimeout(() => {

        // LADDER CHECK

        if (ladders[next]) {
            positions[currentPlayer] = ladders[next];

            showToast(
                `✨ Ladder! Climb from ${next} to ${ladders[next]}.`
            );
        }

        // SNAKE CHECK

        else if (snakes[next]) {
            positions[currentPlayer] = snakes[next];

            showToast(
                `🐍 Snake! Slide from ${next} to ${snakes[next]}.`
            );
        }

        renderBoard();

        // WINNER CHECK

        if (positions[currentPlayer] === 100) {

            turnName.textContent =
                `PLAYER ${currentPlayer + 1} WINS!`;

            turnHint.textContent =
                "Champion of the board!";

            diceResult.textContent = "🎉 YOU DID IT!";

            showToast(
                `🏆 PLAYER ${currentPlayer + 1} WINS THE GAME!`
            );

            busy = false;
            rollBtn.disabled = true;

            return;
        }

        endTurn();

    }, 450);
}


// CHANGE TURN

function endTurn() {
    currentPlayer = 1 - currentPlayer;

    updateStatus();

    busy = false;
    rollBtn.disabled = false;
}


// BUTTON EVENTS

document.getElementById("startBtn")
    .addEventListener("click", startGame);

document.getElementById("modalStart")
    .addEventListener("click", startGame);

document.getElementById("homeBtn")
    .addEventListener("click", () => {
        gameScreen.classList.add("hidden");
        homeScreen.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

document.getElementById("howBtn")
    .addEventListener("click", () => {
        howModal.classList.remove("hidden");
    });

document.getElementById("closeHow")
    .addEventListener("click", () => {
        howModal.classList.add("hidden");
    });

howModal.addEventListener("click", event => {
    if (event.target === howModal) {
        howModal.classList.add("hidden");
    }
});

rollBtn.addEventListener("click", rollDice);

document.getElementById("resetBtn")
    .addEventListener("click", () => {
        resetGame();
        showToast("New game started. Good luck!");
    });


// SOUND BUTTON

document.getElementById("soundBtn")
    .addEventListener("click", () => {

        soundOn = !soundOn;

        document.getElementById("soundText").textContent =
            soundOn ? "SOUND ON" : "SOUND OFF";

        showToast(
            soundOn ? "Sound setting: ON" : "Sound setting: OFF"
        );
    });


// INITIALIZE

renderBoard();
