document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const cells = document.querySelectorAll('[data-cell]');
    const statusText = document.getElementById('statusText');
    const restartButton = document.getElementById('restartButton');

    // --- Game State ---
    let isXTurn = true;
    let gameActive = true;
    let boardState = Array(9).fill(null);

    // --- Winning Combinations ---
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    // --- Functions ---

    const handleCellClick = (e) => {
        const cell = e.target;
        const cellIndex = Array.from(cells).indexOf(cell);

        // If the cell is already taken or the game is over, do nothing
        if (boardState[cellIndex] !== null || !gameActive) {
            return;
        }

        // Place the mark and update the state
        placeMark(cell, cellIndex);

        // Check for a win or draw
        if (checkWin()) {
            endGame(false);
        } else if (isDraw()) {
            endGame(true);
        } else {
            // Switch turns and update the status text
            switchTurn();
        }
    };

    const placeMark = (cell, index) => {
        const currentMark = isXTurn ? 'x' : 'o';
        cell.classList.add(currentMark);
        cell.textContent = currentMark.toUpperCase();
        boardState[index] = currentMark;
    };

    const switchTurn = () => {
        isXTurn = !isXTurn;
        statusText.textContent = `Player ${isXTurn ? "X's" : "O's"} turn`;
    };

    const checkWin = () => {
        const currentMark = isXTurn ? 'x' : 'o';
        return winningCombinations.some(combination => {
            return combination.every(index => {
                return boardState[index] === currentMark;
            });
        });
    };

    const isDraw = () => {
        // A draw happens if every cell is filled and there is no winner
        return boardState.every(cell => cell !== null);
    };

    const endGame = (draw) => {
        if (draw) {
            statusText.textContent = "It's a Draw!";
        } else {
            statusText.textContent = `Player ${isXTurn ? "X" : "O"} Wins!`;
        }
        gameActive = false;
    };

    const restartGame = () => {
        isXTurn = true;
        gameActive = true;
        boardState.fill(null);
        statusText.textContent = "Player X's turn";
        cells.forEach(cell => {
            cell.classList.remove('x', 'o');
            cell.textContent = '';
        });
    };


    // --- Event Listeners ---
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartButton.addEventListener('click', restartGame);

});