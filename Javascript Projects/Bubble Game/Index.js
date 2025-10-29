const bubbleContainer = document.querySelector(".bubbles");
const startButton = document.getElementById("startBtn");
const resetButton = document.getElementById("resetBtn");
const hit = document.getElementById("hit");
const score = document.getElementById("score");
const timer = document.getElementById("timer");
const scoreCard = document.querySelector(".scoreCard");
const result = document.getElementById("result");
const displayText = document.querySelector(".displayText");
let interval;
let time;

function showFeedback() {
  if (score.textContent >= 100) {
    displayText.textContent = "Thik thak hai..";
  } else {
    displayText.textContent = "Tere Se na ho payega ";
  }
}
function startTimer() {
  time = 30;
  interval = setInterval(function () {
    if (time <= 0) {
      result.textContent = score.textContent;
      bubbleContainer.style.display = "none";
      startButton.style.backgroundColor = "green";
      startButton.style.pointerEvents = "auto";
      scoreCard.style.display = "flex";
      showFeedback();
      clearInterval(interval);
      removeBubbles();
    } else {
      time--;
      timer.textContent = time;
    }
  }, 1000);

  return interval;
}

function stopTimer() {
  return clearInterval(interval);
}
function increaseScore() {
  const scoreNum = parseInt(score.textContent) + 10;
  score.textContent = scoreNum;
}
function decreaseScore() {
  const scoreNum = parseInt(score.textContent) - 5;
  score.textContent = scoreNum;
}

function createHit() {
  const random = Math.floor(Math.random() * 10);
  hit.textContent = random;
}

function removeBubbles() {
  bubbleContainer.textContent = "";
}

function createBubbles() {
  for (i = 1; i <= 89; i++) {
    const random = Math.floor(Math.random() * 10);
    const bubble = document.createElement("div");
    bubble.textContent = random;
    bubble.classList.add("bubble");
    bubbleContainer.appendChild(bubble);
  }
}

bubbleContainer.addEventListener("click", function (e) {
  if (e.target.classList[0] == "bubble") {
    if (e.target.textContent == hit.textContent) {
      increaseScore();
      removeBubbles();
      createBubbles();
      createHit();
    } else {
      removeBubbles();
      decreaseScore();
      createBubbles();
      createHit();
    }
  }
});

startButton.addEventListener("click", function () {
  bubbleContainer.style.display = "flex";
  scoreCard.style.display = "none";
  score.textContent = 0;
  timer.textContent = 30;
  startTimer();
  removeBubbles();
  createBubbles();
  createHit();
  startButton.style.backgroundColor = "grey";
  startButton.style.pointerEvents = "none";
});
resetButton.addEventListener("click", function () {
  stopTimer();
  removeBubbles();
  score.textContent = 0;
  hit.textContent = "X";
  timer.textContent = 30;
  startButton.style.backgroundColor = "green";
  startButton.style.pointerEvents = "auto";
});
