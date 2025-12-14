let timer;
let timeLeft = 25 * 60;
let isRunning = false;

const timerDisplay = document.getElementById("timer");

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    timer = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;
        } else {
            timeLeft--;
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateDisplay();
}

/* Mode Buttons */
document.getElementById("shortBreak").onclick = function () {
    pauseTimer();
    timeLeft = 5 * 60;
    updateDisplay();
};

document.getElementById("focus").onclick = function () {
    pauseTimer();
    timeLeft = 25 * 60;
    updateDisplay();
};

document.getElementById("longBreak").onclick = function () {
    pauseTimer();
    timeLeft = 15 * 60;
    updateDisplay();
};

/* Control Buttons */
document.getElementById("start").onclick = startTimer;
document.getElementById("pause").onclick = pauseTimer;
document.getElementById("reset").onclick = resetTimer;

// Tampilkan awal
updateDisplay();
