import './style.css'
import { createGameBoard } from './components/Board/index.js';
import { createButton } from './components/Button/index.js';

const game = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    isActive: true,
};

const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let boardCells = [];

function initApp() {
    const app = document.getElementById('app');

    const header = document.createElement('header');
    header.className = 'header';

    const title = document.createElement('h1');
    title.className = 'gameTitle';
    title.textContent = 'Крестики Нолики';

    header.appendChild(title);
    app.appendChild(header);

    const boardContainer = document.createElement('div');
    boardContainer.className = 'gameBoardContainer';

    const gameBoard = createGameBoard();
    boardContainer.appendChild(gameBoard);

    boardCells = Array.from(gameBoard.querySelectorAll('.cell'));

    boardCells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });

    app.appendChild(boardContainer);

    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'buttonsContainer';

    const restartBtn = createButton();
    restartBtn.addEventListener('click', restartGame);
    buttonsContainer.appendChild(restartBtn);

    app.appendChild(buttonsContainer);
}

function handleCellClick(index) {
    if (!game.isActive || game.board[index] !== '') {
        return;
    }

    game.board[index] = game.currentPlayer;

    const cell = boardCells[index];
    cell.textContent = game.currentPlayer;
    cell.classList.add(game.currentPlayer.toLowerCase());
    cell.classList.add('occupied');

    checkGameResult();
}

function checkGameResult() {
    for (const combination of wins) {
        const [a, b, c] = combination;
        if (game.board[a] &&
            game.board[a] === game.board[b] &&
            game.board[a] === game.board[c]) {

            game.isActive = false;

            combination.forEach(index => {
                boardCells[index].classList.add('win');
            });

            alert(`Победил игрок ${game.board[a]}!`);
            return;
        }
    }
    if (!game.board.includes('')) {
        game.isActive = false;
        alert('Ничья!');
        return;
    }

    if (game.isActive) {
        game.currentPlayer = game.currentPlayer === 'X' ? 'O' : 'X';
    }
}

function restartGame() {
    game.board = ['', '', '', '', '', '', '', '', ''];
    game.currentPlayer = 'X';
    game.isActive = true;

    boardCells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell';
    });
}

document.addEventListener('DOMContentLoaded', initApp);