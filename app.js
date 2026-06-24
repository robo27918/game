const modal = document.getElementById("gameModal");
const modalBody = document.getElementById("modalBody");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModalButton = document.getElementById("closeModal");

const gameMeta = {
  ticTacToe: {
    title: "Tic-Tac-Toe",
    description: "A clean 3x3 classic for two quick turns. Great for side-by-side rematches.",
    details: [
      "Place three marks in a row before your opponent does.",
      "Switch between local 2-player mode and a computer opponent.",
      "Best for quick rematches and short rounds."
    ],
    templateId: "template-ticTacToe",
    init: initTicTacToe
  },
  connectFour: {
    title: "Connect Four",
    description: "Drop checkers into a seven-column grid and connect four first.",
    details: [
      "Take turns dropping discs into the columns.",
      "Connect four horizontally, vertically, or diagonally to win.",
      "Controlling the center usually gives you the best options."
    ],
    templateId: "template-connectFour",
    init: initConnectFour
  },
  checkers: {
    title: "Checkers",
    description: "Red and black pieces move diagonally, capture by jumping, and become kings on the back row.",
    details: [
      "Move diagonally and capture by jumping over opposing pieces.",
      "If a jump is available, you must take it.",
      "Reach the far side to crown a king with more movement options."
    ],
    templateId: "template-checkers",
    init: initCheckers
  },
  reversi: {
    title: "Reversi",
    description: "Place pieces to flip your opponent's color and finish with the larger count.",
    details: [
      "Place a disc so it traps enemy discs between your new piece and your existing line.",
      "All trapped discs flip to your color immediately.",
      "If the other player has no legal move, your turn continues."
    ],
    templateId: "template-reversi",
    init: initReversi
  },
  memory: {
    title: "Memory Match",
    description: "Flip pairs of icons and clear the board in as few turns as possible.",
    details: [
      "Turn over two cards at a time and remember their positions.",
      "Matched pairs stay visible.",
      "Try to clear the full board in the fewest turns possible."
    ],
    templateId: "template-memory",
    init: initMemory
  },
  pong: {
    title: "Pong Duel",
    description: "One keyboard, two paddles, one ball. Left uses W and S, right uses arrow keys.",
    details: [
      "Left paddle uses W and S.",
      "Right paddle uses Arrow Up and Arrow Down.",
      "Deflect the ball past the other paddle to score."
    ],
    templateId: "template-pong",
    init: initPong
  },
  snake: {
    title: "Snake Duel",
    description: "Two snakes share the arena. Eat more fruit and avoid walls or each other.",
    details: [
      "Choose between local 2-player mode or a match against AI.",
      "Eat food to grow and increase your score.",
      "Crashing into a wall or snake body ends the round."
    ],
    templateId: "template-snake",
    init: initSnake
  },
  simon: {
    title: "Simon",
    description: "Watch the sequence, then repeat it exactly as the chain grows longer.",
    details: [
      "Press start and watch the pads light up in sequence.",
      "Repeat the exact pattern after playback ends.",
      "Each successful round adds one more step."
    ],
    templateId: "template-simon",
    init: initSimon
  },
  hangman: {
    title: "Hangman",
    description: "Guess letters, reveal the word, and avoid using up your mistakes.",
    details: [
      "Pick letters to uncover the hidden word.",
      "Wrong guesses add parts to the hangman drawing.",
      "Solve the word before you use all six mistakes."
    ],
    templateId: "template-hangman",
    init: initHangman
  },
  whack: {
    title: "Whack-a-Mole",
    description: "A fast score chase. Click the mole whenever it pops up.",
    details: [
      "Start a 20-second round and react quickly.",
      "Click the active mole before it disappears.",
      "Your final score is based on how many hits you land."
    ],
    templateId: "template-whack",
    init: initWhack
  }
};

let cleanupCurrentGame = null;

document.querySelectorAll("[data-open-game]").forEach((button) => {
  button.addEventListener("click", () => openGame(button.dataset.openGame));
});

closeModalButton.addEventListener("click", closeGameModal);
modal.addEventListener("close", cleanCurrentGame);

function openGame(gameId) {
  cleanCurrentGame();
  const config = gameMeta[gameId];
  modalTitle.textContent = config.title;
  modalDescription.textContent = config.description;
  modal.showModal();
  renderGameIntro(config);
}

function closeGameModal() {
  modal.close();
}

function cleanCurrentGame() {
  if (typeof cleanupCurrentGame === "function") {
    cleanupCurrentGame();
  }
  cleanupCurrentGame = null;
}

function onReset(gameId, handler) {
  const button = modalBody.querySelector(`[data-reset="${gameId}"]`);
  button.addEventListener("click", handler);
}

function renderGameIntro(config) {
  const intro = document.createElement("section");
  intro.className = "game-intro-screen";

  const badge = document.createElement("p");
  badge.className = "section-kicker";
  badge.textContent = "Before You Start";

  const title = document.createElement("h4");
  title.textContent = config.title;

  const copy = document.createElement("p");
  copy.className = "game-intro-copy";
  copy.textContent = config.description;

  const list = document.createElement("ul");
  list.className = "game-intro-list";
  (config.details || []).forEach((detail) => {
    const item = document.createElement("li");
    item.textContent = detail;
    list.appendChild(item);
  });

  const actions = document.createElement("div");
  actions.className = "game-intro-actions";

  const startButton = document.createElement("button");
  startButton.className = "primary-button";
  startButton.type = "button";
  startButton.textContent = "Start Game";
  startButton.addEventListener("click", () => startGame(config));

  actions.appendChild(startButton);
  intro.append(badge, title, copy, list, actions);
  modalBody.replaceChildren(intro);
}

