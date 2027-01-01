/*
 * Browser version of the vacuum-bot simulation (main.py), without the rewards that only training needs.
 * The moves have to stay identical to the Python version, otherwise the trained network gets inputs it doesn't know.
 */

// Index = heading, in steps of 45°: N, NE, E, SE, S, SW, W, NW
const HEADINGS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];

// The body is a 3x3 core plus one cell on each side
const CORE = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 0], [0, 1], [1, -1], [1, 0], [1, 1]];
const ARMS = [[0, -2], [0, 2], [-2, 0], [2, 0]];
const BODY = CORE.concat(ARMS);

// Cells that get cleaned per heading: the front two rows of the core and the arms at the front and sides
const STRIPS = HEADINGS.map(([dx, dy]) => {
  const ahead = ([x, y]) => x * dx + y * dy;
  return CORE.slice().sort((a, b) => ahead(b) - ahead(a)).slice(0, 6).concat(ARMS.filter(arm => ahead(arm) >= 0));
});

const SENSOR_RANGE = 10;
const MAX_BATTERY = 8000;
const BATTERY_MARGIN = 1200;
const MAX_STEPS = 10000;
const SEARCH_LIMIT = 300;
const STAGNATION_LIMIT = 100;
const SQRT2_32 = Math.fround(Math.SQRT2);

const UNKNOWN = 0;
const OPEN = 1;
const WALL = 2;

/**
 * The trained network: 16 inputs, two hidden layers with 128 neurons, 5 actions
 */
class Brain {
  constructor(weights) {
    let offset = 0;
    const next = length => weights.subarray(offset, offset += length);

    this.layers = [[16, 128], [128, 128], [128, 5]].map(([inputs, outputs]) => ({
      inputs: inputs,
      weights: next(inputs * outputs),
      bias: next(outputs),
      result: new Float32Array(outputs)
    }));
  }

  /**
   * Action with the highest value for the given sensor inputs
   */
  decide(state) {
    let values = state;

    this.layers.forEach((layer, index) => {
      for (let o = 0; o < layer.result.length; o++) {
        let sum = layer.bias[o];
        for (let i = 0; i < layer.inputs; i++)
          sum += layer.weights[o * layer.inputs + i] * values[i];
        layer.result[o] = index < 2 ? Math.max(sum, 0) : sum;
      }
      values = layer.result;
    });

    return values.indexOf(Math.max(...values));
  }
}

/**
 * Priority queue for the path searches, equal costs are ordered by cell
 */
class PathQueue {
  constructor() {
    this.items = [];
  }

  before(a, b) {
    return a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  }

  push(cost, cell) {
    const items = this.items;
    let i = items.push([cost, cell]) - 1;

    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!this.before(items[i], items[parent]))
        break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items;
    const first = items[0];
    const last = items.pop();

    if (items.length > 0) {
      items[0] = last;
      let i = 0;
      while (true) {
        let smallest = i;
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < items.length && this.before(items[child], items[smallest]))
            smallest = child;
        }
        if (smallest === i)
          break;
        [items[i], items[smallest]] = [items[smallest], items[i]];
        i = smallest;
      }
    }
    return first;
  }
}

/**
 * Check if the whole body fits at a position
 */
function bodyFits(room, isFree, x, y) {
  return BODY.every(([dx, dy]) => {
    const cx = x + dx;
    const cy = y + dy;
    return cx >= 0 && cx < room.width && cy >= 0 && cy < room.height && isFree(cy * room.width + cx);
  });
}

class VacuumBot {
  /**
   * room: width, height, walkable (1 = floor) and cost (battery use per cell)
   * usePathfinding: take over from the network for missed spots and the way home
   */
  constructor(room, x, y, heading, usePathfinding) {
    const size = room.width * room.height;

    this.room = room;
    this.x = this.previousX = this.baseX = x;
    this.y = this.previousY = this.baseY = y;
    this.heading = heading;
    this.usePathfinding = usePathfinding;

    this.floorCells = room.walkable.reduce((sum, cell) => sum + cell, 0);
    this.cleaned = new Uint8Array(size);
    this.cleanedCount = 0;
    this.previousCleanedCount = 0;
    this.traversed = new Uint8Array(size);
    this.map = new Uint8Array(size);

    this.battery = MAX_BATTERY;
    this.steps = 0;
    this.lastMoveDiagonal = false;
    this.moveBlocked = false;
    this.stepsSinceMove = 0;
    this.stepsSinceProgress = 0;

    this.returningHome = false;
    this.returnReason = null;
    this.fetchingSpot = false;
    this.path = [];
    this.homeCostBound = 0;
    this.homeCostIsFloat32 = false;
    this.result = null;

    this.occupy();
    this.clean();
    this.markCleaned(this.index(x, y));
    this.previousCleanedCount = this.cleanedCount;
    this.state = this.readSensors();
  }

