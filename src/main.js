import { questions } from "./modules/questions.js";
import {
  quizState,
  validateAnswer,
  updateScore,
  nextQuestion,
  getFinalScore,
  resetQuiz,
} from "./modules/quiz.js";
import {
  renderQuestion,
  showFeedback,
  showResult,
  updateScoreUI,
  toggleView,
} from "./modules/ui.js";

// DOM-element
const startView = document.getElementById("view-start");
const quizView = document.getElementById("view-quiz");
const resultView = document.getElementById("view-result");

const btnStart = document.getElementById("btn-start");
const btnNext = document.getElementById("btn-next");
const btnRestart = document.getElementById("btn-restart");
const optionsContainer = document.getElementById("options");

// Starta quiz
btnStart.addEventListener("click", () => {
  resetQuiz(questions.length);
  toggleView(startView, quizView, resultView, "quiz");
  renderQuestion(questions[quizState.index], quizState.index, quizState.total);
  updateScoreUI(quizState.score, quizState.index, quizState.total);
});

// Klick på svarsalternativ
optionsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-index]");
  if (!btn || quizState.locked) return;

  const selectedIndex = Number(btn.dataset.index);
  const isCorrect = validateAnswer(questions[quizState.index], selectedIndex);
  updateScore(isCorrect);
  showFeedback(isCorrect, questions[quizState.index].correctIndex, btn);
  updateScoreUI(quizState.score, quizState.index, quizState.total);

  quizState.locked = true;
  btnNext.disabled = false;
  btnNext.className =
    "mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400";
});

// Nästa fråga
btnNext.addEventListener("click", () => {
  if (!quizState.locked) return;

  const hasNext = nextQuestion();
  if (hasNext) {
    renderQuestion(questions[quizState.index], quizState.index, quizState.total);
    updateScoreUI(quizState.score, quizState.index, quizState.total);

    quizState.locked = false;
    btnNext.disabled = true;
    btnNext.className =
      "mt-6 w-full bg-gray-300 text-gray-600 cursor-not-allowed font-semibold py-3 px-6 rounded-lg";
  } else {
    const { score, total, percent } = getFinalScore();
    showResult(score, total, percent);
    toggleView(startView, quizView, resultView, "result");
  }
});

// Starta om
btnRestart.addEventListener("click", () => {
  resetQuiz(questions.length);
  toggleView(startView, quizView, resultView, "quiz");
  renderQuestion(questions[quizState.index], quizState.index, quizState.total);
  updateScoreUI(quizState.score, quizState.index, quizState.total);
});