function startGame(config) {
  cleanCurrentGame();
  const template = document.getElementById(config.templateId);
  modalBody.replaceChildren(template.content.cloneNode(true));
  cleanupCurrentGame = config.init();
}

function initTicTacToe() {
  const boardEl = document.getElementById("tttBoard");
  const statusEl = document.getElementById("tttStatus");
  const modeButtons = Array.from(document.querySelectorAll("[data-ttt-mode]"));
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  let board = Array(9).fill("");
  let turn = "X";
  let gameOver = false;
  let mode = "human";
  let aiTimer = 0;

  const render = () => {
    boardEl.innerHTML = "";
    board.forEach((cell, index) => {
      const button = document.createElement("button");
      button.className = "ttt-cell";
      button.textContent = cell;
      button.disabled = gameOver || Boolean(cell) || (mode === "ai" && turn === "O");
      button.addEventListener("click", () => move(index));
      boardEl.appendChild(button);
    });
  };

  const checkWinner = () => {
    for (const [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return board.every(Boolean) ? "draw" : null;
  };

  const getBestAiMove = (currentBoard) => {
    const scoreBoard = (result, depth) => {
      if (result === "O") return 10 - depth;
      if (result === "X") return depth - 10;
      return 0;
    };

    const evaluateBoard = (nextBoard, nextTurn, depth = 0) => {
      const result = getBoardResult(nextBoard);
      if (result) return scoreBoard(result, depth);

      const openMoves = nextBoard
        .map((cell, index) => (cell ? null : index))
        .filter((value) => value !== null);

      if (nextTurn === "O") {
        let bestScore = -Infinity;
        for (const moveIndex of openMoves) {
          nextBoard[moveIndex] = "O";
          bestScore = Math.max(bestScore, evaluateBoard(nextBoard, "X", depth + 1));
          nextBoard[moveIndex] = "";
        }
        return bestScore;
      }

      let bestScore = Infinity;
      for (const moveIndex of openMoves) {
        nextBoard[moveIndex] = "X";
        bestScore = Math.min(bestScore, evaluateBoard(nextBoard, "O", depth + 1));
        nextBoard[moveIndex] = "";
      }
      return bestScore;
    };

    const getBoardResult = (nextBoard) => {
      for (const [a, b, c] of lines) {
        if (nextBoard[a] && nextBoard[a] === nextBoard[b] && nextBoard[a] === nextBoard[c]) {
          return nextBoard[a];
        }
      }
      return nextBoard.every(Boolean) ? "draw" : null;
    };

    let bestScore = -Infinity;
    let bestMove = -1;

    currentBoard.forEach((cell, index) => {
      if (cell) return;
      currentBoard[index] = "O";
      const score = evaluateBoard(currentBoard, "X", 0);
      currentBoard[index] = "";
      if (score > bestScore) {
        bestScore = score;
        bestMove = index;
      }
    });

    return bestMove;
  };

  const queueAiTurn = () => {
    if (mode !== "ai" || turn !== "O" || gameOver) return;
    clearTimeout(aiTimer);
    aiTimer = setTimeout(() => {
      const aiMove = getBestAiMove([...board]);
      if (aiMove !== -1) {
        move(aiMove, "ai");
      }
    }, 260);
  };

  const move = (index, source = "human") => {
    if (gameOver || board[index]) return;
    if (mode === "ai" && turn === "O" && source !== "ai") return;
    board[index] = turn;
    const result = checkWinner();
    if (result === "draw") {
      statusEl.textContent = "Draw game";
      gameOver = true;
    } else if (result) {
      statusEl.textContent = `Player ${result} wins`;
      gameOver = true;
    } else {
      turn = turn === "X" ? "O" : "X";
      statusEl.textContent = mode === "ai" && turn === "O" ? "AI turn" : `Player ${turn} turn`;
    }
    render();
    queueAiTurn();
  };

  const setMode = (nextMode) => {
    mode = nextMode;
    modeButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.tttMode === nextMode);
    });
    reset();
  };

  const reset = () => {
    clearTimeout(aiTimer);
    board = Array(9).fill("");
    turn = "X";
    gameOver = false;
    statusEl.textContent = "Player X turn";
    render();
  };

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.tttMode));
  });

  onReset("ticTacToe", reset);
  render();
  return () => {
    clearTimeout(aiTimer);
  };
}

function initConnectFour() {
  const boardEl = document.getElementById("connectFourBoard");
  const statusEl = document.getElementById("c4Status");
  const rows = 6;
  const cols = 7;
  let board = Array.from({ length: rows }, () => Array(cols).fill(""));
  let turn = "red";
  let gameOver = false;

  const checkWinner = (row, col) => {
    const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (const [dr, dc] of directions) {
      let count = 1;
      count += countDirection(row, col, dr, dc);
      count += countDirection(row, col, -dr, -dc);
      if (count >= 4) return true;
    }
    return false;
  };

  const countDirection = (row, col, dr, dc) => {
    let r = row + dr;
    let c = col + dc;
    let count = 0;
    while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === turn) {
      count += 1;
      r += dr;
      c += dc;
    }
    return count;
  };

  const play = (col) => {
    if (gameOver) return;
    for (let row = rows - 1; row >= 0; row -= 1) {
      if (!board[row][col]) {
        board[row][col] = turn;
        if (checkWinner(row, col)) {
          statusEl.textContent = `${capitalize(turn)} wins`;
          gameOver = true;
        } else if (board.every((line) => line.every(Boolean))) {
          statusEl.textContent = "Draw game";
          gameOver = true;
        } else {
          turn = turn === "red" ? "yellow" : "red";
          statusEl.textContent = `${capitalize(turn)} turn`;
        }
        render();
        return;
      }
    }
  };

  const render = () => {
    boardEl.innerHTML = "";
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const cell = document.createElement("button");
        cell.className = "connect-cell";
        cell.addEventListener("click", () => play(col));
        if (board[row][col]) {
          const disc = document.createElement("div");
          disc.className = `disc ${board[row][col]}`;
          cell.appendChild(disc);
        }
        boardEl.appendChild(cell);
      }
    }
  };

  const reset = () => {
    board = Array.from({ length: rows }, () => Array(cols).fill(""));
    turn = "red";
    gameOver = false;
    statusEl.textContent = "Red turn";
    render();
  };

  onReset("connectFour", reset);
  render();
  return () => {};
}

