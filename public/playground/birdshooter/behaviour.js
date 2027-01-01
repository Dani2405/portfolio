const START_LIVES = 10;
const POINTS_PER_BIRD = 10;
const SPEED_GAIN_PER_KILL = 0.025;
const BIRD_SIZE = 100;
const BEST_SCORE_KEY = "birdShooterBest";

const screenDiv = document.getElementById("screen");
const titleDiv = document.getElementById("title");
const startMenu = document.getElementById("buttonContainer");
const gameInfo = document.getElementById("gameInfo");

let birds = [];
let score = 0;
let lives = START_LIVES;
let speedFactor = 1;
let nextSpawnIn = 0;
let lastFrame = 0;
let running = false;

/**
 * Start a new game, also used to play again after a game over
 */
function runGame() {
  birds.forEach(bird => bird.element.remove());
  birds = [];
  score = 0;
  lives = START_LIVES;
  speedFactor = 1;
  nextSpawnIn = 0;
  running = true;

  document.body.classList.add("playing");
  titleDiv.style.visibility = "hidden";
  startMenu.hidden = true;
  gameInfo.hidden = false;
  updateGameInfo();

  lastFrame = performance.now();
  requestAnimationFrame(tick);
}

/**
 * Advance the game by one frame, independent of the display's refresh rate
 */
function tick(now) {
  if (!running)
    return;

  // Limits the jump after the tab was in the background
  const seconds = Math.min(Math.max(now - lastFrame, 0) / 1000, 0.1);
  lastFrame = now;

  nextSpawnIn -= seconds;
  if (nextSpawnIn <= 0) {
    spawnBird();
    nextSpawnIn = randomBetween(0.3, 0.9);
  }

  moveBirds(seconds);
  requestAnimationFrame(tick);
}

/**
 * Add a bird at a random height, just outside the left edge
 */
function spawnBird() {
  const element = document.createElement("div");
  element.className = "bird";
  element.style.top = randomBetween(0, Math.max(screenDiv.offsetHeight - BIRD_SIZE, 0)) + "px";

  const bird = { element: element, x: -BIRD_SIZE };
  element.addEventListener("pointerdown", () => killBird(bird));
  element.style.transform = "translateX(" + bird.x + "px)";

  birds.push(bird);
  screenDiv.appendChild(element);
}

/**
 * Move all birds and take a life for each one that escapes on the right
 */
function moveBirds(seconds) {
  const width = screenDiv.offsetWidth;
  const distance = Math.max(width / 9, 110) * speedFactor * seconds;

  birds.forEach(bird => {
    bird.x += distance;
    bird.element.style.transform = "translateX(" + bird.x + "px)";
  });

  const escaped = birds.filter(bird => bird.x > width);
  if (escaped.length === 0)
    return;

  escaped.forEach(bird => bird.element.remove());
  birds = birds.filter(bird => bird.x <= width);
  lives = Math.max(lives - escaped.length, 0);
  updateGameInfo();

  if (lives === 0)
    endGame();
}

/**
 * Remove a hit bird, add points and speed up the game
 */
function killBird(bird) {
  if (!running || !birds.includes(bird))
    return;

  birds = birds.filter(other => other !== bird);
  bird.element.classList.add("hit");
  setTimeout(() => bird.element.remove(), 300);

  score += POINTS_PER_BIRD;
  speedFactor += SPEED_GAIN_PER_KILL;
  updateGameInfo();
}

/**
 * Stop the game, save the best score and show the play button again
 */
function endGame() {
  running = false;
  saveBestScore(Math.max(score, loadBestScore()));
  updateGameInfo();

  birds.forEach(bird => bird.element.remove());
  birds = [];
  document.body.classList.remove("playing");
  titleDiv.textContent = "Game Over!";
  titleDiv.style.visibility = "visible";
  startMenu.hidden = false;
}

/**
 * Show the current score, best score and lives
 */
function updateGameInfo() {
  document.getElementById("gameScore").textContent = score;
  document.getElementById("gameBest").textContent = Math.max(score, loadBestScore());
  document.getElementById("gameLives").textContent = lives;
}

/**
 * Best score of this browser, 0 if there is none or storage is blocked
 */
function loadBestScore() {
  try {
    return Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
  } catch (e) {
    return 0;
  }
}

function saveBestScore(best) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, best);
  } catch (e) {
    // The game also works without a saved score
  }
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

document.getElementById("playButton").addEventListener("click", runGame);
