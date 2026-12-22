function rollDice() {

    if (gameOver) return;

    rollBtn.disabled = true;

    // Start 3D rolling animation
    dice.classList.remove("stop");
    dice.classList.add("rolling");

    // Generate dice result
    const roll = Math.floor(Math.random() * 6) + 1;

    // Wait for the animation
    setTimeout(() => {

        // Stop animation
        dice.classList.remove("rolling");

        // Show final dice face
        dice.textContent = diceFaces[roll - 1];

        // Landing effect
        dice.classList.add("stop");

        const player = currentPlayer;
        const newPosition = positions[player] + roll;

        if (newPosition > 100) {

            statusText.textContent =
                `Player ${player + 1}: Need exact number to win!`;

            changeTurn();
            return;
        }

        positions[player] = newPosition;

        if (ladders[newPosition]) {

            positions[player] = ladders[newPosition];

            statusText.textContent =
                `🪜 Player ${player + 1} climbed a ladder!`;

        } else if (snakes[newPosition]) {

            positions[player] = snakes[newPosition];

            statusText.textContent =
                `🐍 Player ${player + 1} slid down a snake!`;
        }

        updatePlayers();

        if (positions[player] === 100) {

            statusText.textContent =
                `🏆 PLAYER ${player + 1} WINS!`;

            gameOver = true;
            rollBtn.disabled = true;
            return;
        }

        if (!ladders[newPosition] && !snakes[newPosition]) {

            statusText.textContent =
                `Player ${player + 1} rolled ${roll}!`;
        }

        changeTurn();

    }, 1200);
}
