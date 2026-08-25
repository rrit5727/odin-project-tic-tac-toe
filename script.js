function gameBoard() {
  const slots = 9;
  const board = [];

  for (let i = 0; i < slots; i ++) {
    board.push(cell());
  };

  const getBoard = () => board;

  const dropToken = (position, player) => {

    if (board[position].getValue() !== 0) return;  

    board[position].addToken(player);
  };

  const printBoard = () => {
    const boardWithCellValues = board.map(cell => {
      return cell.getValue();
    });
    console.log(boardWithCellValues);
  };

  return {
    getBoard, 
    dropToken,
    printBoard,
  };
}


function gameController(
  playerOneName = "player One",
  playerTwoName = 'Player Two'
) {

  const board = gameBoard();

  const players = [
    {
      name: playerOneName,
      token: 1
    },
    {
      name: playerTwoName,
      token: 2
    },
  ];
  
  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] 
      ? players[1] 
      : players[0];
  };

  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn`)
  }

  const playRound = (position) => {

    board.dropToken(position, getActivePlayer().token);

    switchPlayerTurn();
    
    printNewRound();
  };

  return {
    playRound,
    getActivePlayer,
  };
}


function cell() {
  let value = 0;

  const addToken = (player) => {
    value = player;
  };
  const getValue = () => value;

  return {
    getValue,
    addToken,
  }
}

const game = gameController();


// function screenController() {

// }