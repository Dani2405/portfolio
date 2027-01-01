const GRID = 100;       // cells per side, the network was trained with this size
const BLOCK = 5;        // cells per drawing block, as wide as the robot
const ROOM_COUNT = 11;
const TRAINING_EPISODES = [1000, 600, 200]; // one file per entry in the models folder, latest first, the first one is selected at the start
const DRIVERS = { both: "AI + pathfinding", ai: "AI only", random: "Random" };

const COLORS = {
  outside: [15, 16, 17],
  wall: [159, 177, 184],
  unseen: [52, 62, 66],
  seen: [86, 102, 109],
  cleaned: [65, 201, 136]
};

const RESULT_TEXTS = {
  clean: "Everything is clean!",
  home: "Done: back at the base, and all the dirt it could find and reach is gone.",
  homeLowBattery: "The battery got low, so the robot went back to its base.",
  batteryEmpty: "The battery ran out before the robot got home.",
  timeLimit: "Time is up."
};

const canvas = document.getElementById("roomCanvas");
const context = canvas.getContext("2d");
const roomSelect = document.getElementById("roomSelect");
const modelSelect = document.getElementById("modelSelect");
const startButton = document.getElementById("startButton");
const resetButton = document.getElementById("resetButton");
const statusText = document.getElementById("status");

// One pixel per cell, scaled up when it's drawn on the canvas
const pixels = document.createElement("canvas");
pixels.width = pixels.height = GRID;
const pixelContext = pixels.getContext("2d");
const pixelData = pixelContext.createImageData(GRID, GRID);

let brain = null;
let room = null;
let base = null;
let bot = null;
let running = false;
let results = {};
let lastBlock = null;

/**
 * A room without walls inside
 */
function emptyRoom() {
  return {
    width: GRID,
    height: GRID,
    walkable: new Uint8Array(GRID * GRID).fill(1),
    walls: new Uint8Array(GRID * GRID),
    cost: new Float32Array(GRID * GRID).fill(1)
  };
}

/**
 * Read a room image: black is a wall, transparent is outside, gray floor uses more battery
 */
async function loadRoom(url) {
  const response = await fetch(url);
  const image = await createImageBitmap(await response.blob(), { colorSpaceConversion: "none" });
  const reader = document.createElement("canvas");
  reader.width = reader.height = GRID;
  const readerContext = reader.getContext("2d");
  readerContext.drawImage(image, 0, 0);
  const data = readerContext.getImageData(0, 0, GRID, GRID).data;

  const loaded = emptyRoom();
  for (let cell = 0; cell < GRID * GRID; cell++) {
    const [red, green, blue, alpha] = data.subarray(cell * 4, cell * 4 + 4);
    const isBlack = red + green + blue === 0;
    const isWhite = red + green + blue === 765;

    loaded.walkable[cell] = alpha > 0 && !isBlack ? 1 : 0;
    loaded.walls[cell] = alpha > 0 && isBlack ? 1 : 0;
    if (loaded.walkable[cell] && !isWhite)
      loaded.cost[cell] = (0.299 * red + 0.587 * green + 0.114 * blue) / 255 * 10;
  }
  return loaded;
}

function getOption(name) {
  return document.querySelector("input[name='" + name + "']:checked").value;
}

function robotFits(x, y) {
  return bodyFits(room, cell => room.walkable[cell] === 1, x, y);
}

/**
 * Closest position to a cell where the whole robot fits, null if there is none within the distance
 */
function findBasePosition(x, y, maxDistance) {
  let best = null;
  let bestDistance = maxDistance;

  for (let cell = 0; cell < GRID * GRID; cell++) {
    const cx = cell % GRID;
    const cy = (cell - cx) / GRID;
    const distance = Math.hypot(cx - x, cy - y);
    if (distance <= bestDistance && (!best || distance < bestDistance) && robotFits(cx, cy)) {
      best = { x: cx, y: cy };
      bestDistance = distance;
    }
  }
  return best;
}

/**
 * Share of the floor that the robot can reach from its base
 */
function reachableShare() {
  const isFree = cell => room.walkable[cell] === 1;
  const visited = new Uint8Array(GRID * GRID);
  const covered = new Uint8Array(GRID * GRID);
  const queue = [[base.x, base.y]];
  visited[base.y * GRID + base.x] = 1;

  while (queue.length > 0) {
    const [x, y] = queue.pop();
    BODY.forEach(([dx, dy]) => covered[(y + dy) * GRID + x + dx] = 1);
    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([dx, dy]) => {
      const cell = (y + dy) * GRID + x + dx;
      if (!visited[cell] && bodyFits(room, isFree, x + dx, y + dy)) {
        visited[cell] = 1;
        queue.push([x + dx, y + dy]);
      }
    });
  }

  const count = cells => cells.reduce((sum, cell) => sum + cell, 0);
  return count(covered) / count(room.walkable);
}

/**
 * Load the trained network that is selected in the dropdown
 */
