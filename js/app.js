/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top-left to bottom-right
  [2, 4, 6]  // diagonal top-right to bottom-left
];

const resetBtnEl = document.getElementById('reset');
console.log(resetBtnEl);

/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr'); // 9 squares
const messageEl = document.getElementById('message'); // game status display

console.log(squareEls);
console.log(messageEl);


/*-------------------------------- Functions --------------------------------*/


function init() {
  console.log('Game initialized'); // confirmation check

  board = ['', '', '', '', '', '', '', '', '']; // 9 empty squares
  turn = 'X';       // X goes first
  winner = false;   // no winner yet
  tie = false;      // game not tied yet

  render();         // render the board 
}

function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  board.forEach((value, idx) => {
    squareEls[idx].textContent = value; // display 'X', 'O', or ''
  });
}

// updateMessage function
function updateMessage() {
  if (!winner && !tie) {
    messageEl.textContent = `Turn: ${turn}`; // game in progress
  } else if (!winner && tie) {
    messageEl.textContent = "It's a tie!";
  } else {
    messageEl.textContent = `Congratulations ${turn}! You won!`;
  }
}
function placePiece(index) {
  board[index] = turn;          // mark the board with current turn
  console.log(board);
}



function checkForWinner() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo; 

    // check if all three squares are equal and not empty
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = true;
      console.log('Winner detected:', turn); 
      return; 
    }
  }
}
function checkForTie() {
  if (winner) return; // if there's a winner, no tie possible

  // if no empty strings remain, it's a tie
  if (!board.includes('')) {
    tie = true;
    console.log('Tie detected:', tie); 
  }
}

function switchPlayerTurn() {
  if (winner) return; // don't switch if the game has been won

  turn = turn === 'X' ? 'O' : 'X';
  console.log('Next turn:', turn); 
}

// handleClick function
function handleClick(evt) {
  const squareIndex = parseInt(evt.target.id); // get the index from id

  // if the square is already filled or the game has a winner, do nothing
  if (board[squareIndex] || winner) return;

  placePiece(squareIndex); 
  checkForWinner();
  checkForTie();
 switchPlayerTurn();

  render();
}



/*----------------------------- Event Listeners -----------------------------*/
init();

squareEls.forEach(square => {
  square.addEventListener('click', handleClick);
});

resetBtnEl.addEventListener('click', init);