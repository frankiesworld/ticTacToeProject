/*-------------------- Factory Function ----------------------*/
const createPlayer = (name, marker) => {
    return { name, marker };
};

/*-------------------- Module GameBoard State ----------------------*/

const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;
    
    const setMark = (position, marker) => {
        if (board[position] === "") {
            board[position] = marker;
            return true;
        }
        return false;
    };

    const reset = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    return { getBoard, setMark, reset };
})();

/*-------------------- Module Control: turn, result, gameFlow ----------------------*/

const GameController = (() => {
    const players = [
        createPlayer("Player 1", "X"),
        createPlayer("Player 2", "O")
    ];

    let currentPlayer = players[0];
    let gameOver = false;

    const switchTurns = () => {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    };

    const getCurrentPlayer = () => currentPlayer;

    const checkWin = () => {
        const winningCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], 
            [0, 3, 6], [1, 4, 7], [2, 5, 8], 
            [0, 4, 8], [2, 4, 6]
        ];
        const currentBoard = Gameboard.getBoard();

        return winningCombos.some((combo) => 
            combo.every((position) => currentBoard[position] === currentPlayer.marker)
       );
    };

    const checkTie = () => {
        return Gameboard.getBoard().every((cell) => cell !== "");

    };

    const playRound = (position) => {
        if (gameOver)
            return "Winner has been crowned! Restart";

        const playerMove = Gameboard.setMark(position, currentPlayer.marker);
        if (!playerMove)
            return "Choose another spot";


        if (checkWin()) {
            gameOver = true; 
            return `${currentPlayer.marker} wins!`;
        }

        if (checkTie()) {
            gameOver = true; 
            return `It's a tie!`;
        }

        switchTurns();
        return `${currentPlayer.name}'s turn (${currentPlayer.marker})`;
    };

    const restart = () => {
        Gameboard.reset();
        currentPlayer = players[0];
        gameOver = false;
    };

    return { playRound, getCurrentPlayer, restart };

})();


/*-------------------- Module DOM DISPLAY ----------------------*/


const DisplayController = (() => {
    const cells = document.querySelectorAll('.cell');
    const status = document.getElementById('status');
    const restartButton = document.getElementById('restart');

    const render = () => {
       cells.forEach((cell, position) => {
            cell.textContent = Gameboard.getBoard()[position];
        });
    };

    cells.forEach((cell) => {
        cell.addEventListener('click', () => {
            const position = Number(cell.dataset.index);
            const message = GameController.playRound(position);
            status.textContent = message;
            render();
        });
    });

    restartButton.addEventListener('click', () => {
        GameController.restart();
        status.textContent = `${GameController.getCurrentPlayer().name}'s turn`;
        render();
    });

    return { render };

})();