# Flöde mellan moduler


1. **main.js** startar appen och lyssnar på klick.
2. Vid **Starta Quiz**:
- `resetQuiz(total)` i **quiz.js** nollställer state.
- **ui.js** `toggleView(..., 'quiz')` visar quizvyn.
- **ui.js** `renderQuestion(questions[index], index, total)` ritar frågan.
3. När användaren klickar ett svar:
- **main.js** hämtar `selectedIndex` och kör `validateAnswer(question, selectedIndex)` i **quiz.js**.
- `updateScore(isCorrect)` i **quiz.js** ökar poäng vid rätt svar.
- **ui.js** `showFeedback(isCorrect, correctIndex, btn)` färgar knapparna.
- **ui.js** `updateScoreUI(score, index, total)` uppdaterar poäng och progress.
4. När **Nästa** klickas:
- `nextQuestion()` i **quiz.js** avancerar index.
- Om fler frågor: **ui.js** `renderQuestion(...)` och `updateScoreUI(...)`.
- Om slut: `getFinalScore()` i **quiz.js**, sedan **ui.js** `showResult(...)` och `toggleView(..., 'result')`.
5. **Starta om** gör steg 2 igen.