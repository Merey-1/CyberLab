# CyberLab
Beginner cybersecurity lab: regex playground, log analysis, HTTP basics and a security quiz. All data is fictional; progress is saved in LocalStorage.

## Run
Requires Node.js 20+.

    npm install
    npm run dev

Open the URL Vite prints. `npm run build` creates a production build in `dist/`.

## Extend
Exercise content lives in `src/data/`; progress totals update automatically.

## Test
`npm test` runs the unit tests for regex checking and progress data (no install needed).

## How scoring works
The quiz score counts first attempts and is saved when the last question is answered. A correct retry still counts toward progress. A regex exercise is solved when the pattern works on both the current test string and the original one.
