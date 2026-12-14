# Beehive Game 🐝

**لعبة خلية النحل** — an educational Arabic math game for practicing addition and its properties.

Students help Nahool the bee collect honey: each correct answer sends the bee to fill one cell of the honeycomb, until the whole comb is full.

**▶ Play it:** https://beehive-game.vercel.app/

## Features💡

- **Fully Arabic, right-to-left:** Eastern Arabic digits and equations that read right to left.
- **No-code question editor:** for the teacher, add, delete, reorder and duplicate questions, use two to four answer choices, and pick the correct answer, all from the browser.
- **Share by link:** custom questions are encoded in the game link itself, so no server or account is needed.
- **Save and load question sets** as JSON files to reuse them across lessons.
- **Instant feedback:** sound effects, a flying bee, a filling honeycomb and confetti, plus a star score at the end.
- **Keyboard shortcuts:** choose an answer with keys 1–4.
- **Responsive:** works on classroom projectors, laptops and phones.

## Project structure🛠️

| File | Description |
| --- | --- |
| `index.html` | The game |
| `edit.html` | Question editor (add, delete, reorder, download questions, copy a game link with the questions) |
| `questions.js` | Default questions, plus saving and link-sharing helpers |
| `assets/` | School logo, tab icon and sound effects |

## Screenshot 📲

<img width="800" height="450" alt="Start screen" src="screenshots/start.jpg" />

<img width="800" height="450" alt="Question screen" src="screenshots/question.jpg" />

## Tech💻

Plain HTML, CSS and JavaScript: no frameworks and no dependencies. Deployed on Vercel.
