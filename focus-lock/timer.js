let timeLeft = 0;
let timerInterval = null;
let paused = false;
let currentMode = "";
let inPrelock = false;

const timerDisplay = document.getElementById("timer");
const siren = document.getElementById("siren");

function updateDisplay() {
  let m = Math.floor(timeLeft / 60);
  let s = timeLeft % 60;
  timerDisplay.textContent =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function playSiren() {
  siren.currentTime = 0;
  siren.play().catch(() => {});
}

function startTimer(seconds) {
  clearInterval(timerInterval);
  timeLeft = seconds;
  paused = false;
  updateDisplay();

  timerInterval = setInterval(() => {
    if (paused) return;

    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      playSiren();

      if (inPrelock) {
        inPrelock = false;
        startFocusTimerOnly();
      }
    }
  }, 1000);
}

function startFocus() {
  const prelock = Number(prelockInput.value) * 60;
  inPrelock = prelock > 0;
  currentMode = "focus";

  if (inPrelock) {
    startTimer(prelock);
  } else {
    startFocusTimerOnly();
  }
}

function startFocusTimerOnly() {
  const focus = Number(focusInput.value) * 60;
  startTimer(focus);
}

function startShortBreak() {
  currentMode = "short";
  startTimer(Number(shortBreakInput.value) * 60);
}

function startLongBreak() {
  currentMode = "long";
  startTimer(Number(longBreakInput.value) * 60);
}

function pauseTimer() {
  paused = !paused;
}

function skipPrelock() {
  if (inPrelock) {
    inPrelock = false;
    startFocusTimerOnly();
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

