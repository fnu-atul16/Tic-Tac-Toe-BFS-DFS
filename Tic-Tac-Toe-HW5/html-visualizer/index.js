/* BFS explores states by depth using a queue, whereas DFS explores a branch
   before backtracking using a stack. Both eventually visit all reachable states.
   The visited Set avoids counting identical boards more than once. Each entry
   is a string representing the nine cells, with a dash for each empty cell. */
class GameState {
  constructor() { this.reset(); }
  reset() {
    this.count = 0;
    this.board = [['','',''],['','',''],['','','']];
    this.whichPlayer = 'X';
    this.history = [];
  }
  makeMove(row, col) {
    if (!Number.isInteger(row) || !Number.isInteger(col) || row < 0 || row > 2 || col < 0 || col > 2 || this.board[row][col] !== '' || this.checkWinner() || this.count === 9) return false;
    this.history.push({row, col, player: this.whichPlayer});
    this.board[row][col] = this.whichPlayer;
    this.count++;
    this.whichPlayer = this.whichPlayer === 'X' ? 'O' : 'X';
    return true;
  }
  getWinningLine() {
    const b = this.board.flat();
    return winningLines.find(([a,c,d]) => b[a] && b[a] === b[c] && b[c] === b[d]) || null;
  }
  checkWinner() {
    const line = this.getWinningLine();
    return line ? this.board.flat()[line[0]] : null;
  }
  undo() {
    const move = this.history.pop();
    if (!move) return false;
    this.board[move.row][move.col] = '';
    this.whichPlayer = move.player;
    this.count--;
    return true;
  }
  getCurrentPlayer() { return this.whichPlayer; }
  getBoard() { return this.board; }
  getCount() { return this.count; }
}
let data = null;
let gameOver = false;
let creditedOutcome = null;
const scores = {X: 0, O: 0, Draw: 0};
const statusLine = document.getElementById('status');
const searchResult = document.getElementById('search-result');
const htmlboard = document.querySelector('.board');
const cells = Array.from(htmlboard.querySelectorAll('[data-row]'));
function renderScores() {
  for (const key of Object.keys(scores)) document.getElementById('score-' + key).textContent = scores[key];
}
function render() {
  const line = data.getWinningLine() || [];
  cells.forEach((cell, i) => {
    cell.textContent = data.getBoard()[Math.floor(i / 3)][i % 3];
    cell.classList.toggle('winning', line.includes(i));
    cell.setAttribute('aria-label', `Row ${Math.floor(i / 3)+1}, column ${i%3+1}: ${cell.textContent || 'empty'}`);
  });
  const winner = data.checkWinner();
  const outcome = winner || (data.getCount() === 9 ? 'Draw' : null);
  gameOver = outcome !== null;
  if (outcome && !creditedOutcome) { scores[outcome]++; creditedOutcome = outcome; }
  statusLine.textContent = winner ? winner + ' wins' : gameOver ? 'Draw' : 'Turn: ' + data.getCurrentPlayer();
  renderScores();
  searchResult.textContent = '';
}
function startmyGame() {
  if (data === null) data = new GameState();
  else data.reset();
  gameOver = false;
  creditedOutcome = null;
  render();
}
document.querySelector('.strbtn').addEventListener('click', startmyGame);
document.querySelector('.restartbtn').addEventListener('click', startmyGame);
htmlboard.addEventListener('click', function(e) {
  if (!data || gameOver) return;
  const cell = e.target.closest('[data-row]');
  if (!cell || !htmlboard.contains(cell)) return;
  const player = data.getCurrentPlayer();
  if (data.makeMove(Number(cell.dataset.row), Number(cell.dataset.col))) {
    cell.textContent = player;
    render();
  }
});
document.getElementById('undo').addEventListener('click', function() {
  if (!data || !data.undo()) return;
  if (creditedOutcome) { scores[creditedOutcome]--; creditedOutcome = null; }
  render();
});
document.getElementById('reset-scores').addEventListener('click', function() {
  scores.X = scores.O = scores.Draw = 0;
  // Discard the score credit so undo cannot subtract a score that was reset.
  creditedOutcome = null;
  renderScores();
});
function runSearch(name, search) {
  if (!data) { searchResult.textContent = 'Press Start first.'; return; }
  searchResult.textContent = `${name} visited ${search(toSearchBoard(data.getBoard()))} states`;
}
document.getElementById('bfs').addEventListener('click', () => runSearch('BFS', bfs));
document.getElementById('dfs').addEventListener('click', () => runSearch('DFS', dfs));
