/*-------------------- Factory Function ----------------------*/
const player = (name, marker) => {
    return { name, marker };
};

/*-------------------- Module GameBoard ----------------------*/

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
