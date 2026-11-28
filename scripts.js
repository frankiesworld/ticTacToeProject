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

    const setPlayerNames = (player1, player2) => {
        players[0].name = player1;
        players[1].name = player2;
    };




    let currentPlayer = players[0];
    let gameOver = true; // Game starts in a non-active state until players are set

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
            return "Press start to Play!";

        const playerMove = Gameboard.setMark(position, currentPlayer.marker);
        if (!playerMove)
            return "Choose another spot";


        if (checkWin()) {
            gameOver = true; 
            return `${currentPlayer.name} wins!`;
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

    return { setPlayerNames, playRound, getCurrentPlayer, restart };

})();


/*-------------------- Module DOM DISPLAY ----------------------*/


const DisplayController = (() => {
    const cells = document.querySelectorAll('.cell');
    const status = document.getElementById('status');
    const restartButton = document.getElementById('restart');
    const playerName1 = document.getElementById('playerName1');
    const playerName2 = document.getElementById('playerName2');
    const startButton = document.getElementById('startGame');

    startButton.addEventListener('click', () => {
        const name1 = playerName1.value.trim() || "Player 1";
        const name2 = playerName2.value.trim() || "Player 2";


        GameController.setPlayerNames(name1, name2);

        GameController.restart(); // Start the game

        status.textContent = `${GameController.getCurrentPlayer().name}'s turn (${GameController.getCurrentPlayer().marker})`;

        render(); // Render the initial empty board
    });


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
        status.textContent = `${GameController.getCurrentPlayer().name}'s turn (${GameController.getCurrentPlayer().marker})`;
        render();
    });

    return { render };

})();