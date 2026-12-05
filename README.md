# Card Match Game

A browser-based memory matching game developed using HTML, TypeScript, and SASS.

## Project Overview

The Card Match game challenges players to identify matching pairs of cards within a limited number of attempts.

Each game includes six cards representing three randomly selected matching pairs. Players reveal two cards at a time to determine whether their values match.

## Features

- Six interactive cards containing three matching pairs.
- Randomized card values and positions for each new game.
- Three attempts per game.
- Matching cards remain revealed.
- Nonmatching cards flip face down after a short delay.
- The final pair is automatically revealed when the first two pairs have been matched.
- Win and loss messages based on the game results.
- A Start Over button that resets and reshuffles the cards.
- Responsive styling for different screen sizes.

## Technologies Used

- **HTML5:** Structures the game interface.
- **TypeScript:** Handles card creation, shuffling, game logic, and user interactions.
- **SASS (SCSS):** Organizes the game's styling and responsive layout.
- **Node.js and npm:** Manage development dependencies.

## Project Structure

```text
MorenoSamantha_CardMatch/
├── src/
│   ├── images/
│   │   └── card-flip-card-image.png
│   ├── index.html
│   ├── index.ts
│   └── styles.scss
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

The `dist/` folder is generated during compilation and is excluded from version control.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MorenoSamantha-FS/MorenoSamantha_CardMatch.git
```

Navigate into the project directory:

```bash
cd MorenoSamantha_CardMatch
```

### 2. Install dependencies

```bash
npm install
```

This installs TypeScript and SASS using the project's dependency configuration.

### 3. Compile TypeScript

```bash
npx tsc
```

This compiles `src/index.ts` into `dist/index.js`.

### 4. Compile SASS

```bash
npx sass src/styles.scss dist/styles.css
```

This compiles the stylesheet into CSS inside the `dist/` directory.

### 5. Run the application

Start a local web server from the project's root directory:

```bash
npx serve .
```

Open the local URL displayed in the terminal and navigate to `/src/`.

For example, if the server uses port 3000:

```text
http://localhost:3000/src/
```

## How to Play

1. Select two face-down cards to reveal their values.
2. If the cards match, they remain face up.
3. If the cards do not match, they flip face down after one second.
4. Each pair of selections counts as one attempt.
5. Match two pairs within three attempts to automatically reveal the remaining pair and win.
6. If all three attempts are used without completing the required matches, the game ends.
7. Select **Start Over!** to begin another randomized game.

## Game Logic

The game uses a Fisher-Yates shuffle to randomize the card values and positions.

TypeScript manages the current selections, matches, remaining attempts, and game status. A temporary board lock prevents additional selections while unmatched cards are displayed.

A game identifier prevents delayed card-flip operations from affecting a newly started game.

## Design Resources

The playing-card image and visual style guide were provided with the Full Sail University assignment.

The game uses Open Sans typography and the supplied green and blue color palette.

## Author

Samantha Moreno

Full Sail University | Web Development