async function selectModel() {
  const episodes = modelSelect.value;
  brain = null;
  if (room)
    resetRun();

  try {
    const response = await fetch("/playground/vacuum/models/" + episodes + ".bin");
    if (!response.ok)
      throw new Error("HTTP " + response.status);
    const weights = new Float32Array(await response.arrayBuffer());
    if (modelSelect.value !== episodes)
      return;
    brain = new Brain(weights);
    if (room)
      render();
  } catch (e) {
    if (modelSelect.value === episodes)
      statusText.textContent = "The trained network could not be loaded.";
  }
}

/**
 * Put the robot back on its base and check if the room can be cleaned
 */
function resetRun() {
  running = false;
  bot = null;

  if (!base || !robotFits(base.x, base.y)) {
    statusText.textContent = "There is no space for the base. Choose \"Base\" and tap a free spot.";
  } else {
    const unreachable = Math.round((1 - reachableShare()) * 100);
    statusText.textContent = unreachable >= 3
      ? "Ready, but the robot can't reach " + unreachable + "% of the floor."
      : "Ready. Draw on the map or press start.";
  }
  render();
}

/**
 * A changed room or base makes earlier results meaningless
 */
function roomChanged() {
  results = {};
  renderResults();
  resetRun();
}

function startRun() {
  bot = new VacuumBot(room, base.x, base.y, Math.floor(Math.random() * 8), getOption("driver") === "both");
  bot.driver = getOption("driver");
  bot.label = DRIVERS[bot.driver] + (bot.driver === "random" ? "" : ", ~" + modelSelect.value + " episodes");
  running = true;
  requestAnimationFrame(runFrame);
}

function runFrame() {
  if (!running)
    return;

  const steps = Number(getOption("speed"));
  for (let i = 0; i < steps && !bot.result; i++)
    bot.step(bot.driver === "random" ? Math.floor(Math.random() * 5) : brain.decide(bot.state));

  if (bot.result) {
    running = false;
    results[bot.label] = bot.coverage;
    statusText.textContent = RESULT_TEXTS[bot.result];
    renderResults();
  } else {
    setRunningStatus();
    requestAnimationFrame(runFrame);
  }
  render();
}

function setRunningStatus() {
  let text = bot.driver === "random" ? "Moving at random." : "The AI is driving.";
  if (bot.returningHome)
    text = bot.returnReason === "done" ? "All known dirt is gone, driving home." : "The battery is low, driving home.";
  else if (bot.fetchingSpot)
    text = "Pathfinding is driving to a missed spot.";

  // Writing the same text again would make screen readers repeat it
  if (statusText.textContent !== text)
    statusText.textContent = text;
}

function percent(share) {
  return (Math.floor(share * 1000) / 10).toFixed(1) + "%";
}

function renderResults() {
  const list = document.getElementById("resultList");
  list.replaceChildren(...Object.keys(results).sort((a, b) => results[b] - results[a]).map(label => {
    const item = document.createElement("li");
    item.textContent = label + ": " + percent(results[label]);
    return item;
  }));
  document.getElementById("results").hidden = list.children.length === 0;
}

function cellColor(cell) {
  if (!room.walkable[cell])
    return room.walls[cell] ? COLORS.wall : COLORS.outside;
  if (bot && bot.cleaned[cell])
    return COLORS.cleaned;
  return !bot || bot.map[cell] === OPEN ? COLORS.seen : COLORS.unseen;
}

/**
 * Draw the map, the planned route, the base and the robot
 */
function render() {
  const scale = canvas.width / GRID;
  const center = value => (value + 0.5) * scale;

  for (let cell = 0; cell < GRID * GRID; cell++) {
    // Floor that uses more battery is a bit darker
    const shade = room.cost[cell] > 1 && room.walkable[cell] ? 0.75 : 1;
    const color = cellColor(cell);
    pixelData.data.set([color[0] * shade, color[1] * shade, color[2] * shade, 255], cell * 4);
  }
  pixelContext.putImageData(pixelData, 0, 0);
  context.imageSmoothingEnabled = false;
  context.drawImage(pixels, 0, 0, canvas.width, canvas.height);

  if (!bot)
    drawGrid(scale);

  if (bot && bot.path.length > 1) {
    context.beginPath();
    bot.path.forEach(cell => context.lineTo(center(cell % GRID), center(Math.floor(cell / GRID))));
    context.strokeStyle = "#ffd34d";
    context.lineWidth = scale / 2;
    context.stroke();
  }

  if (base) {
    context.strokeStyle = "#5DBEFF";
    context.lineWidth = scale * 0.8;
    context.strokeRect(center(base.x) - scale * 3, center(base.y) - scale * 3, scale * 6, scale * 6);
  }

  const robot = bot || (base && { x: base.x, y: base.y, heading: 0 });
  if (robot)
    drawRobot(center(robot.x), center(robot.y), robot.heading, scale);

  document.getElementById("coverage").textContent = percent(bot ? bot.coverage : 0);
  document.getElementById("battery").textContent = (bot ? Math.max(Math.ceil(bot.battery / MAX_BATTERY * 100), 0) : 100) + "%";
  startButton.textContent = running ? "Pause" : bot && !bot.result ? "Continue" : "Start";
  startButton.disabled = !brain || !base || !robotFits(base.x, base.y);
}

