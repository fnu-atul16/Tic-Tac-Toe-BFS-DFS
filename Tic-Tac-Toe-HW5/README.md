# CISC 3130 Homework 5 — Tic-Tac-Toe with BFS & DFS

A two-player browser game using plain JavaScript, HTML and CSS. X plays first. Start or Restart initializes the board; the game reports wins, draws and the current turn. Clicks before Start or after a finished round are ignored.

## Run

Open `html-visualizer/index.html` in a browser, or run `python3 -m http.server 8000` from the project folder and visit `http://localhost:8000/html-visualizer/`. Run `node testingbfsdfs.js` to verify the search counts.

## Three selected features

1. Undo with a stack: each successful move is pushed onto history; Undo pops the latest move, restores its square and gives the turn back. Undoing a finished round also reverses its score if that score has not been reset.
2. Scoreboard: tracks X wins, O wins and draws across rounds. Restart preserves scores; Reset Scores clears them.
3. Highlight winning line: the three winning squares are highlighted when a player wins.

## Part 1B questions

**How does BFS order differ from DFS order?** BFS uses a FIFO queue and visits the boards level by level, exploring positions that are one move away before going deeper. DFS uses a LIFO stack and follows a branch before backtracking to other branches. Both visit the same number of unique reachable states when the search is exhaustive.

**Why use a visited Set, and what does it store?** Different move sequences can produce the same board. The Set stores a string representation of each unique board, using `x`, `o` and `-` for empty squares, so a board is not processed repeatedly. This also ensures that the reported count represents unique states rather than move sequences.

## Expected search results

| Starting board | BFS | DFS |
|---|---:|---:|
| Empty | 5478 | 5478 |
| `xx-/-oo/---` | 64 | 64 |
| Finished winning board | 1 | 1 |

The algorithms stop expanding a board when a player has won or when no empty squares remain. Search does not change the on-screen board.

## Files

- `html-visualizer/index.html`: board and controls
- `html-visualizer/index.js`: GameState and event handlers
- `html-visualizer/search.js`: board conversion, BFS queue and DFS stack
- `html-visualizer/style.css`: page styling
- `testingbfsdfs.js`: search tests

Based on the assignment and the supplied GameState starter excerpt. The search implementation was reconstructed from the assignment specification.