function initCheckers() {
  const boardEl = document.getElementById("checkersBoard");
  const statusEl = document.getElementById("checkersStatus");
  const modeButtons = Array.from(document.querySelectorAll("[data-checkers-mode]"));
  let turn = "red";
  let selected = null;
  let forcedPiece = null;
  let mode = "human";
  let gameOver = false;
  let aiTimer = 0;
  let board = createCheckersBoard();

  function createCheckersBoard() {
    return Array.from({ length: 8 }, (_, row) =>
      Array.from({ length: 8 }, (_, col) => {
        if ((row + col) % 2 === 0) return null;
        if (row < 3) return { color: "black", king: false };
        if (row > 4) return { color: "red", king: false };
        return { color: "", king: false };
      })
    );
  }

  function inBounds(row, col) {
    return row >= 0 && row < 8 && col >= 0 && col < 8;
  }

  function cloneBoard(sourceBoard) {
    return sourceBoard.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
  }

  function getDirections(piece) {
    const directions = [];
    if (piece.color === "red" || piece.king) directions.push([-1, -1], [-1, 1]);
    if (piece.color === "black" || piece.king) directions.push([1, -1], [1, 1]);
    return directions;
  }

  function crownPiece(piece, row) {
    if (piece.color === "red" && row === 0) piece.king = true;
    if (piece.color === "black" && row === 7) piece.king = true;
  }

  function getMoves(stateBoard, row, col, captureOnly = false) {
    const piece = stateBoard[row][col];
    if (!piece || !piece.color) return [];
    const moves = [];
    for (const [dr, dc] of getDirections(piece)) {
      const nextRow = row + dr;
      const nextCol = col + dc;
      if (!inBounds(nextRow, nextCol)) continue;
      const nextPiece = stateBoard[nextRow][nextCol];
      if (nextPiece && !nextPiece.color && !captureOnly) {
        moves.push({ fromRow: row, fromCol: col, row: nextRow, col: nextCol, capture: null });
        continue;
      }
      if (nextPiece && nextPiece.color && nextPiece.color !== piece.color) {
        const jumpRow = nextRow + dr;
        const jumpCol = nextCol + dc;
        if (inBounds(jumpRow, jumpCol) && stateBoard[jumpRow][jumpCol] && !stateBoard[jumpRow][jumpCol].color) {
          moves.push({
            fromRow: row,
            fromCol: col,
            row: jumpRow,
            col: jumpCol,
            capture: { row: nextRow, col: nextCol }
          });
        }
      }
    }
    return moves;
  }

  function getAllMoves(stateBoard, color, requiredPiece = null) {
    const allMoves = [];
    const captures = [];
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        if (requiredPiece && (requiredPiece.row !== row || requiredPiece.col !== col)) continue;
        const piece = stateBoard[row][col];
        if (!piece || piece.color !== color) continue;
        const pieceMoves = getMoves(stateBoard, row, col);
        pieceMoves.forEach((move) => {
          allMoves.push(move);
          if (move.capture) captures.push(move);
        });
      }
    }
    return captures.length ? captures : allMoves;
  }

  function getStatusText(nextTurn = turn, nextForcedPiece = forcedPiece, nextGameOver = gameOver) {
    if (nextGameOver) return statusEl.textContent;
    if (mode === "ai" && nextTurn === "black") {
      return nextForcedPiece ? "AI continues jumping" : "AI turn";
    }
    const label = capitalize(nextTurn);
    return nextForcedPiece ? `${label} must keep jumping` : `${label} turn`;
  }

  function evaluateWinner(stateBoard, nextTurn, nextForcedPiece = null) {
    const currentMoves = getAllMoves(stateBoard, nextTurn, nextForcedPiece);
    if (currentMoves.length) return null;
    return nextTurn === "red" ? "Black" : "Red";
  }

  function applyMove(stateBoard, move) {
    const nextBoard = cloneBoard(stateBoard);
    const movingPiece = { ...nextBoard[move.fromRow][move.fromCol] };
    const wasKing = movingPiece.king;
    nextBoard[move.fromRow][move.fromCol] = { color: "", king: false };
    nextBoard[move.row][move.col] = movingPiece;
    if (move.capture) {
      nextBoard[move.capture.row][move.capture.col] = { color: "", king: false };
    }
    crownPiece(nextBoard[move.row][move.col], move.row);
    const becameKing = !wasKing && nextBoard[move.row][move.col].king;

    let nextTurn = movingPiece.color === "red" ? "black" : "red";
    let nextForcedPiece = null;

    if (move.capture && !becameKing) {
      const followUps = getMoves(nextBoard, move.row, move.col, true).filter((option) => option.capture);
      if (followUps.length) {
        nextTurn = movingPiece.color;
        nextForcedPiece = { row: move.row, col: move.col };
      }
    }

    return { board: nextBoard, nextTurn, nextForcedPiece };
  }

  function getPieceScore(piece) {
    return piece.king ? 3 : 1;
  }

  function evaluateBoard(stateBoard) {
    let score = 0;
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const piece = stateBoard[row][col];
        if (!piece || !piece.color) continue;
        const base = getPieceScore(piece);
        const positionBonus = piece.king ? 0 : (piece.color === "black" ? row : 7 - row) * 0.12;
        const total = base + positionBonus;
        score += piece.color === "black" ? total : -total;
      }
    }
    return score;
  }

  function chooseAiMove(stateBoard, color, requiredPiece = null, depth = 4) {
    const legalMoves = getAllMoves(stateBoard, color, requiredPiece);
    if (!legalMoves.length) return null;

    function minimax(searchBoard, searchColor, searchRequiredPiece, searchDepth) {
      const winner = evaluateWinner(searchBoard, searchColor, searchRequiredPiece);
      if (winner === "Black") return 1000 + searchDepth;
      if (winner === "Red") return -1000 - searchDepth;
      if (searchDepth === 0) return evaluateBoard(searchBoard);

      const moves = getAllMoves(searchBoard, searchColor, searchRequiredPiece);
      if (searchColor === "black") {
        let best = -Infinity;
        for (const candidate of moves) {
          const result = applyMove(searchBoard, candidate);
          best = Math.max(best, minimax(result.board, result.nextTurn, result.nextForcedPiece, searchDepth - 1));
        }
        return best;
      }

      let best = Infinity;
      for (const candidate of moves) {
        const result = applyMove(searchBoard, candidate);
        best = Math.min(best, minimax(result.board, result.nextTurn, result.nextForcedPiece, searchDepth - 1));
      }
      return best;
    }

    let bestMove = legalMoves[0];
    let bestScore = -Infinity;

    for (const candidate of legalMoves) {
      const result = applyMove(stateBoard, candidate);
      const score = minimax(result.board, result.nextTurn, result.nextForcedPiece, depth - 1);
      const tieBreaker =
        (candidate.capture ? 2 : 0) +
        (result.board[candidate.row][candidate.col].king ? 1.5 : 0);
      const weightedScore = score + tieBreaker;
      if (weightedScore > bestScore) {
        bestScore = weightedScore;
        bestMove = candidate;
      }
    }

    return bestMove;
  }

  function queueAiTurn() {
    if (mode !== "ai" || turn !== "black" || gameOver) return;
    clearTimeout(aiTimer);
    aiTimer = setTimeout(() => {
      const aiMove = chooseAiMove(board, "black", forcedPiece);
      if (aiMove) {
        playMove(aiMove, "ai");
      }
    }, forcedPiece ? 320 : 420);
  }

  function playMove(move, source = "human") {
    if (gameOver) return;
    if (mode === "ai" && turn === "black" && source !== "ai") return;

    const legalMoves = getAllMoves(board, turn, forcedPiece);
    const chosenMove = legalMoves.find((option) =>
      option.fromRow === move.fromRow &&
      option.fromCol === move.fromCol &&
      option.row === move.row &&
      option.col === move.col
    );
    if (!chosenMove) return;

    const result = applyMove(board, chosenMove);
    board = result.board;
    turn = result.nextTurn;
    forcedPiece = result.nextForcedPiece;
    selected = forcedPiece ? { ...forcedPiece } : null;

    const winner = evaluateWinner(board, turn, forcedPiece);
    if (winner) {
      statusEl.textContent = `${winner} wins`;
      gameOver = true;
    } else {
      statusEl.textContent = getStatusText();
    }

    render();
    queueAiTurn();
  }

  function handleClick(row, col) {
    if (gameOver) return;
    if ((row + col) % 2 === 0) return;
    if (mode === "ai" && turn === "black") return;

    const piece = board[row][col];
    const legalMoves = getAllMoves(board, turn, forcedPiece);
    const selectedMoves = selected
      ? legalMoves.filter((move) => move.fromRow === selected.row && move.fromCol === selected.col)
      : [];

    if (selected) {
      const chosenMove = selectedMoves.find((move) => move.row === row && move.col === col);
      if (chosenMove) {
        playMove(chosenMove);
        return;
      }
    }

    if (piece && piece.color === turn) {
      if (forcedPiece && (forcedPiece.row !== row || forcedPiece.col !== col)) return;
      const moves = legalMoves.filter((move) => move.fromRow === row && move.fromCol === col);
      if (!moves.length) return;
      selected = { row, col };
      render();
    }
  }

  function render() {
    const legalMoves = gameOver ? [] : getAllMoves(board, turn, forcedPiece);
    const selectedMoves = selected
      ? legalMoves.filter((move) => move.fromRow === selected.row && move.fromCol === selected.col)
      : [];

    boardEl.innerHTML = "";
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const cell = document.createElement("button");
        cell.className = `checkers-cell ${(row + col) % 2 === 0 ? "light" : "dark"}`;
        cell.disabled = gameOver || ((row + col) % 2 === 0);
        if (selected && selected.row === row && selected.col === col) {
          cell.classList.add("selected");
        }
        if (selectedMoves.some((move) => move.row === row && move.col === col)) {
          cell.classList.add("move-target");
        }
        cell.addEventListener("click", () => handleClick(row, col));
        const piece = board[row][col];
        if (piece && piece.color) {
          const disc = document.createElement("div");
          disc.className = `piece ${piece.color} ${piece.king ? "king" : ""}`;
          cell.appendChild(disc);
        }
        boardEl.appendChild(cell);
      }
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    modeButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.checkersMode === nextMode);
    });
    reset();
  }

  function reset() {
    clearTimeout(aiTimer);
    board = createCheckersBoard();
    turn = "red";
    selected = null;
    forcedPiece = null;
    gameOver = false;
    statusEl.textContent = "Red turn";
    render();
  }

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.checkersMode));
  });

  onReset("checkers", reset);
  render();
  return () => {
    clearTimeout(aiTimer);
  };
}

