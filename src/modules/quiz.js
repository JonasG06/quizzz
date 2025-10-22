export const quizState = {
  index: 0,
  score: 0,
  total: 0,
  locked: false,
};

export function resetQuiz(total) {
  quizState.index = 0;
  quizState.score = 0;
  quizState.total = total;
  quizState.locked = false;
}

export function validateAnswer(question, selectedIndex) {
  return selectedIndex === question.correctIndex;
}

export function updateScore(isCorrect) {
  if (isCorrect) quizState.score += 1;
}

export function nextQuestion() {
  const next = quizState.index + 1;
  if (next < quizState.total) {
    quizState.index = next;
    quizState.locked = false;
    return true;
  }
  return false;
}

export function getFinalScore() {
  const percent = Math.round((quizState.score / quizState.total) * 100);
  return { score: quizState.score, total: quizState.total, percent };
}
