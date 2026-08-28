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
    // console.log(boardWithCellValues);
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
    // console.log(`${getActivePlayer().name}'s turn`)
  }

  let isGameWon = null;

  const checkIfGameIsWon = () => isGameWon;

  const checkWinCondition = (board) => {

    const boardWithCellValues = board.map(cell => {
      return cell.getValue();
    });

    let winConditionArrays = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    winConditionArrays.forEach(array => {
      if (boardWithCellValues[array[0]] === boardWithCellValues[array[1]] 
        && boardWithCellValues[array[0]] === boardWithCellValues[array[2]] 
        && boardWithCellValues[array[0]] !== 0) {
          isGameWon = boardWithCellValues[array[0]];
      };
    });
    
    return isGameWon;

  }

  const playRound = (position) => {

    board.dropToken(position, getActivePlayer().token);

    isGameWon = checkWinCondition(board.getBoard());


    if (isGameWon) {
      return isGameWon;
    }

    switchPlayerTurn();
    
    printNewRound();
  };

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    checkIfGameIsWon,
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

function ScreenController() {
  const game = gameController();
  const playerTurnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");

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

    if(game.checkIfGameIsWon()) {
      playerTurnDiv.textContent = `Player ${game.checkIfGameIsWon()} wins!`
    }
  };

  const clickHandlerBoard = (e) => {
    const selectedCell = e.target.dataset.cell;

    if(!selectedCell || game.checkIfGameIsWon()) return;

    game.playRound(selectedCell);
    updateScreen();
  };

  boardDiv.addEventListener("click", clickHandlerBoard);

  updateScreen();
};

ScreenController();