  index(x, y) {
    return y * this.room.width + x;
  }

  isInside(x, y) {
    return x >= 0 && x < this.room.width && y >= 0 && y < this.room.height;
  }

  isFloor(x, y) {
    return this.isInside(x, y) && this.room.walkable[this.index(x, y)] === 1;
  }

  get coverage() {
    return this.cleanedCount / this.floorCells;
  }

  markCleaned(cell) {
    this.map[cell] = OPEN;
    if (!this.cleaned[cell]) {
      this.cleaned[cell] = 1;
      this.cleanedCount++;
    }
  }

  /**
   * Everything under the body is known to be open and safe for the way home
   */
  occupy() {
    BODY.forEach(([dx, dy]) => {
      const cell = this.index(this.x + dx, this.y + dy);
      this.map[cell] = OPEN;
      this.traversed[cell] = 1;
    });
  }

  clean() {
    STRIPS[this.heading].forEach(([dx, dy]) => {
      if (this.isFloor(this.x + dx, this.y + dy))
        this.markCleaned(this.index(this.x + dx, this.y + dy));
    });
  }

  /**
   * Check a move of the body's center, diagonal moves need at least one open side
   */
  canMove(isFree, x, y, heading) {
    const [dx, dy] = HEADINGS[heading];
    if (!this.isInside(x + dx, y + dy))
      return false;
    if (heading % 2 === 1 && !isFree(this.index(x, y + dy)) && !isFree(this.index(x + dx, y)))
      return false;
    return bodyFits(this.room, isFree, x + dx, y + dy);
  }

  /**
   * Returns false if something is in the way, the bump then adds the obstacle to the map
   */
  moveForward() {
    const [dx, dy] = HEADINGS[this.heading];
    const x = this.x + dx;
    const y = this.y + dy;

    if (!this.isInside(x, y))
      return false;

    if (!this.canMove(cell => this.room.walkable[cell] === 1, this.x, this.y, this.heading)) {
      BODY.map(([bx, by]) => [x + bx, y + by]).concat([[x, this.y], [this.x, y]]).forEach(([cx, cy]) => {
        if (this.isInside(cx, cy) && !this.isFloor(cx, cy))
          this.map[this.index(cx, cy)] = WALL;
      });
      return false;
    }

    this.x = x;
    this.y = y;
    this.lastMoveDiagonal = this.heading % 2 === 1;
    this.occupy();
    this.clean();
    return true;
  }

  /**
   * Look along one direction. Returns the free distance and the distance to the first dirty cell, 0 if there is none
   */
  look(direction) {
    const [dx, dy] = HEADINGS[direction];
    let x = this.x;
    let y = this.y;
    let free = 0;
    let dirty = 0;

    while (free < SENSOR_RANGE) {
      if (direction % 2 === 1 && !this.isFloor(x, y + dy) && !this.isFloor(x + dx, y))
        break;

      x += dx;
      y += dy;
      if (!this.isInside(x, y))
        break;

      const cell = this.index(x, y);
      if (!this.room.walkable[cell]) {
        this.map[cell] = WALL;
        break;
      }

      this.map[cell] = OPEN;
      free++;
      if (dirty === 0 && !this.cleaned[cell])
        dirty = free;
    }

    return { free: free / SENSOR_RANGE, dirty: dirty / SENSOR_RANGE };
  }

  /**
   * The 16 inputs of the network, diagonal directions are only used for the map
   */
  readSensors() {
    const angle = this.heading * Math.PI / 4;
    const views = HEADINGS.map((_, offset) => this.look((this.heading + offset) % 8));
    const [front, right, back, left] = [views[0], views[2], views[4], views[6]];

    return Float32Array.of(
      this.x / Math.max(1, this.room.width - 1),
      this.y / Math.max(1, this.room.height - 1),
      (Math.sin(angle) + 1) / 2,
      (Math.cos(angle) + 1) / 2,
      this.battery / MAX_BATTERY,
      front.free, right.free, back.free, left.free,
      front.free === 0 ? 1 : 0,
      this.moveBlocked ? 1 : 0,
      this.x !== this.previousX || this.y !== this.previousY ? 1 : 0,
      front.dirty, right.dirty, back.dirty, left.dirty
    );
  }

