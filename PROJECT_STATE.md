# Pixel Party Project State

Last updated: 2026-06-02

## Overview

Pixel Party is a small static browser arcade built with plain HTML, CSS, and JavaScript. It has no build step, no framework, and no backend. The project is designed for instant local play by opening `index.html` in a browser.

The app is a single-page arcade with a modal-based game launcher and a light green visual theme. It is aimed at quick rounds, side-by-side multiplayer, and simple sharing across devices.

## Current Game List

The live code currently includes 10 games:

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

## Recent Noted Changes

- `styles.css` was updated so the Simon pads are easier to see.
- The Simon colors are brighter in their default state.
- The Simon active state now has a stronger glow and higher brightness.
- `README.md` was updated to match the live game list and current project structure.
- `app.js` was updated so Reversi now follows standard rules instead of the earlier simplified edge-line behavior.
- Snake Duel was updated to support both `2 Players` and `Vs AI` modes.
- Snake Duel now opens with a mode-selection screen before gameplay starts.
- Snake Duel now prevents page scrolling when the second player uses the arrow keys in `2 Players` mode.
- The landing page visual design was restyled into a newspaper puzzle-page layout with edition metadata, a masthead, boxed notes, compact listings, and worksheet-style sections.
- Every game now opens with a shared intro screen that explains the game before play begins.
- Hangman was fixed so wrong guesses now build the figure cumulatively instead of replacing the previous visible part.
- Hangman now draws a fuller figure with base, pole, beam, rope, head, body, both arms, and both legs.
- Hangman's loss condition now scales with the number of visible body parts, so the round ends after the full figure is revealed.
- A new `references/` folder was added with 5 downloaded PNG assets for stars and unicorns.

## File-By-File State

### `AGENTS.md`

This file contains repo instructions for future agents.

Current notes in it:

- Confirms the project is a static browser arcade.
- Confirms the main files and repo direction.
- States the intended direction: minimal dependencies, preserve the playful style, and keep desktop/mobile compatibility.
- Should be kept in sync with the current file list and gameplay behavior.

### `index.html`

This file contains the full page structure.

Current state:

- Defines the main landing page for Pixel Party.
- Loads multiple Google Fonts for the mixed-type visual style.
- Includes the hero section, intro section, game shelf, and supporting info cards.
- Shows 10 game cards in the main grid.
- Includes one reusable modal dialog for launching games.
- Stores each game UI inside a dedicated `<template>` block.

Game templates currently present:

- `template-ticTacToe`
- `template-connectFour`
- `template-checkers`
- `template-reversi`
- `template-memory`
- `template-pong`
- `template-snake`
- `template-simon`
- `template-hangman`
- `template-whack`

Notable behavior implied by the markup:

- Users can launch games from the hero button or game cards.
- Games are injected into the modal dynamically.
- The page is structured as a single static document.
- Every game now starts behind an explainer screen before gameplay begins.
- The Snake Duel template now includes an intro chooser before the canvas is shown.
- Snake Duel offers two start options: `2 Players` and `Vs AI`.

### `styles.css`

This file defines the entire visual system and responsive styling.

Current state:

- Uses CSS variables for the main palette, spacing, radii, and shadows.
- Establishes a newspaper puzzle-page theme with paper tones, dark ink lines, strong boxes, and black-and-white activity-sheet styling.
- Formats the landing page more like a printed activity page than a modern card-based homepage.
- Styles the hero, cards, modal, boards, buttons, and each game layout.
- Includes responsive adjustments for smaller screens.
- Includes basic motion via the `rise-in` animation when reduced motion is not requested.

Recent change recorded here:

- The Simon pads were made brighter and easier to read.
- `.simon-pad` now has higher default visibility and an inset shadow.
- `.simon-pad.active` now uses a stronger white glow and brighter active treatment.
- The base Simon color values for green, yellow, red, and blue were increased in intensity.
- The site-wide font stack now mixes a newspaper-style masthead serif with simple readable body text.
- The page shell, hero, game cards, info cards, and modal now use paper backgrounds, darker rule lines, squared-off controls, and flatter black-and-white styling.
- The homepage structure now uses edition metadata, a masthead-style header, boxed note areas, a lead story block, compact game boxes, and a fast-facts section.
- Shared intro screen styles were added for all games.
- Snake Duel now has dedicated styles for a pre-game mode selection screen.
- The mode cards are styled as large selectable panels inside the game modal.
- Hangman now uses real layered `.hangman-part` elements instead of one pseudo-element per state.
- The Hangman figure can now reveal arms and legs as later mistake stages.

