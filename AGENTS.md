# AGENTS.md

## Project Overview

- Project name: `Pixel Party`
- Type: static browser arcade
- Stack: plain `HTML`, `CSS`, and `JavaScript`
- Build step: none
- Local run: open `index.html` in a browser
- Deployment hint: `vercel.json` is present, so the project is set up for simple static hosting

## Confirmed Files

- `index.html`: page structure, hero content, game cards, and game templates
- `styles.css`: visual system, layout, responsive styling
- `app.js`: modal logic and game implementations
- `README.md`: basic project description and local run instructions
- `PROJECT_STATE.md`: running summary of current project state and recent changes
- `references/`: local PNG reference assets
- `vercel.json`: deployment config

## Current Product Shape

Pixel Party is a lightweight single-page arcade with a light green theme and modal-based mini games.

Each game now opens with a short explainer screen before gameplay starts. Snake Duel then adds its own mode chooser for `2 Players` or `Vs AI`.

Confirmed games in the code:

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

## Notes For Future Agents

- This repo is intentionally small and framework-free.
- Prefer minimal dependencies and preserve the static-site setup.
- Keep the playful visual direction already established in `index.html` and `styles.css`.
- Keep `README.md` and `PROJECT_STATE.md` in sync with the live code after gameplay or file-structure changes.
- Before changing game behavior, inspect the matching initializer in `app.js`.

## Working Preferences Inferred From The Repo

- Fast load and zero setup matter.
- The site is designed for quick local play, including side-by-side multiplayer.
- Changes should work on desktop and mobile unless there is a clear reason otherwise.