function initReversi() {
  const boardEl = document.getElementById("reversiBoard");
  const statusEl = document.getElementById("reversiStatus");
  let turn = "black";
  let board = [];
  let gameOver = false;
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0],  [1, 1]
  ];

  function inBounds(row, col) {
    return row >= 0 && row < 8 && col >= 0 && col < 8;
  }

  function getOpponent(color) {
    return color === "black" ? "white" : "black";
  }

  function createBoard() {
    const nextBoard = Array.from({ length: 8 }, () => Array(8).fill(""));
    nextBoard[3][3] = "white";
    nextBoard[3][4] = "black";
    nextBoard[4][3] = "black";
    nextBoard[4][4] = "white";
    return nextBoard;
  }

  function getFlips(row, col, color) {
    if (board[row][col]) return [];
    const opponent = getOpponent(color);
    const flips = [];

    for (const [dr, dc] of directions) {
      let r = row + dr;
      let c = col + dc;
      const line = [];

      while (inBounds(r, c) && board[r][c] === opponent) {
        line.push([r, c]);
        r += dr;
        c += dc;
      }

      if (line.length && inBounds(r, c) && board[r][c] === color) {
        flips.push(...line);
      }
    }

    return flips;
  }

  function getValidMoves(color) {
    const moves = [];
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const flips = getFlips(row, col, color);
        if (flips.length) {
          moves.push({ row, col, flips });
        }
      }
    }
    return moves;
  }

  function countPieces() {
    const flat = board.flat();
    return {
      black: flat.filter((cell) => cell === "black").length,
      white: flat.filter((cell) => cell === "white").length
    };
  }

  function updateStatus(message = "") {
    const scores = countPieces();
    if (message) {
      statusEl.textContent = `${message} | Black ${scores.black} - ${scores.white} White`;
      return;
    }
    statusEl.textContent = `${capitalize(turn)} turn | Black ${scores.black} - ${scores.white} White`;
  }

  function endGame() {
    const scores = countPieces();
    if (scores.black === scores.white) {
      statusEl.textContent = `Draw game | Black ${scores.black} - ${scores.white} White`;
    } else {
      const winner = scores.black > scores.white ? "Black" : "White";
      statusEl.textContent = `${winner} wins | Black ${scores.black} - ${scores.white} White`;
    }
    gameOver = true;
  }

  function advanceTurn() {
    const nextTurn = getOpponent(turn);
    const nextMoves = getValidMoves(nextTurn);
    if (nextMoves.length) {
      turn = nextTurn;
      updateStatus();
      return;
    }

    const currentMoves = getValidMoves(turn);
    if (currentMoves.length) {
      updateStatus(`${capitalize(nextTurn)} has no moves. ${capitalize(turn)} goes again`);
      return;
    }

    endGame();
  }

  function play(row, col) {
    if (gameOver) return;
    const flips = getFlips(row, col, turn);
    if (!flips.length) return;

    board[row][col] = turn;
    flips.forEach(([flipRow, flipCol]) => {
      board[flipRow][flipCol] = turn;
    });

    render();
    advanceTurn();
    render();
  }

  function render() {
    const validMoves = gameOver ? [] : getValidMoves(turn);
    boardEl.innerHTML = "";
    for (let row = 0; row < 8; row += 1) {
      for (let col = 0; col < 8; col += 1) {
        const cell = document.createElement("button");
        cell.className = "reversi-cell";
        if (validMoves.some((move) => move.row === row && move.col === col)) {
          cell.classList.add("move-target");
        }
        cell.addEventListener("click", () => play(row, col));
        if (board[row][col]) {
          const disc = document.createElement("div");
          disc.className = `disc ${board[row][col] === "black" ? "red" : "yellow"}`;
          disc.style.background = board[row][col] === "black" ? "#203527" : "#fafaf4";
          cell.appendChild(disc);
        }
        boardEl.appendChild(cell);
      }
    }
  }

  function reset() {
    board = createBoard();
    turn = "black";
    gameOver = false;
    updateStatus();
    render();
  }

  onReset("reversi", reset);
  reset();
  return () => {};
}

