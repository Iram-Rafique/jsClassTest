// agreement container

const quizForm = document.getElementById("quiz-form");
const quizSection = document.getElementById("quiz-section");
quizSection.style.display = "none";
timeContainer.style.display = "none";
const startBtn = document.getElementById("start-btn");
const terms = document.getElementById("terms");
startBtn.addEventListener("click", function () {
  quizSection.style.display = "block";
  timeContainer.style.display = "block";
  terms.style.display = "none";
});

// quiz form
quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Form submitted!");
  let score = 0;
  const result = document.getElementById("result");
  let q1 = document.querySelector("input[name = 'q1']:checked")?.value;
  let q2 = document.querySelector("input[name = 'q2']:checked")?.value;
  let q3 = document.querySelector("input[name = 'q3']:checked")?.value;

  if (q1 === "correct") score++;

  if (q2 === "correct") score++;

  if (q3 === "correct") score++;

  result.textContent = score + "/3";
});
// timer
let totaltime = 12;
function setTimer() {
  const timeContainer = document.getElementById("timeContainer");

  let min = Math.floor(totaltime / 60);

  let seconds = totaltime % 60;
  if (seconds < 0) {
    seconds = 0;
  }

  timeContainer.innerText = min + " : " + seconds;
}

const timer = setInterval(() => {
  if (totaltime > 0) {
    totaltime--;
    setTimer();
  } else {
    clearInterval(timer); // stop timer
    quizForm.requestSubmit();//auto submit
    timeContainer.innerText = "Time's up!";
  }
}, 1000);
setTimer();
