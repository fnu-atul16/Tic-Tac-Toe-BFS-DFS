const assert = require('node:assert/strict');
const {bfs, dfs, toSearchBoard} = require('./html-visualizer/search.js');
const cases = [
  ['Empty board', Array(9).fill(null), 5478],
  ['Sample board', ['x','x',null,null,'o','o',null,null,null], 64],
  ['Finished board', ['x','x','x','o','o',null,null,null,null], 1],
];
for (const [name, board, expected] of cases) {
  const before = board.slice();
  const b = bfs(board), d = dfs(board);
  assert.equal(b, expected); assert.equal(d, expected); assert.deepEqual(board, before);
  console.log(`${name}: BFS ${b}, DFS ${d} (PASS)`);
}
assert.deepEqual(toSearchBoard([['X','X',''],['','O','O'],['','','']]), cases[1][1]);
console.log('Board conversion: PASS');
