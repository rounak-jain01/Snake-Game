const board = document.querySelector(".board");
let highScoreElement = document.querySelector("#hScore");
let scoreElement = document.querySelector("#score");
let timeElement = document.querySelector("#time");
sGame = document.querySelector(".sGame");
sbtn = document.querySelector("#sbtn");
GameArea = document.querySelector(".GameArea");

sbtn.addEventListener("click", () => {
  sGame.classList.add("show");
  GameArea.classList.remove("show");
  createGrid();
  snakecreation();
});

const blockHeight = 30;
const blockWidth = 30;

let highScore = Number(localStorage.getItem("highScore")) || 0;
let score = 0;
let time = "00-00";
highScoreElement.innerText = highScore;

const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);
let intervalId = null;
const blocks = [];
const snake = [
  {
    x: 6,
    y: 17,
  },
];
let direction = "left";
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

function createGrid() {
  console.log("Function call 2");
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${i}-${j}`] = block;
    }
  }
  console.log("function end");
}

function growSnake() {
  snake.forEach((pos) => {
    blocks[`${pos.x}-${pos.y}`].classList.add("snake");
  });
}

function cutSnake() {
  snake.forEach((pos) => {
    blocks[`${pos.x}-${pos.y}`].classList.remove("snake");
  });
}

function spawnFood() {
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  blocks[`${food.x}-${food.y}`].classList.add("food");
}

function moveSnake() {
  let head = snake[0];
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.unshift(head);
    score += 1;
    scoreElement.innerText = score;
    spawnFood();
  }

  if (score > highScore) {
    highScore = score;
    highScoreElement.innerText = highScore;
    localStorage.setItem("highScore", JSON.stringify(highScore));
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.x >= cols) {
    alert("Game over");
    clearInterval(intervalId);
    return;
  }

  cutSnake();
  snake.unshift(head);
  snake.pop();

  growSnake();
}
function snakecreation() {
  blocks[`${food.x}-${food.y}`].classList.add("food");
  intervalId = setInterval(() => {
    moveSnake();
  }, 200);
}

// snakecreation();

addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") direction = "left";
  else if (e.key === "ArrowUp") direction = "up";
  else if (e.key === "ArrowRight") direction = "right";
  else if (e.key === "ArrowDown") direction = "down";
});
