# Math Practice

This is the Math Practice site.

Lessons and practice for Primary 1 to Primary 6, within the 2017 Hong Kong primary mathematics curriculum. The page is a static site: open `index.html` through a web server, or use GitHub Pages.

The header language control shows English and Chinese together, or English only. English and Chinese is the default. The choice is saved in this browser.

The published address is [https://sspa2027lkp.github.io/sspa-2027-engmath/](https://sspa2027lkp.github.io/sspa-2027-engmath/).

## How a student uses it

1. Read the lesson for a unit. Underlined words are vocabulary. The colour shows the strand, and the same kind of term keeps the same colour in every unit.
2. Write an answer and submit it. The official answer and the English–Cantonese interview appear together after that submit.
3. There is no “show answer” control on the question.
4. On a unit, Export notes and worksheet downloads a Word file: colour-coded lesson notes, then a black-and-white worksheet with no answers. Every answer line is the same length.

Photo checking of handwritten work uses a teacher-supplied Gemini key. Typed practice does not need a key. A teacher can pass the key as `index.html?key=…` (it is removed from the address bar immediately), set `window.CONFIG.geminiKey` before the app loads, or save it in teacher tools on that browser. Do not put a key in this repository and do not give the key to students.

Teacher tools can reveal the answers on the current screen. That control is off by default.

## Pages

GitHub Actions deploys the site when `main` changes (`.github/workflows/pages.yml`). In the repository settings, set Pages to **GitHub Actions**. The site files stay at the repository root, with `.nojekyll` so Jekyll does not rewrite them.

`node tools/verify.mjs` checks the question bank, the locked worked examples, the diagram geometry, and that an official answer is not placed on the question face before submit.