function initMemory() {
  const boardEl = document.getElementById("memoryBoard");
  const statusEl = document.getElementById("memoryStatus");
  const icons = ["▲", "◆", "●", "■", "☀", "☁", "♫", "✿"];
  let cards = [];
  let flipped = [];
  let matched = 0;
  let turns = 0;
  let locked = false;

  const reset = () => {
    cards = shuffle([...icons, ...icons]).map((icon, index) => ({ icon, id: index, revealed: false, matched: false }));
    flipped = [];
    matched = 0;
    turns = 0;
    locked = false;
    statusEl.textContent = "Turns: 0";
    render();
  };

  function flipCard(index) {
    if (locked) return;
    const card = cards[index];
    if (card.revealed || card.matched) return;
    card.revealed = true;
    flipped.push(card);
    render();
    if (flipped.length === 2) {
      turns += 1;
      statusEl.textContent = `Turns: ${turns}`;
      if (flipped[0].icon === flipped[1].icon) {
        flipped.forEach((item) => {
          item.matched = true;
        });
        matched += 2;
        flipped = [];
        if (matched === cards.length) {
          statusEl.textContent = `Cleared in ${turns} turns`;
        }
      } else {
        locked = true;
        setTimeout(() => {
          flipped.forEach((item) => {
            item.revealed = false;
          });
          flipped = [];
          locked = false;
          render();
        }, 700);
      }
    }
  }

  function render() {
    boardEl.innerHTML = "";
    cards.forEach((card, index) => {
      const button = document.createElement("button");
      button.className = "memory-card";
      button.textContent = card.revealed || card.matched ? card.icon : "?";
      button.addEventListener("click", () => flipCard(index));
      boardEl.appendChild(button);
    });
  }

  onReset("memory", reset);
  reset();
  return () => {};
}

