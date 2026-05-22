document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // VARIABLES
  // =========================

  const grid = document.querySelector(".grid");
  const minesLeftDisplay = document.getElementById("mines-left");
  const message = document.getElementById("message");
  const restartBtn = document.getElementById("restart-btn");
  const timerDisplay = document.getElementById("timer");

  const width = 10;
  const bombAmount = 15;

  let squares = [];
  let flags = 0;
  let gameOver = false;
  let timer = 0;
  let timerInterval;

  // =========================
  // START GAME
  // =========================

  function createBoard() {

    grid.innerHTML = "";
    squares = [];
    flags = 0;
    gameOver = false;
    timer = 0;

    message.textContent = "";
    minesLeftDisplay.textContent = bombAmount;
    timerDisplay.textContent = timer;

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
      if (!gameOver) {
        timer++;
        timerDisplay.textContent = timer;
      }
    }, 1000);

    // Create bomb array
    const bombsArray = Array(bombAmount).fill("bomb");

    // Create empty array
    const emptyArray = Array(width * width - bombAmount).fill("valid");

    // Combine arrays
    const gameArray = emptyArray.concat(bombsArray);

    // Shuffle array
    const shuffledArray = gameArray.sort(() => Math.random() - 0.5);

    // =========================
    // CREATE SQUARES
    // =========================

    for (let i = 0; i < width * width; i++) {

      const square = document.createElement("div");

      square.setAttribute("id", i);
      square.classList.add(shuffledArray[i]);

      grid.appendChild(square);
      squares.push(square);

      // Left click
      square.addEventListener("click", () => {
        click(square);
      });

      // Right click
      square.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        addFlag(square);
      });
    }

    // =========================
    // ADD NUMBERS
    // =========================

    for (let i = 0; i < squares.length; i++) {

      const leftEdge = (i % width === 0);
      const rightEdge = (i % width === width - 1);

      let total = 0;

      if (squares[i].classList.contains("valid")) {

        if (i > 0 && !leftEdge && squares[i - 1].classList.contains("bomb")) total++;

        if (i > 9 && !rightEdge && squares[i + 1 - width].classList.contains("bomb")) total++;

        if (i > 10 && squares[i - width].classList.contains("bomb")) total++;

        if (i > 11 && !leftEdge && squares[i - 1 - width].classList.contains("bomb")) total++;

        if (i < 98 && !rightEdge && squares[i + 1].classList.contains("bomb")) total++;

        if (i < 90 && !leftEdge && squares[i - 1 + width].classList.contains("bomb")) total++;

        if (i < 88 && !rightEdge && squares[i + 1 + width].classList.contains("bomb")) total++;

        if (i < 89 && squares[i + width].classList.contains("bomb")) total++;

        squares[i].setAttribute("data", total);
      }
    }
  }

  createBoard();

  // =========================
  // ADD FLAGS
  // =========================

  function addFlag(square) {

    if (gameOver) return;

    if (!square.classList.contains("checked") && flags < bombAmount) {

      if (!square.classList.contains("flag")) {

        square.classList.add("flag");
        square.textContent = "🚩";
        flags++;

      } else {

        square.classList.remove("flag");
        square.textContent = "";
        flags--;
      }

      minesLeftDisplay.textContent = bombAmount - flags;
    }

    checkForWin();
  }

  // =========================
  // CLICK FUNCTION
  // =========================

  function click(square) {

    if (
      gameOver ||
      square.classList.contains("checked") ||
      square.classList.contains("flag")
    ) return;

    if (square.classList.contains("bomb")) {

      gameLost(square);

    } else {

      let total = square.getAttribute("data");

      if (total != 0) {

        square.classList.add("checked");
        square.innerHTML = total;

        if (total == 1) square.classList.add("one");
        if (total == 2) square.classList.add("two");
        if (total == 3) square.classList.add("three");
        if (total == 4) square.classList.add("four");

        return;
      }

      checkSquare(square);
    }

    square.classList.add("checked");
  }

  // =========================
  // CHECK NEIGHBOR SQUARES
  // =========================

  function checkSquare(square) {

    const currentId = Number(square.id);

    const leftEdge = (currentId % width === 0);
    const rightEdge = (currentId % width === width - 1);

    setTimeout(() => {

      if (currentId > 0 && !leftEdge) {
        const newId = squares[currentId - 1];
        click(newId);
      }

      if (currentId > 9 && !rightEdge) {
        const newId = squares[currentId + 1 - width];
        click(newId);
      }

      if (currentId > 10) {
        const newId = squares[currentId - width];
        click(newId);
      }

      if (currentId > 11 && !leftEdge) {
        const newId = squares[currentId - 1 - width];
        click(newId);
      }

      if (currentId < 98 && !rightEdge) {
        const newId = squares[currentId + 1];
        click(newId);
      }

      if (currentId < 90 && !leftEdge) {
        const newId = squares[currentId - 1 + width];
        click(newId);
      }

      if (currentId < 88 && !rightEdge) {
        const newId = squares[currentId + 1 + width];
        click(newId);
      }

      if (currentId < 89) {
        const newId = squares[currentId + width];
        click(newId);
      }

    }, 10);
  }

  // =========================
  // GAME LOST
  // =========================

  function gameLost(square) {

    message.textContent = "💥 GAME OVER!";
    gameOver = true;

    clearInterval(timerInterval);

    squares.forEach(square => {

      if (square.classList.contains("bomb")) {

        square.innerHTML = "💣";
        square.classList.add("bomb");
      }
    });
  }

  // =========================
  // CHECK WIN
  // =========================

  function checkForWin() {

    let matches = 0;

    for (let i = 0; i < squares.length; i++) {

      if (
        squares[i].classList.contains("flag") &&
        squares[i].classList.contains("bomb")
      ) {
        matches++;
      }

      if (matches === bombAmount) {

        message.textContent = "🏆 YOU WIN!";
        gameOver = true;

        clearInterval(timerInterval);
      }
    }
  }

  // =========================
  // RESTART
  // =========================

  restartBtn.addEventListener("click", createBoard);

});