  /**
   * Check if the known map still has dirt that is connected to the robot's position
   */
  knowsReachableDirt() {
    const isOpen = cell => this.map[cell] === OPEN;
    const start = this.index(this.x, this.y);
    if (!this.cleaned[start])
      return true;

    const visited = new Uint8Array(this.map.length);
    visited[start] = 1;
    let frontier = [start];

    for (let distance = 1; distance < SEARCH_LIMIT && frontier.length > 0; distance++) {
      const next = [];
      for (const cell of frontier) {
        const x = cell % this.room.width;
        const y = (cell - x) / this.room.width;

        for (let heading = 0; heading < 8; heading++) {
          const [dx, dy] = HEADINGS[heading];
          if (!this.isInside(x + dx, y + dy))
            continue;

          const target = this.index(x + dx, y + dy);
          if (visited[target] || !isOpen(target))
            continue;
          if (heading % 2 === 1 && !isOpen(this.index(x, y + dy)) && !isOpen(this.index(x + dx, y)))
            continue;
          if (!this.cleaned[target])
            return true;

          visited[target] = 1;
          next.push(target);
        }
      }
      frontier = next;
    }
    return false;
  }

  /**
   * Shortest way back to the base over cells the robot has already driven on
   */
  findWayHome() {
    const isFree = cell => this.traversed[cell] === 1;
    const start = this.index(this.x, this.y);
    const goal = this.index(this.baseX, this.baseY);
    if (!bodyFits(this.room, isFree, this.x, this.y))
      return null;
    if (start === goal)
      return { cost: 0, path: [start], exact: true };

    const best = new Map([[start, 0]]);
    const cameFrom = new Map();
    const queue = new PathQueue();
    queue.push(0, start);

    while (queue.items.length > 0) {
      const [cost, cell] = queue.pop();
      if (cost > best.get(cell))
        continue;
      if (cell === goal)
        return { cost: cost, path: this.tracePath(cameFrom, cell) };

      const x = cell % this.room.width;
      const y = (cell - x) / this.room.width;
      for (let heading = 0; heading < 8; heading++) {
        if (!this.canMove(isFree, x, y, heading))
          continue;

        const target = this.index(x + HEADINGS[heading][0], y + HEADINGS[heading][1]);
        const edge = heading % 2 === 1 ? Math.fround(this.room.cost[target] * SQRT2_32) : this.room.cost[target];
        // Single precision like in the Python version, so that equal routes are resolved the same way
        const newCost = Math.fround(cost + edge);
        if (!best.has(target) || newCost < best.get(target)) {
          best.set(target, newCost);
          cameFrom.set(target, cell);
          queue.push(newCost, target);
        }
      }
    }
    return null;
  }

  /**
   * Cheapest route whose last move cleans a known dirty cell. Unknown cells count as open
   */
  findWayToDirt() {
    const notWall = cell => this.map[cell] !== WALL;
    const isDirty = (x, y) => this.isInside(x, y) &&
      this.map[this.index(x, y)] === OPEN && !this.cleaned[this.index(x, y)];
    const fits = new Map();
    const fitsAt = (x, y) => {
      const cell = this.index(x, y);
      if (!fits.has(cell))
        fits.set(cell, bodyFits(this.room, notWall, x, y));
      return fits.get(cell);
    };

    const start = this.index(this.x, this.y);
    const best = new Map([[start, 0]]);
    const cameFrom = new Map();
    const queue = new PathQueue();
    queue.push(0, start);
    let goalCost = Infinity;
    let goalMove = null;

    while (queue.items.length > 0) {
      const [cost, cell] = queue.pop();
      if (cost >= goalCost)
        break;
      if (cost > best.get(cell))
        continue;

      const x = cell % this.room.width;
      const y = (cell - x) / this.room.width;
      for (let heading = 0; heading < 8; heading++) {
        const nx = x + HEADINGS[heading][0];
        const ny = y + HEADINGS[heading][1];
        if (!fitsAt(nx, ny))
          continue;

        const target = this.index(nx, ny);
        let edge = this.room.cost[target];
        if (heading % 2 === 1) {
          if (!notWall(this.index(x, ny)) && !notWall(this.index(nx, y)))
            continue;
          edge *= Math.SQRT2;
        }

        const newCost = cost + edge;
        if (newCost < goalCost && STRIPS[heading].some(([dx, dy]) => isDirty(nx + dx, ny + dy))) {
          goalCost = newCost;
          goalMove = [cell, target];
        }
        if (!best.has(target) || newCost < best.get(target)) {
          best.set(target, newCost);
          cameFrom.set(target, cell);
          queue.push(newCost, target);
        }
      }
    }

    return goalMove ? this.tracePath(cameFrom, goalMove[0]).concat(goalMove[1]) : null;
  }

  tracePath(cameFrom, cell) {
    const path = [cell];
    while (cameFrom.has(path[0]))
      path.unshift(cameFrom.get(path[0]));
    return path;
  }

