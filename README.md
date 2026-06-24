# Pixel Party

Pixel Party is a lightweight browser arcade with a newspaper puzzle-page presentation and a compact set of classic games.

## Included Games

- Tic-Tac-Toe
- Connect Four
- Checkers
- Reversi
- Memory Match
- Pong Duel
- Snake Duel
- Simon
- Hangman
- Whack-a-Mole

## Run Locally

No build step is required.

Open [index.html](./index.html) in a browser.

## Project Notes

- Static site built with plain HTML, CSS, and JavaScript
- No dependencies, bundler, or backend
- Games open inside a modal on the main page
- Each game now opens with a short intro screen before play starts
- The landing page is formatted like a black-and-white newspaper activity page with edition metadata, a masthead, boxed notes, compact listings, and worksheet-style sections
- Designed for quick local play on desktop and mobile

## Files

- `index.html`: page structure, game cards, modal, and game templates
- `styles.css`: visual system, responsive layout, and game styling
- `app.js`: modal logic and all game behavior
- `PROJECT_STATE.md`: current project state and recent changes
- `references/`: local PNG reference assets for stars and unicorns
- `vercel.json`: static hosting rewrite config
