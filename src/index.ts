/* ==========================================================
   CARD MATCH GAME - TYPESCRIPT
   ========================================================== */

/* ==========================================================
   1. GAME SETTINGS AND DOM ELEMENTS
   ========================================================== */

// Each game contains three pairs, giving us six cards total.
const TOTAL_PAIRS: number = 3;
const MAX_ATTEMPTS: number = 3;

// Get the HTML elements that TypeScript will update.
const cardGrid = document.querySelector<HTMLElement>("#card-grid");
const attemptsDisplay = document.querySelector<HTMLElement>("#attempts");
const messageDisplay = document.querySelector<HTMLElement>("#message");
const restartButton =
  document.querySelector<HTMLButtonElement>("#restart-button");

// Make sure all required HTML elements exist before starting.
if (!cardGrid || !attemptsDisplay || !messageDisplay || !restartButton) {
  throw new Error("One or more required game elements are missing.");
}

// Store the player's current game progress.
let attemptsRemaining: number = MAX_ATTEMPTS;
let matchedPairs: number = 0;

// Track the two cards selected during each turn.
let firstCard: HTMLButtonElement | null = null;
let secondCard: HTMLButtonElement | null = null;

// Prevent additional clicks while unmatched cards are visible.
let boardLocked: boolean = false;

// Identify the current game so old timers cannot affect a new one.
let gameId: number = 0;

/* ==========================================================
   2. CREATE AND SHUFFLE CARD VALUES
   ========================================================== */

// Create three different random values, then duplicate each
// value to produce three matching pairs.
function createCardValues(): number[] {
  const possibleValues: number[] = [2, 3, 4, 5, 6, 7, 8, 9, 10];

  // Randomize the possible values before choosing three.
  shuffleArray(possibleValues);

  const selectedValues = possibleValues.slice(0, TOTAL_PAIRS);

  // Each selected value appears twice.
  const cardValues = [...selectedValues, ...selectedValues];

  // Shuffle again so matching cards appear in random positions.
  return shuffleArray(cardValues);
}

// Fisher-Yates shuffle: swap each item with a random item.
// This gives every card position an equal chance during shuffling.
function shuffleArray<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [items[i], items[randomIndex]] = [items[randomIndex], items[i]];
  }

  return items;
}

/* ==========================================================
   3. DISPLAY THE SIX CARDS
   ========================================================== */

function displayCards(values: number[]): void {
  // Remove cards from the previous game.
  cardGrid!.replaceChildren();

  values.forEach((value: number, index: number) => {
    // Use a button so cards are accessible by mouse and keyboard.
    const card = document.createElement("button");

    card.type = "button";
    card.className = "card face-down";
    card.textContent = "?";
    card.dataset.value = String(value);
    card.setAttribute("aria-label", `Card ${index + 1}, face down`);

    // Each button remembers its own value through this listener.
    card.addEventListener("click", () => handleCardClick(card, value));

    cardGrid!.appendChild(card);
  });
}

/* ==========================================================
   4. HANDLE CARD SELECTIONS
   ========================================================== */

function handleCardClick(card: HTMLButtonElement, value: number): void {
  // Ignore clicks when the game is paused or the card is
  // already revealed.
  if (
    boardLocked ||
    card.classList.contains("matched") ||
    !card.classList.contains("face-down")
  ) {
    return;
  }

  // Reveal the selected card.
  card.classList.remove("face-down");
  card.textContent = String(value);
  card.setAttribute("aria-label", `Card showing ${value}`);

  // The first selection starts a turn.
  if (firstCard === null) {
    firstCard = card;
    return;
  }

  // The second selection completes an attempt.
  secondCard = card;
  attemptsRemaining--;
  attemptsDisplay!.textContent = String(attemptsRemaining);

  checkForMatch();
}

/* ==========================================================
   5. CHECK MATCHES AND GAME RESULTS
   ========================================================== */

function checkForMatch(): void {
  if (!firstCard || !secondCard) return;

  const first = firstCard;
  const second = secondCard;

  // Compare the values displayed on both cards.
  const isMatch = first.textContent === second.textContent;

  if (isMatch) {
    first.classList.add("matched");
    second.classList.add("matched");

    // Completed pairs can no longer be selected.
    first.disabled = true;
    second.disabled = true;

    matchedPairs++;
    resetSelections();

    // Once two pairs are found, the final pair is guaranteed.
    // Reveal those cards and count them as matched.
    if (matchedPairs === TOTAL_PAIRS - 1) {
      const remainingCards =
        cardGrid!.querySelectorAll<HTMLButtonElement>(".card.face-down");

      remainingCards.forEach((card) => {
        card.classList.remove("face-down");
        card.classList.add("matched");
        card.textContent = card.dataset.value ?? "?";
        card.setAttribute("aria-label", `Card showing ${card.textContent}`);
        card.disabled = true;
      });

      matchedPairs++;
    }

    // Check for victory before checking remaining attempts.
    if (matchedPairs === TOTAL_PAIRS) {
      endGame(true);
    } else if (attemptsRemaining === 0) {
      endGame(false);
    } else {
      messageDisplay!.textContent = "It's a match! Keep going!";
    }

    return;
  }

  // Unmatched cards stay visible briefly before flipping back.
  boardLocked = true;
  messageDisplay!.textContent = "Not a match!";

  const currentGame = gameId;

  setTimeout(() => {
    // Ignore this timer if the player started a new game.
    if (currentGame !== gameId) return;

    first.classList.add("face-down");
    second.classList.add("face-down");

    first.textContent = "?";
    second.textContent = "?";

    first.setAttribute("aria-label", "Card face down");
    second.setAttribute("aria-label", "Card face down");

    resetSelections();

    if (attemptsRemaining === 0) {
      endGame(false);
    } else {
      messageDisplay!.textContent = "Try another pair!";
    }
  }, 1000);
}

// Clear the selected cards after a completed attempt.
function resetSelections(): void {
  firstCard = null;
  secondCard = null;
  boardLocked = false;
}

// Announce the result and prevent further card selections.
function endGame(won: boolean): void {
  boardLocked = true;

  messageDisplay!.textContent = won
    ? "Congratulations! You matched all three pairs!"
    : "Game over! You've used all three attempts.";

  // Disable remaining cards until the next game begins.
  cardGrid!.querySelectorAll<HTMLButtonElement>(".card").forEach((card) => {
    card.disabled = true;
  });
}

/* ==========================================================
   6. START OR RESTART THE GAME
   ========================================================== */

function startNewGame(): void {
  // Invalidate timers belonging to earlier games.
  gameId++;

  // Reset all game progress.
  attemptsRemaining = MAX_ATTEMPTS;
  matchedPairs = 0;

  resetSelections();

  attemptsDisplay!.textContent = String(attemptsRemaining);
  messageDisplay!.textContent = "Choose two cards to find a match!";

  // Generate new values and display the shuffled cards.
  const values = createCardValues();
  displayCards(values);
}

// Allow the player to restart at any time.
restartButton.addEventListener("click", startNewGame);

// Start the first game when the page loads.
startNewGame();
