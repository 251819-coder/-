let score = 0;
let timeLeft = 10;
let timerId;

const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameArea = document.getElementById("game-area");
const result = document.getElementById("result");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart");

// 공 클릭 시 점수 증가
ball.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = "점수: " + score;

  // 공을 랜덤 위치로 이동 (테두리 안에서만)
  const areaWidth = gameArea.offsetWidth - ball.offsetWidth;
  const areaHeight = gameArea.offsetHeight - ball.offsetHeight;
  const randomX = Math.floor(Math.random() * areaWidth);
  const randomY = Math.floor(Math.random() * areaHeight);

  ball.style.left = randomX + "px";
  ball.style.top = randomY + "px";
});

// 타이머 시작
function startGame() {
  score = 0;
  timeLeft = 10;
  scoreDisplay.textContent = "점수: " + score;
  timerDisplay.textContent = "남은 시간: " + timeLeft + "초";
  ball.style.display = "block";
  result.style.display = "none";

  timerId = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "남은 시간: " + timeLeft + "초";

    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGame();
    }
  }, 1000);
}

// 게임 종료
function endGame() {
  ball.style.display = "none";
  result.style.display = "block";
  finalScore.textContent = "최종 점수: " + score;
}

// 다시하기 버튼
restartBtn.addEventListener("click", () => {
  startGame();
});

// 처음 시작
startGame();