# Beehive Game 🐝

**لعبة خلية النحل** — an educational Arabic math game for practicing addition properties.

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

<img width="1792" height="970" alt="image" src="https://github.com/user-attachments/assets/31cc1ac2-760f-4de7-8eed-b61af3ae0ddb" />

<img width="1792" height="979" alt="image" src="https://github.com/user-attachments/assets/c950f8d2-e476-4845-acc0-703a440f9319" />


## Tech💻

Plain HTML, CSS and JavaScript: no frameworks and no dependencies. Deployed on Vercel.