function drawGrid(scale) {
  context.strokeStyle = "rgba(15, 16, 17, .35)";
  context.lineWidth = 1;
  context.beginPath();
  for (let i = BLOCK; i < GRID; i += BLOCK) {
    context.moveTo(i * scale, 0);
    context.lineTo(i * scale, canvas.height);
    context.moveTo(0, i * scale);
    context.lineTo(canvas.width, i * scale);
  }
  context.stroke();
}

function drawRobot(x, y, heading, scale) {
  const angle = heading * Math.PI / 4;

  context.beginPath();
  context.arc(x, y, scale * 2.5, 0, Math.PI * 2);
  context.fillStyle = "#f4f7f8";
  context.fill();
  context.strokeStyle = "#111415";
  context.lineWidth = scale / 2;
  context.stroke();

  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + Math.sin(angle) * scale * 2.2, y - Math.cos(angle) * scale * 2.2);
  context.stroke();
}

/**
 * Cell under the pointer
 */
function pointerCell(event) {
  const box = canvas.getBoundingClientRect();
  const toCell = (position, size) => Math.min(Math.max(Math.floor(position / size * GRID), 0), GRID - 1);
  return {
    x: toCell(event.clientX - box.x - canvas.clientLeft, canvas.clientWidth),
    y: toCell(event.clientY - box.y - canvas.clientTop, canvas.clientHeight)
  };
}

/**
 * Fill one drawing block with wall or floor
 */
function paintBlock(blockX, blockY, isWall) {
  for (let y = blockY * BLOCK; y < (blockY + 1) * BLOCK; y++) {
    for (let x = blockX * BLOCK; x < (blockX + 1) * BLOCK; x++) {
      const cell = y * GRID + x;
      room.walls[cell] = isWall ? 1 : 0;
      room.walkable[cell] = isWall ? 0 : 1;
      room.cost[cell] = 1;
    }
  }
}

/**
 * Draw all blocks between the last and the current pointer position, so that fast strokes have no gaps
 */
function paint(event) {
  const cell = pointerCell(event);

  if (getOption("tool") === "base") {
    const position = findBasePosition(cell.x, cell.y, BLOCK * 2);
    if (position)
      base = position;
    roomChanged();
    if (!position)
      statusText.textContent = "The robot doesn't fit there, it is as wide as one square of the grid.";
    return;
  }

  const block = { x: Math.floor(cell.x / BLOCK), y: Math.floor(cell.y / BLOCK) };
  const from = lastBlock || block;
  const steps = Math.max(Math.abs(block.x - from.x), Math.abs(block.y - from.y), 1);
  for (let i = 0; i <= steps; i++) {
    const x = Math.round(from.x + (block.x - from.x) * i / steps);
    const y = Math.round(from.y + (block.y - from.y) * i / steps);
    paintBlock(x, y, getOption("tool") === "wall");
  }
  lastBlock = block;
  roomChanged();
}

async function selectRoom() {
  const selected = roomSelect.value;
  running = false;

  try {
    const loaded = selected === "empty" ? emptyRoom() : await loadRoom("/playground/vacuum/rooms/room" + selected + ".png");
    if (roomSelect.value !== selected)
      return;
    room = loaded;
    base = findBasePosition(GRID / 2, GRID / 2, GRID);
    roomChanged();
  } catch (e) {
    statusText.textContent = "This room could not be loaded.";
  }
}

/**
 * Event listeners
 */
canvas.addEventListener("pointerdown", event => {
  if (event.button !== 0 || !room)
    return;
  canvas.setPointerCapture(event.pointerId);
  lastBlock = null;
  paint(event);
});

canvas.addEventListener("pointermove", event => {
  if (canvas.hasPointerCapture(event.pointerId))
    paint(event);
});

startButton.addEventListener("click", () => {
  if (running) {
    running = false;
    statusText.textContent = "Paused.";
    render();
  } else if (bot && !bot.result) {
    running = true;
    requestAnimationFrame(runFrame);
  } else {
    startRun();
  }
});

resetButton.addEventListener("click", () => room && resetRun());
roomSelect.addEventListener("change", selectRoom);
modelSelect.addEventListener("change", selectModel);

// Another driver starts from the base again, otherwise the results would be mixed
document.querySelectorAll("input[name='driver']").forEach(input => {
  input.addEventListener("change", () => room && resetRun());
});

/**
 * Init
 */
async function initVacuum() {
  roomSelect.add(new Option("Empty, draw your own", "empty"));
  for (let i = 1; i <= ROOM_COUNT; i++)
    roomSelect.add(new Option("Training room " + i, i));
  roomSelect.value = "1";
  await selectRoom();

  TRAINING_EPISODES.forEach(episodes => modelSelect.add(new Option("~" + episodes + " episodes", episodes)));
  modelSelect.selectedIndex = 0;
  await selectModel();
}

initVacuum();
