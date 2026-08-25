function gameBoard() {
  const slots = 9;
  const board = [];

  for (let i = 0; i < slots; i++) {
    board.push(cell());
  }
  
  const getBoard = () => board;

  const dropToken = (position, player) => {
    if (board[position].getValue() !== 0) return
    
    board[position].addToken(player)
  }

  const printBoard = () => {
    const boardWithValues = board.map(cell => {
      return cell.getValue();
    });
    console.log(boardWithValues);
  }

  return {
    getBoard,
    dropToken,
    printBoard,
  }

};

function cell() {

  let value = 0;

  const getValue = () => value;

  const addToken = (player) => {
    value = player;
  }
  return {
    addToken,
    getValue
  }
}

function gameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {

  const board = gameBoard();

  const players = [
    {
      name: playerOneName,
      value: 1,
    },
    {
      name: playerTwoName,
      value: 2,
    }
  ];

  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0]
      ? players[1]
      : players[0]
  };

  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn`)
  }

  const playRound = (position) => {
    board.dropToken(position, getActivePlayer().value);

    switchPlayerTurn();
    printNewRound();
  }
  
  return {
    playRound,
    getActivePlayer,
  }

}

const game = gameController();