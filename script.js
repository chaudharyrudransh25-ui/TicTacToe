let turn = "X", gameOver = false;
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

function play(i) {
  if (cells[i].innerText || gameOver) return;
  cells[i].innerText = turn;

  if (checkWin()) {
    statusText.innerText = `Player ${turn} Wins!`;
    gameOver = true;
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

  } else if ([...cells].every(c => c.innerText)) {
    statusText.innerText = "It's a Draw!";
    gameOver = true;
  } else {
    turn = turn === "X" ? "O" : "X";
    statusText.innerText = `Player ${turn}'s Turn`;
  }
}

function checkWin() {
  const b = [...cells].map(c => c.innerText);
  const w = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  return w.some(([x,y,z]) => b[x] && b[x] === b[y] && b[x] === b[z]);
}

function reset() {
  cells.forEach(c => c.innerText = "");
  turn = "X";
  gameOver = false;
  statusText.innerText = "Player X's Turn";
}