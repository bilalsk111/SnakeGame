const board = document.querySelector('.board');
const startBtn = document.querySelector('.startbtn');
const restartBtn = document.querySelector('.restartbtn');
const showlevel = document.querySelector(".level-display h3");
const scoreElement = document.querySelector('#score');
const highScoreElement = document.querySelector('#high-score');
const timeElement = document.querySelector('#time');

let score = 0;
let highScore = Number(localStorage.getItem("highScore")) || 0;
highScoreElement.textContent = highScore;
let time = `00:00`;


const blockSize = 50;
const blocks = [];
let snake = [{ x: 1, y: 3 }];
let direction = "down";
let interval = null;
let timeInterval = null;

const cols = Math.floor(board.clientWidth / blockSize);
const rows = Math.floor(board.clientHeight / blockSize);

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
for (let x = 0; x < rows; x++) {
  for (let y = 0; y < cols; y++) {
    const block = document.createElement('div');
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${x}-${y}`] = block;
  }
}

function clearBoard() {
  for (let x = 0; x < rows; x++) {
    for (let y = 0; y < cols; y++) {
      blocks[`${x}-${y}`].classList.remove("fill");
      blocks[`${x}-${y}`].classList.remove("food");
    }
  }
}

function gameOver() {
  clearInterval(interval);
  document.querySelector(".modal .restart").style.display = "flex";
  document.querySelector(".modal .start").style.display = "none";
}

function Render() {
  snake.forEach(seg => blocks[`${seg.x}-${seg.y}`].classList.remove("fill"));
  blocks[`${food.x}-${food.y}`].classList.remove("food");

  let head;
  if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
  else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
  else if (direction === "up") head = { x: snake[0].x -1, y: snake[0].y };
  else if (direction === "down") head = { x: snake[0].x + 1, y: snake[0].y };

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    gameOver();
    return;
  }

  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    gameOver();
    return;
  }

  const ate = head.x === food.x && head.y === food.y;

  if (ate) {
   score += 5;
    scoreElement.textContent = score; 
    if (score > highScore) {
      highScore = score;
      localStorage.setItem('highScore', highScore);
    }
    do {
      food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
      };
    } while (snake.some(s => s.x === food.x && s.y === food.y));
    snake.unshift(head);
  } else {
    snake.unshift(head);
    snake.pop();
   
  }
  snake.forEach(seg => blocks[`${seg.x}-${seg.y}`].classList.add("fill"));
 blocks[`${food.x}-${food.y}`].classList.add("food");
}

const speedMap = {
  easy: 600,
  medium: 300,
  hard: 100
};

function Gamelevel() {
  let lv = document.querySelector("#level-select").value;
  showlevel.textContent = `Level: ${lv}`;
  return speedMap[lv];
}

startBtn.addEventListener("click", () => {
  document.querySelector(".modal .start").style.display = "none";
  document.querySelector(".modal .restart").style.display = "none";
  clearInterval(interval);
  interval = setInterval(Render, Gamelevel());
timeInterval = setInterval(() => {
  let [mins, secs] = time.split(":").map(Number);

  secs++;
  if (secs === 60) {
    mins++;
    secs = 0;
  }

  time = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  timeElement.textContent = time;

}, 1000);
});

restartBtn.addEventListener("click", () => {
  clearInterval(interval);
  direction = "down";
  snake = [{ x: 1, y: 3 }];
  score = 0;
  scoreElement.textContent = score;
  highScoreElement.textContent = highScore;
  time = `00:00`;
  timeElement.textContent = time;
  clearBoard();
  Render();
  document.querySelector(".modal .restart").style.display = "none";
  interval = setInterval(Render, Gamelevel());
});

addEventListener('keydown', (e) => {
  if (e.key === "ArrowUp" && direction !== "down") direction = "up";
  else if (e.key === "ArrowDown" && direction !== "up") direction = "down";
  else if (e.key === "ArrowLeft" && direction !== "right") direction = "left";
  else if (e.key === "ArrowRight" && direction !== "left") direction = "right";
});
