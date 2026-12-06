/* BFS visits states level by level using a FIFO queue, while DFS follows
   one branch deeply using a LIFO stack. Both explore the same reachable states.
   The visited Set prevents repeated processing of boards reached by different
   move sequences. It stores a string key of all nine cells, including blanks. */
const winningLines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function toSearchBoard(board2D) {
  return board2D.flat().map(cell => cell === '' ? null : cell.toLowerCase());
}
function boardKey(board) { return board.map(cell => cell ?? '-').join(''); }
function searchWinner(board) {
  for (const [a,b,c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) return board[a];
  }
  return null;
}
function nextBoards(board) {
  if (searchWinner(board) || !board.includes(null)) return [];
  const x = board.filter(cell => cell === 'x').length;
  const o = board.filter(cell => cell === 'o').length;
  const player = x === o ? 'x' : 'o';
  const children = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) {
      const copy = board.slice();
      copy[i] = player;
      children.push(copy);
    }
  }
  return children;
}
function bfs(board) {
  const queue = [board.slice()];
  let head = 0;
  const visited = new Set([boardKey(board)]);
  while (head < queue.length) {
    const current = queue[head++];
    for (const child of nextBoards(current)) {
      const key = boardKey(child);
      if (!visited.has(key)) { visited.add(key); queue.push(child); }
    }
  }
  return visited.size;
}
function dfs(board) {
  const stack = [board.slice()];
  const visited = new Set();
  while (stack.length) {
    const current = stack.pop();
    const key = boardKey(current);
    if (visited.has(key)) continue;
    visited.add(key);
    for (const child of nextBoards(current)) {
      if (!visited.has(boardKey(child))) stack.push(child);
    }
  }
  return visited.size;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {toSearchBoard, bfs, dfs, searchWinner, winningLines};
}
