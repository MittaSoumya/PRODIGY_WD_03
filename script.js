let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

function play(cell, index) {
    if (board[index] === "" && !gameOver) {
        board[index] = currentPlayer;
        cell.innerText = currentPlayer;

        if (checkWinner()) {
            document.getElementById("status").innerText = currentPlayer + " Wins!";
            gameOver = true;
            return;
        }

        if (!board.includes("")) {
            document.getElementById("status").innerText = "Draw!";
            gameOver = true;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        document.getElementById("status").innerText = "Player " + currentPlayer + " Turn";
    }
}

function checkWinner() {
    let winPatterns = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // columns
        [0,4,8],[2,4,6]          // diagonals
    ];

    return winPatterns.some(pattern => {
        let [a,b,c] = pattern;
        return board[a] &&
               board[a] === board[b] &&
               board[a] === board[c];
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    document.querySelectorAll(".cell").forEach(cell => cell.innerText = "");
    document.getElementById("status").innerText = "Player X Turn";
}
