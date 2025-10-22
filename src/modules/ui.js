import { quizState } from "./quiz.js";

const questionNumberEl = document.getElementById("question-number");
const questionCategoryEl = document.getElementById("question-category");
const questionTextEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const progressBarEl = document.getElementById("progress-bar");
const scorePillEl = document.getElementById("score-pill");

const finalScoreEl = document.getElementById("final-score");
const finalFeedbackEl = document.getElementById("final-feedback");

export function toggleView(startView, quizView, resultView, target) {
  startView.classList.add("hidden");
  quizView.classList.add("hidden");
  resultView.classList.add("hidden");

  if (target === "start") startView.classList.remove("hidden");
  if (target === "quiz") quizView.classList.remove("hidden");
  if (target === "result") resultView.classList.remove("hidden");
}

export function renderQuestion(question, index, total) {
  questionNumberEl.textContent = `Fråga ${index + 1} av ${total}`;
  questionCategoryEl.textContent = question.category;
  questionTextEl.textContent = question.text;

  const progress = Math.round((index / total) * 100);
  progressBarEl.style.width = `${progress}%`;

  optionsEl.innerHTML = "";
  question.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.dataset.index = i;
    btn.className =
      "w-full text-left border border-gray-200 rounded-lg p-3 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400";
    btn.innerHTML = `<span class="font-medium mr-2">${String.fromCharCode(
      65 + i
    )}.</span> ${opt}`;
    optionsEl.appendChild(btn);
  });
}

export function showFeedback(isCorrect, correctIndex, clickedBtn) {
  const buttons = optionsEl.querySelectorAll("button[data-index]");
  buttons.forEach((btn) => {
    btn.disabled = true;
    btn.classList.add("cursor-not-allowed");
  });

  if (isCorrect) {
    clickedBtn.className =
      "w-full text-left bg-green-100 border-2 border-green-500 text-green-800 p-3 rounded-lg";
  } else {
    clickedBtn.className =
      "w-full text-left bg-red-100 border-2 border-red-500 text-red-800 p-3 rounded-lg";
    const rightBtn = optionsEl.querySelector(
      `button[data-index='${correctIndex}']`
    );
    if (rightBtn) {
      rightBtn.className =
        "w-full text-left bg-green-100 border-2 border-green-500 text-green-800 p-3 rounded-lg";
    }
  }
}

export function showResult(score, total, percent) {
  finalScoreEl.textContent = `Du fick ${score}/${total} rätt (${percent}%).`;

  let msg = "Snyggt jobbat!";
  if (percent < 40) msg = "Fortsätt träna – du fixar det!";
  else if (percent < 70) msg = "Bra! Några poäng till så sitter det.";
  else if (percent < 90) msg = "Riktigt bra!";
  else msg = "Outstanding!";

  finalFeedbackEl.textContent = msg;
}

export function updateScoreUI(score, index, total) {
  scorePillEl.textContent = `Poäng: ${score}`;
  questionNumberEl.textContent = `Fråga ${index + 1} av ${total}`;
  const progress = Math.round((index / total) * 100);
  progressBarEl.style.width = `${progress}%`;
}
