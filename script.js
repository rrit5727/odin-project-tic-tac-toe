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
    getBoard: board.getBoard
  }
}

function ScreenController() {
  const game = gameController();
  const playerTurnDiv = document.querySelector("turn");
  const boardDiv = document.querySelector("board");

  const updateScreen = () =>  {
    boardDiv.textContent = "";

    const board = game.getBoard();

    board.forEach((cell, index) => {
      const cellButton = document.createElement("button");
      cellButton.classList.add("cell");
      cellButton.dataset.cell = index;
      
      cellButton.textContent = cell.getValue();
      boardDiv.appendChild(cellButton);
    });
  };

  const clickHandlerBoard = (e) => {
    const selectedCell = e.target.dataset.cell;

    if(!selectedCell) return;

    game.playRound(selectedCell);
    updateScreen();
  };

  boardDiv.addEventListener("click", clickHandlerBoard);

  updateScreen();
};

ScreenController();