### `app.js`

This file contains the modal system and all game logic.

Current app-level behavior:

- Defines `gameMeta` to map each game ID to its title, description, template, and initializer.
- Opens a selected game inside the modal.
- Shows a shared explainer/start screen before the actual game UI is mounted.
- Cleans up timers and event listeners when switching or closing games.
- Handles reset buttons through a shared helper.



  - Tracks wins horizontally, vertically, and diagonally.
- Checkers
  - Supports 2-player mode and vs-AI mode.
  - Includes forced captures, multi-jumps, and king promotion.
  - Uses a board-evaluation AI with minimax search.
- Reversi
  - Now uses a standard opening layout with the 4 center discs.
  - Only allows legal moves that capture opponent discs.
  - Flips discs in all 8 directions when enclosed.
  - Passes the turn when the opponent has no legal move.
  - Ends by counting black and white pieces to determine the winner.
- Memory Match
  - Uses shuffled icon pairs.
  - Tracks turns and clears when all matches are found.
- Pong Duel
  - Uses a canvas.
  - Runs 2-player controls on one keyboard.
  - Tracks score and ball resets.
- Snake Duel
  - Uses a canvas.
  - Supports `2 Players` and `Vs AI` modes.
  - Starts with the shared game intro, then a Snake-specific mode-selection screen.
  - In `2 Players`, green uses `WASD` and orange uses arrow keys.
  - In `2 Players`, the arrow-key controls no longer trigger browser page scrolling.
  - In `Vs AI`, green uses `WASD` and the orange snake is computer-controlled.
  - Ends on wall or body collision.
- Simon
  - Builds a growing random sequence.
  - Plays it back with timed pad flashes.
  - Checks player input against the sequence.
- Hangman
  - Uses a built-in uppercase word list.
  - Tracks guessed letters and mistake count.
  - Reveals the hangman figure cumulatively as mistakes increase.
  - The figure now includes base, pole, beam, rope, head, body, both arms, and both legs.
  - The round ends when the full figure has been revealed.
- Whack-a-Mole
  - Runs a 20-second round.
  - Moves the mole between holes on a timer.
  - Tracks the final score.

Implementation note:

- The memory icons appear to contain encoding issues in the source text and may render as malformed symbols depending on file encoding.

### `README.md`

This file gives the short project description and local run instructions.

Current state:

- Correctly says there is no build step.
- Correctly points users to open `index.html`.
- Correctly lists all 10 current games.
- Correctly lists the major code files, including `vercel.json`.
- Includes short notes about the static setup and modal-based gameplay.
- Should now stay aligned with the current repo better than before.

### `PROJECT_STATE.md`

This file records the current repo state and recent project changes.

Current state:

- Tracks the live game list and implementation notes.
- Summarizes major gameplay and UI changes.
- Should be updated whenever behavior changes materially.

### `references/`

This folder holds downloaded visual references.

Current contents:

- 3 star PNGs
- 2 unicorn PNGs
- Intended as local art/reference material, not active runtime assets

### `vercel.json`

This file contains static hosting rewrite rules.

Current state:

- Rewrites `/` to `index.html`.
- Rewrites every other path to `index.html`.
- This supports simple static hosting behavior for the single-page app.

## Known Issues And Gaps

- `app.js` contains likely encoding issues in the Memory Match icon array.
- There are no automated tests in the repo.
- There is no build or lint setup, which fits the project style but means verification is manual.
- Recent gameplay changes for Reversi, Snake Duel, and Hangman have not been browser-verified in this session.

## How To Run

1. Open `index.html` in a browser.
2. Click any game card or launch from the hero section.
3. Play inside the modal.

## Current Structure

- `AGENTS.md`: agent guidance and repo constraints
- `index.html`: single-page markup and game templates
- `styles.css`: theme, layout, responsive design, and component styling
- `app.js`: modal logic and all game implementations
- `README.md`: short human-facing project overview
- `PROJECT_STATE.md`: running record of current repo state and changes
- `references/`: local PNG reference assets
- `vercel.json`: static rewrite config

## Suggested Next Cleanup

- Fix the Memory Match symbol encoding if clean icons are important.
- Add a small browser-based verification pass for each game after major gameplay edits.