function initPong() {
  const canvas = document.getElementById("pongCanvas");
  const ctx = canvas.getContext("2d");
  const statusEl = document.getElementById("pongStatus");
  const keys = {};
  let animationFrameId = 0;

  const state = {
    leftY: 140,
    rightY: 140,
    ballX: 320,
    ballY: 180,
    ballVX: 4,
    ballVY: 3,
    leftScore: 0,
    rightScore: 0
  };

  function resetBall(direction = 1) {
    state.ballX = 320;
    state.ballY = 180;
    state.ballVX = 4 * direction;
    state.ballVY = (Math.random() > 0.5 ? 1 : -1) * 3;
  }

  function update() {
    if (keys.w) state.leftY -= 5;
    if (keys.s) state.leftY += 5;
    if (keys.ArrowUp) state.rightY -= 5;
    if (keys.ArrowDown) state.rightY += 5;
    state.leftY = clamp(state.leftY, 0, 280);
    state.rightY = clamp(state.rightY, 0, 280);

    state.ballX += state.ballVX;
    state.ballY += state.ballVY;
    if (state.ballY <= 8 || state.ballY >= 352) state.ballVY *= -1;

    if (state.ballX <= 26 && state.ballY >= state.leftY && state.ballY <= state.leftY + 80) {
      state.ballVX *= -1;
    }
    if (state.ballX >= 614 && state.ballY >= state.rightY && state.ballY <= state.rightY + 80) {
      state.ballVX *= -1;
    }
    if (state.ballX < 0) {
      state.rightScore += 1;
      resetBall(1);
    }
    if (state.ballX > 640) {
      state.leftScore += 1;
      resetBall(-1);
    }
    statusEl.textContent = `Left ${state.leftScore} - ${state.rightScore} Right`;
  }

  function draw() {
    ctx.clearRect(0, 0, 640, 360);
    ctx.fillStyle = "#d9f5dd";
    ctx.fillRect(20, state.leftY, 10, 80);
    ctx.fillRect(610, state.rightY, 10, 80);
    ctx.beginPath();
    ctx.arc(state.ballX, state.ballY, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.setLineDash([8, 10]);
    ctx.beginPath();
    ctx.moveTo(320, 0);
    ctx.lineTo(320, 360);
    ctx.strokeStyle = "rgba(217, 245, 221, 0.45)";
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function loop() {
    update();
    draw();
    animationFrameId = requestAnimationFrame(loop);
  }

  const keydown = (event) => { keys[event.key] = true; };
  const keyup = (event) => { keys[event.key] = false; };
  window.addEventListener("keydown", keydown);
  window.addEventListener("keyup", keyup);

  onReset("pong", () => {
    state.leftScore = 0;
    state.rightScore = 0;
    state.leftY = 140;
    state.rightY = 140;
    resetBall(Math.random() > 0.5 ? 1 : -1);
    statusEl.textContent = "Left 0 - 0 Right";
  });

  loop();
  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener("keydown", keydown);
    window.removeEventListener("keyup", keyup);
  };
}

function initSnake() {
  const introEl = document.getElementById("snakeIntro");
  const playEl = document.getElementById("snakePlay");
  const canvas = document.getElementById("snakeCanvas");
  const ctx = canvas.getContext("2d");
  const modeLabelEl = document.getElementById("snakeModeLabel");
  const statusEl = document.getElementById("snakeStatus");
  const startButtons = Array.from(document.querySelectorAll("[data-snake-start]"));
  const gridSize = 24;
  const tile = 20;
  let intervalId = 0;
  let mode = "human";
  let started = false;

  let game = {};

  function updateStatus(message = "") {
    if (message) {
      statusEl.textContent = message;
      return;
    }
    statusEl.textContent = mode === "ai"
      ? `Green ${game.green.score} - ${game.orange.score} AI`
      : `Green ${game.green.score} - ${game.orange.score} Orange`;
  }

  function updateModeLabel() {
    modeLabelEl.textContent = mode === "ai" ? "Mode: Vs AI" : "Mode: 2 Players";
  }

  function showIntro() {
    started = false;
    clearInterval(intervalId);
    introEl.hidden = false;
    playEl.hidden = true;
  }

  function showGame() {
    introEl.hidden = true;
    playEl.hidden = false;
  }

  function getSnakeCells(state = game) {
    return [...state.green.body, ...state.orange.body];
  }

  function spawnFood(state = game) {
    const occupied = new Set(getSnakeCells(state).map((segment) => `${segment.x},${segment.y}`));
    const openCells = [];
    for (let x = 0; x < gridSize; x += 1) {
      for (let y = 0; y < gridSize; y += 1) {
        if (!occupied.has(`${x},${y}`)) {
          openCells.push({ x, y });
        }
      }
    }
    return openCells[Math.floor(Math.random() * openCells.length)] || { x: 12, y: 12 };
  }

  function reset() {
    const nextGame = {
      green: { body: [{ x: 5, y: 12 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, color: "#79d68b", score: 0 },
      orange: { body: [{ x: 18, y: 12 }], dir: { x: -1, y: 0 }, next: { x: -1, y: 0 }, color: "#f7b05b", score: 0 }
    };
    nextGame.food = spawnFood(nextGame);
    game = nextGame;
    updateStatus();
  }

  function stepSnake(snake, other) {
    snake.dir = snake.next;
    const head = { x: snake.body[0].x + snake.dir.x, y: snake.body[0].y + snake.dir.y };
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) return false;
    if ([...snake.body, ...other.body].some((segment) => segment.x === head.x && segment.y === head.y)) return false;
    snake.body.unshift(head);
    if (head.x === game.food.x && head.y === game.food.y) {
      snake.score += 1;
      game.food = spawnFood();
    } else {
      snake.body.pop();
    }
    return true;
  }

  function chooseAiDirection() {
    const orange = game.orange;
    const head = orange.body[0];
    const options = [
      { x: 0, y: -1 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 }
    ].filter((dir) => !(dir.x === -orange.dir.x && dir.y === -orange.dir.y));

    const occupied = new Set(getSnakeCells().map((segment) => `${segment.x},${segment.y}`));

    const scoredMoves = options.map((dir) => {
      const nextHead = { x: head.x + dir.x, y: head.y + dir.y };
      let score = 0;

      if (nextHead.x < 0 || nextHead.x >= gridSize || nextHead.y < 0 || nextHead.y >= gridSize) {
        return { dir, score: -Infinity };
      }

      if (occupied.has(`${nextHead.x},${nextHead.y}`)) {
        return { dir, score: -Infinity };
      }

      const distanceToFood = Math.abs(nextHead.x - game.food.x) + Math.abs(nextHead.y - game.food.y);
      score -= distanceToFood * 4;

      if (nextHead.x > 0 && nextHead.x < gridSize - 1 && nextHead.y > 0 && nextHead.y < gridSize - 1) {
        score += 2;
      }

      const followUps = options.filter((nextDir) => !(nextDir.x === -dir.x && nextDir.y === -dir.y)).filter((nextDir) => {
        const probe = { x: nextHead.x + nextDir.x, y: nextHead.y + nextDir.y };
        return (
          probe.x >= 0 &&
          probe.x < gridSize &&
          probe.y >= 0 &&
          probe.y < gridSize &&
          !occupied.has(`${probe.x},${probe.y}`)
        );
      }).length;
      score += followUps * 3;

      return { dir, score };
    });

    const safeMove = scoredMoves
      .sort((a, b) => b.score - a.score)
      .find((option) => option.score > -Infinity);

    if (safeMove) {
      orange.next = safeMove.dir;
    }
  }

  function tick() {
    if (mode === "ai") {
      chooseAiDirection();
    }
    const greenAlive = stepSnake(game.green, game.orange);
    const orangeAlive = stepSnake(game.orange, game.green);
    updateStatus();
    if (!greenAlive || !orangeAlive) {
      const winnerLabel = mode === "ai" ? "AI" : "Orange";
      updateStatus(!greenAlive && !orangeAlive ? "Double crash" : `${greenAlive ? "Green" : winnerLabel} wins`);
      clearInterval(intervalId);
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, 480, 480);
    ctx.fillStyle = "#163020";
    ctx.fillRect(0, 0, 480, 480);
    drawSnake(game.green);
    drawSnake(game.orange);
    ctx.fillStyle = "#ff6b6b";
    ctx.fillRect(game.food.x * tile, game.food.y * tile, tile - 2, tile - 2);
  }

  function drawSnake(snake) {
    ctx.fillStyle = snake.color;
    snake.body.forEach((segment) => {
      ctx.fillRect(segment.x * tile, segment.y * tile, tile - 2, tile - 2);
    });
  }

  const keydown = (event) => {
    if (mode === "human" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
    }
    if (event.key === "w" && game.green.dir.y === 0) game.green.next = { x: 0, y: -1 };
    if (event.key === "s" && game.green.dir.y === 0) game.green.next = { x: 0, y: 1 };
    if (event.key === "a" && game.green.dir.x === 0) game.green.next = { x: -1, y: 0 };
    if (event.key === "d" && game.green.dir.x === 0) game.green.next = { x: 1, y: 0 };
    if (mode === "human") {
      if (event.key === "ArrowUp" && game.orange.dir.y === 0) game.orange.next = { x: 0, y: -1 };
      if (event.key === "ArrowDown" && game.orange.dir.y === 0) game.orange.next = { x: 0, y: 1 };
      if (event.key === "ArrowLeft" && game.orange.dir.x === 0) game.orange.next = { x: -1, y: 0 };
      if (event.key === "ArrowRight" && game.orange.dir.x === 0) game.orange.next = { x: 1, y: 0 };
    }
  };

  function startRound() {
    clearInterval(intervalId);
    updateModeLabel();
    reset();
    showGame();
    started = true;
    draw();
    intervalId = setInterval(tick, 140);
  }

  function chooseMode(nextMode) {
    mode = nextMode;
    startRound();
  }

  window.addEventListener("keydown", keydown);
  startButtons.forEach((button) => {
    button.addEventListener("click", () => chooseMode(button.dataset.snakeStart));
  });
  onReset("snake", () => {
    if (started) {
      startRound();
    }
  });

  showIntro();

  return () => {
    clearInterval(intervalId);
    window.removeEventListener("keydown", keydown);
  };
}

function initSimon() {
  const statusEl = document.getElementById("simonStatus");
  const pads = Array.from(document.querySelectorAll("[data-simon]"));
  let sequence = [];
  let playerIndex = 0;
  let inputEnabled = false;
  let playbackTimers = [];

  function flash(index) {
    pads[index].classList.add("active");
    const timer = setTimeout(() => pads[index].classList.remove("active"), 380);
    playbackTimers.push(timer);
  }

  function nextRound() {
    inputEnabled = false;
    playerIndex = 0;
    sequence.push(Math.floor(Math.random() * 4));
    statusEl.textContent = `Round ${sequence.length}`;
    sequence.forEach((value, index) => {
      const timer = setTimeout(() => {
        flash(value);
        if (index === sequence.length - 1) {
          const unlockTimer = setTimeout(() => {
            inputEnabled = true;
            statusEl.textContent = `Repeat ${sequence.length} moves`;
          }, 420);
          playbackTimers.push(unlockTimer);
        }
      }, 620 * (index + 1));
      playbackTimers.push(timer);
    });
  }

  function handlePad(index) {
    if (!inputEnabled) return;
    flash(index);
    if (sequence[playerIndex] !== index) {
      statusEl.textContent = `Wrong pad. Final round: ${sequence.length}`;
      inputEnabled = false;
      return;
    }
    playerIndex += 1;
    if (playerIndex === sequence.length) {
      statusEl.textContent = "Correct. Next round coming up.";
      const timer = setTimeout(nextRound, 800);
      playbackTimers.push(timer);
    }
  }

  pads.forEach((pad) => {
    pad.addEventListener("click", () => handlePad(Number(pad.dataset.simon)));
  });

  const reset = () => {
    playbackTimers.forEach(clearTimeout);
    playbackTimers = [];
    sequence = [];
    playerIndex = 0;
    inputEnabled = false;
    nextRound();
  };

  onReset("simon", reset);
  return () => {
    playbackTimers.forEach(clearTimeout);
  };
}

function initHangman() {
  const statusEl = document.getElementById("hangmanStatus");
  const wordEl = document.getElementById("hangmanWord");
  const guessesEl = document.getElementById("hangmanGuesses");
  const lettersEl = document.getElementById("hangmanLetters");
  const figureEl = document.getElementById("hangmanFigure");
  const parts = Array.from(figureEl.querySelectorAll(".hangman-part"));
  const maxMistakes = parts.length;
  const words = ["PIXEL", "PARTY", "ARCADE", "SPRITE", "BUTTON", "PUZZLE", "PLAYER", "BROWSER"];
  let word = "";
  let guessed = new Set();
  let mistakes = 0;

  function render() {
    wordEl.textContent = word.split("").map((letter) => (guessed.has(letter) ? letter : "_")).join(" ");
    guessesEl.textContent = `Misses: ${[...guessed].filter((letter) => !word.includes(letter)).join(" ") || "none"}`;
    parts.forEach((part, index) => {
      part.classList.toggle("revealed", index < mistakes);
    });
    if (!word.split("").some((letter) => !guessed.has(letter))) {
      statusEl.textContent = "You solved it";
    } else if (mistakes >= maxMistakes) {
      statusEl.textContent = `Round over. Word was ${word}`;
    }
  }

  function guess(letter) {
    if (guessed.has(letter) || mistakes >= maxMistakes) return;
    guessed.add(letter);
    if (!word.includes(letter)) mistakes += 1;
    render();
    updateLetterButtons();
  }

  function updateLetterButtons() {
    lettersEl.innerHTML = "";
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((letter) => {
      const button = document.createElement("button");
      button.textContent = letter;
      button.disabled = guessed.has(letter) || mistakes >= maxMistakes || !word.split("").some((char) => !guessed.has(char));
      button.addEventListener("click", () => guess(letter));
      lettersEl.appendChild(button);
    });
  }

  function reset() {
    word = words[Math.floor(Math.random() * words.length)];
    guessed = new Set();
    mistakes = 0;
    statusEl.textContent = "Guess a letter.";
    render();
    updateLetterButtons();
  }

  onReset("hangman", reset);
  reset();
  return () => {};
}

function initWhack() {
  const boardEl = document.getElementById("whackBoard");
  const statusEl = document.getElementById("whackStatus");
  let score = 0;
  let timeLeft = 20;
  let timerId = 0;
  let moleId = 0;
  let activeHole = -1;

  function renderBoard() {
    boardEl.innerHTML = "";
    for (let i = 0; i < 9; i += 1) {
      const hole = document.createElement("div");
      hole.className = "whack-hole";
      const mole = document.createElement("button");
      if (i === activeHole) mole.classList.add("up");
      mole.addEventListener("click", () => {
        if (i === activeHole) {
          score += 1;
          activeHole = -1;
          statusEl.textContent = `Score ${score} | ${timeLeft}s left`;
          renderBoard();
        }
      });
      hole.appendChild(mole);
      boardEl.appendChild(hole);
    }
  }

  function moveMole() {
    activeHole = Math.floor(Math.random() * 9);
    renderBoard();
  }

  function reset() {
    clearInterval(timerId);
    clearInterval(moleId);
    score = 0;
    timeLeft = 20;
    statusEl.textContent = "Score 0 | 20s left";
    moveMole();
    timerId = setInterval(() => {
      timeLeft -= 1;
      statusEl.textContent = `Score ${score} | ${timeLeft}s left`;
      if (timeLeft <= 0) {
        clearInterval(timerId);
        clearInterval(moleId);
        activeHole = -1;
        statusEl.textContent = `Final score ${score}`;
        renderBoard();
      }
    }, 1000);
    moleId = setInterval(moveMole, 650);
  }

  onReset("whack", reset);
  renderBoard();
  return () => {
    clearInterval(timerId);
    clearInterval(moleId);
  };
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
