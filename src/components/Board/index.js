
export function createGameBoard() {
    const board = document.createElement('div');
    board.className = 'gameBoard';

    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.id = "" + i;
        board.appendChild(cell);
    }

    return board;
}