  /**
   * Decide if the pathfinding has to take over, to fetch a missed spot or to go home
   */
  planRoute() {
    let done = !this.knowsReachableDirt();
    let batteryLow = false;

    // The exact search is slow, so it only runs once the upper bound says the battery might be low
    if (this.battery <= this.homeCostBound + BATTERY_MARGIN) {
      const home = this.findWayHome();
      if (home) {
        this.homeCostBound = home.cost;
        this.homeCostIsFloat32 = !home.exact;
        batteryLow = this.battery <= home.cost + BATTERY_MARGIN;
      }
    }

    const stalled = this.stepsSinceProgress >= STAGNATION_LIMIT || this.stepsSinceMove >= 20;
    if (stalled && !this.fetchingSpot && !done && !batteryLow) {
      const path = this.findWayToDirt();
      if (path) {
        this.fetchingSpot = true;
        this.path = path;
      } else {
        done = true;
      }
    }

    if (done || batteryLow) {
      const home = this.findWayHome();
      if (home) {
        this.returningHome = true;
        this.returnReason = done ? "done" : "battery";
        this.fetchingSpot = false;
        this.path = home.path;
      }
    }
  }

  /**
   * Turn towards the next cell of the planned route, or drive once the heading is right
   */
  followPath(action) {
    const cell = this.path[1];
    const x = cell % this.room.width;
    const y = (cell - x) / this.room.width;
    const target = HEADINGS.findIndex(([dx, dy]) => dx === x - this.x && dy === y - this.y);
    if (target === -1)
      return action;

    const turn = (target - this.heading + 8) % 8;
    return turn === 0 ? 0 : turn <= 4 ? 4 : 3;
  }

  /**
   * Turn towards the closest direction that is known to be free
   */
  turnAwayFromObstacle() {
    const turns = HEADINGS.map((_, heading) => heading)
      .filter(heading => this.canMove(cell => this.map[cell] === OPEN, this.x, this.y, heading))
      .map(heading => (heading - this.heading + 8) % 8);
    if (turns.length === 0)
      return 3;

    const size = turn => Math.min(turn, 8 - turn);
    const heading = turn => (this.heading + turn) % 8;
    const best = turns.sort((a, b) => size(a) - size(b) || heading(a) - heading(b))[0];
    return best !== 0 && best <= 4 ? 4 : 3;
  }

  /**
   * Run one step. Actions: 0 forward, 1 left and forward, 2 right and forward, 3 turn left, 4 turn right
   */
  step(action) {
    this.steps++;
    this.previousX = this.x;
    this.previousY = this.y;
    this.stepsSinceProgress = this.cleanedCount > this.previousCleanedCount ? 0 : this.stepsSinceProgress + 1;
    this.previousCleanedCount = this.cleanedCount;

    if (this.usePathfinding) {
      if (!this.returningHome)
        this.planRoute();
      if ((this.returningHome || this.fetchingSpot) && this.path.length > 1)
        action = this.followPath(action);
      if (this.stepsSinceMove > 20) {
        action = this.turnAwayFromObstacle();
        this.stepsSinceMove = 0;
      }
    }

    if (action === 1 || action === 3)
      this.heading = (this.heading + 7) % 8;
    else if (action === 2 || action === 4)
      this.heading = (this.heading + 1) % 8;

    this.moveBlocked = action <= 2 && !this.moveForward();
    const moved = this.x !== this.previousX || this.y !== this.previousY;
    const diagonal = moved && this.lastMoveDiagonal;

    if (moved) {
      this.stepsSinceMove = 0;
      this.homeCostBound += this.room.cost[this.index(this.previousX, this.previousY)] * (diagonal ? Math.SQRT2 : 1);
      if (this.homeCostIsFloat32)
        this.homeCostBound = Math.fround(this.homeCostBound);
    } else {
      this.stepsSinceMove++;
    }

    this.updatePath();

    const cost = this.room.cost[this.index(this.x, this.y)];
    this.battery = Math.fround(this.battery - (diagonal ? Math.fround(cost * SQRT2_32) : cost));
    this.updateResult();
    this.state = this.readSensors();
  }

  updatePath() {
    if (this.path.length > 1 && this.path[1] === this.index(this.x, this.y))
      this.path.shift();

    if (this.returningHome || !this.fetchingSpot)
      return;

    if (this.moveBlocked) {
      // The obstacle is on the map now, so the next step plans a new route
      this.fetchingSpot = false;
      this.path = [];
      this.stepsSinceProgress = STAGNATION_LIMIT;
    } else if (this.path.length <= 1) {
      this.fetchingSpot = false;
      this.path = [];
      this.stepsSinceProgress = 0;
    }
  }

  updateResult() {
    if (this.cleanedCount === this.floorCells)
      this.result = "clean";
    else if (this.returningHome && this.x === this.baseX && this.y === this.baseY)
      this.result = this.returnReason === "done" ? "home" : "homeLowBattery";
    else if (this.battery <= 0)
      this.result = "batteryEmpty";
    else if (this.steps >= MAX_STEPS)
      this.result = "timeLimit";
  }
}
