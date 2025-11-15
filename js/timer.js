import { GAME_TIME } from "./constants.js";

export function startTimer(endGameCallback) {
  let timeLeft = GAME_TIME;

  const timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      endGameCallback();
    }
  }, 1000);

  return timerId;
}
