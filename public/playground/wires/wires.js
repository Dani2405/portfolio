const TICK_MS = 100;
const DRAG_THRESHOLD = 8;

const SOLAR_WATTS = 60;          // in full sunlight
const CHARGE_WATTS = 40;         // most the battery takes in while charging
const BATTERY_PER_WATT = 0.15;   // percent per second, a real battery would last much longer
const BATTERY_RESTART = 5;       // percent an empty battery needs before it gives power again

// Everything about the fan is given for its highest setting
const FAN_DEFAULT_POWER = 0.6;
const FAN_WATTS = 45;
const FAN_START_SECONDS = 3;
const FAN_STOP_SECONDS = 2;
const FAN_TURNS_PER_SECOND = 5;
const FAN_HAZE = 0.6;

// watts: what a device needs right now, minShare: share of it that is enough to run
const DEVICES = {
  bulb: { name: "Light bulb", watts: () => 10 },
  // Air resistance makes a faster fan use a lot more
  fan: { name: "Fan", watts: () => FAN_WATTS * fanPower * fanPower },
  radio: { name: "Radio", watts: () => 6, minShare: 0.5 },
  phone: { name: "Phone", watts: () => phoneCharge < 100 ? 20 : 0 },
  // An almost full battery only takes what its own devices use
  battery: { name: "Battery", watts: () => Math.min(loadOf("battery") + (100 - battery) * 20, CHARGE_WATTS) }
};

const SOURCES = {
  battery: { name: "battery", hasPower: () => !batteryEmpty },
  socket: { name: "wall socket", hasPower: () => true },
  solar: { name: "solar panel", hasPower: () => sunlight > 0 }
};

const bench = document.getElementById("bench");
const cables = document.getElementById("cables");
const statusText = document.getElementById("status");
const sunSlider = document.getElementById("sunPower");
const fanSlider = document.getElementById("fanPower");

let battery = 100;
let batteryEmpty = false;
let phoneCharge = 20;
let sunlight = 1;
let connections = {}; // device id -> source id
let selected = null;  // port picked by tap or keyboard
let drag = null;
let drawnPower = "";  // which cables were drawn with power

let fanPower = FAN_DEFAULT_POWER; // speed chosen with the slider
let fanSpeed = 0;     // current speed, 0 is standing still, 1 is the highest setting
let fanAngle = 0;
let fanFrame = null;  // time of the last animation frame, null while the fan stands still

/**
 * Port with its kind and id. The battery has two: an outlet (source) and a charging port (device)
 */
function findPort(kind, id) {
  return { kind: kind, id: id, element: bench.querySelector(".port[data-" + kind + "='" + id + "']") };
}

/**
 * The port an element is or, for the rest of a part, the port that fits the other end of the cable
 */
function portOf(element, otherKind) {
  const port = element && element.closest(".port");
  const part = element && element.closest(".part");
  if (!port && !part)
    return null;

  const ports = [...part.querySelectorAll(".port")];
  const target = port || ports.find(candidate => !(otherKind in candidate.dataset)) || ports[0];
  const kind = "source" in target.dataset ? "source" : "device";
  return findPort(kind, target.dataset[kind]);
}

/**
 * Watts that all devices on a source need together
 */
function loadOf(sourceId) {
  return Object.keys(connections)
    .filter(id => connections[id] === sourceId)
    .reduce((sum, id) => sum + DEVICES[id].watts(), 0);
}

/**
 * Share of the needed power that a device gets, from 0 to 1. A weak solar panel is shared by all its devices
 */
function powerShare(deviceId) {
  const source = connections[deviceId];
  if (!source || !SOURCES[source].hasPower())
    return 0;

  const load = loadOf(source);
  const share = source === "solar" && load > 0 ? Math.min(SOLAR_WATTS * sunlight / load, 1) : 1;
  return share >= (DEVICES[deviceId].minShare || 0) ? share : 0;
}

function isPowered(deviceId) {
  return powerShare(deviceId) > 0;
}

/**
 * Connect two ports if one is a source and the other one a device
 */
function connect(a, b) {
  if (!a || !b || a.kind === b.kind)
    return false;

  const source = a.kind === "source" ? a.id : b.id;
  const device = a.kind === "device" ? a.id : b.id;
  if (source === device) {
    say("Nice try, but a battery can't charge itself.");
    return false;
  }

  connections[device] = source;
  const info = DEVICES[device];
  if (!SOURCES[source].hasPower()) {
    say(info.name + " is plugged in, but the " + SOURCES[source].name + " gives no power right now.");
  } else if (!(source === "solar" && warnWeakSolar())) {
    say(info.name + (device === "battery" ? " is charging from the " : " runs on the ") + SOURCES[source].name + ".");
  }

  render();
  return true;
}

function disconnect(deviceId) {
  if (!connections[deviceId])
    return;

  delete connections[deviceId];
  say(DEVICES[deviceId].name + " is unplugged.");
  render();
}

/**
 * Tell if the devices on the solar panel need more than it gives
 */
function warnWeakSolar() {
  const watts = Math.round(SOLAR_WATTS * sunlight);
  const load = Math.round(loadOf("solar"));
  if (load <= watts)
    return false;

  say("The solar panel gives " + watts + " W, but " + load + " W are needed. Everything on it gets less power.");
  return true;
}

/**
 * Drain and charge the battery and the phone
 */
function tick() {
  const seconds = TICK_MS / 1000;
  const charged = powerShare("battery") * DEVICES.battery.watts();
  const used = batteryEmpty ? 0 : loadOf("battery");
  const phoneShare = powerShare("phone");

  battery = Math.min(Math.max(battery + (charged - used) * BATTERY_PER_WATT * seconds, 0), 100);
  phoneCharge = Math.min(phoneCharge + 4 * phoneShare * seconds, 100);

  if (battery === 0 && !batteryEmpty) {
    batteryEmpty = true;
    say("The battery is empty. Charge it with the wall socket or the solar panel.");
  } else if (batteryEmpty && battery >= BATTERY_RESTART) {
    batteryEmpty = false;
    say("The battery gives power again.");
  }

  renderParts();
  if (poweredDevices() !== drawnPower)
    renderCables();
}

/**
 * Turn the fan blades, they speed up and slow down gradually. The haze follows their speed
 */
function animateFan(now) {
  const seconds = Math.min(Math.max(now - fanFrame, 0) / 1000, 0.1);
  fanFrame = now;

  const target = fanPower * Math.sqrt(powerShare("fan"));
  fanSpeed = fanSpeed < target
    ? Math.min(fanSpeed + seconds / FAN_START_SECONDS, target)
    : Math.max(fanSpeed - seconds / FAN_STOP_SECONDS, target);
  fanAngle = (fanAngle + 360 * FAN_TURNS_PER_SECOND * fanSpeed * seconds) % 360;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    bench.querySelector(".blades").style.transform = "rotate(" + fanAngle + "deg)";
  // Not linear, because the blur disappears before the blades stand still
  bench.querySelector(".motionBlur").style.opacity = FAN_HAZE * Math.pow(fanSpeed, 1.5);

  if (fanSpeed > 0 || isPowered("fan"))
    requestAnimationFrame(animateFan);
  else
    fanFrame = null;
}

function say(text) {
  statusText.textContent = text;
}

function deviceStateText(id) {
  const share = powerShare(id);
  if (id === "phone")
    return Math.floor(phoneCharge) + "%" + (share > 0 && phoneCharge < 100 ? ", charging" : "");
  if (share === 0)
    return connections[id] === "solar" && sunlight > 0 ? "not enough power" : "off";
  return share < 0.95 ? "on, weak" : "on";
}

function renderParts() {
  bench.querySelectorAll(".part[data-part]").forEach(part => {
    const id = part.dataset.part;
    part.classList.toggle("on", isPowered(id));
    part.querySelector(".deviceState").textContent = deviceStateText(id);
  });

  if (isPowered("fan") && fanFrame === null) {
    fanFrame = performance.now();
    requestAnimationFrame(animateFan);
  }

  const charging = isPowered("battery") && battery < 99.5;
  document.getElementById("batteryLevel").textContent = Math.ceil(battery) + "%" + (charging ? ", charging" : "");
  document.getElementById("batteryFill").style.transform = "scaleY(" + battery / 100 + ")";
  document.getElementById("phoneFill").style.transform = "scaleY(" + phoneCharge / 100 + ")";
  document.getElementById("solarState").textContent = Math.round(SOLAR_WATTS * sunlight) + " W";
  bench.style.setProperty("--sunlight", sunlight);
  bench.style.setProperty("--bulbLight", powerShare("bulb"));
}

/**
 * Center of a port, relative to the bench
 */
function portPosition(port) {
  const box = port.element.getBoundingClientRect();
  const origin = bench.getBoundingClientRect();
  return { x: box.x + box.width / 2 - origin.x, y: box.y + box.height / 2 - origin.y };
}

/**
 * Shape of a cable that hangs between two points
 */
function hangingCable(from, to) {
  const sag = 30 + Math.abs(to.x - from.x) * 0.15;
  const middle = (from.x + to.x) / 2;
  return "M" + from.x + " " + from.y +
    "C" + middle + " " + (from.y + sag) + " " + middle + " " + (to.y + sag) + " " + to.x + " " + to.y;
}

/**
 * Shape of the charging cable: it leads from the right side of a source through the gap below the battery to its left side
 */
function chargingCable(from, to) {
  const box = findPort("device", "battery").element.closest(".part").getBoundingClientRect();
  const origin = bench.getBoundingClientRect();
  const gap = box.bottom - origin.y + 12;
  const right = from.x + Math.min(bench.offsetWidth * 0.1, 80);
  // There is hardly any space beside the battery on phones
  const left = to.x - Math.min(origin.x * 1.2, 60);

  return "M" + from.x + " " + from.y +
    "C" + right + " " + from.y + " " + right + " " + gap + " " + (from.x - 15) + " " + gap +
    "L" + (to.x + 15) + " " + gap +
    "C" + left + " " + gap + " " + left + " " + to.y + " " + to.x + " " + to.y;
}

function drawCable(shape, powered) {
  (powered ? ["cable", "flow"] : ["cable"]).forEach(className => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", shape);
    path.setAttribute("class", className);
    cables.appendChild(path);
  });
}

function poweredDevices() {
  return Object.keys(connections).filter(isPowered).join();
}

function renderCables() {
  cables.replaceChildren();
  drawnPower = poweredDevices();

  Object.entries(connections).forEach(([device, source]) => {
    const from = portPosition(findPort("source", source));
    const to = portPosition(findPort("device", device));
    drawCable(device === "battery" ? chargingCable(from, to) : hangingCable(from, to), isPowered(device));
  });

  if (drag && drag.moved) {
    const origin = bench.getBoundingClientRect();
    drawCable(hangingCable(portPosition(drag.from), { x: drag.x - origin.x, y: drag.y - origin.y }), false);
  }
}

function render() {
  renderParts();
  renderCables();
}

function select(port) {
  bench.querySelectorAll(".port").forEach(element => element.setAttribute("aria-pressed", "false"));
  selected = port;
  if (port)
    port.element.setAttribute("aria-pressed", "true");
}

/**
 * Tap or key press on a port: connect it to the selected one, unplug it or select it
 */
function activatePort(port) {
  if (selected && connect(selected, port)) {
    select(null);
  } else if (selected && selected.element === port.element) {
    select(null);
  } else if (!selected && port.kind === "device" && connections[port.id]) {
    disconnect(port.id);
  } else if (!selected || selected.kind === port.kind) {
    select(port);
    say("Now choose a " + (port.kind === "source" ? "device" : "source") + ".");
  }
}

function startDrag(event) {
  const element = event.target.closest(".port");
  if (!element || drag || event.button !== 0)
    return;

  const port = portOf(element);
  drag = { port: port, from: port, pointer: event.pointerId, startX: event.clientX, startY: event.clientY, moved: false };
}

function moveDrag(event) {
  if (!drag || event.pointerId !== drag.pointer)
    return;

  if (!drag.moved) {
    if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD)
      return;

    drag.moved = true;
    select(null);
    document.body.classList.add("dragging");

    // Pulling on a connected device takes the plug out, the cable stays in the source
    if (drag.port.kind === "device" && connections[drag.port.id]) {
      drag.from = findPort("source", connections[drag.port.id]);
      disconnect(drag.port.id);
    }
  }

  drag.x = event.clientX;
  drag.y = event.clientY;
  renderCables();
}

function endDrag(event) {
  if (!drag || event.pointerId !== drag.pointer)
    return;

  const finished = drag;
  drag = null;
  document.body.classList.remove("dragging");

  if (!finished.moved) {
    if (event.type === "pointerup")
      activatePort(finished.port);
    return;
  }

  if (event.type === "pointerup")
    connect(finished.from, portOf(document.elementFromPoint(event.clientX, event.clientY), finished.from.kind));
  renderCables();
}

function reset() {
  battery = 100;
  batteryEmpty = false;
  phoneCharge = 20;
  sunlight = 1;
  sunSlider.value = 100;
  fanPower = FAN_DEFAULT_POWER;
  fanSlider.value = fanPower * 100;
  connections = {};
  select(null);
  say("Everything is unplugged.");
  render();
}

/**
 * Event listeners
 */
bench.addEventListener("pointerdown", startDrag);
document.addEventListener("pointermove", moveDrag);
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);

bench.addEventListener("click", event => {
  // Mouse and touch are handled by the pointer events, detail is 0 for the keyboard
  const element = event.target.closest(".port");
  if (element && event.detail === 0)
    activatePort(portOf(element));
});

sunSlider.addEventListener("input", () => {
  sunlight = sunSlider.value / 100;
  render();
});

fanSlider.addEventListener("input", () => {
  fanPower = fanSlider.value / 100;
});

// Only once the slider is released, otherwise screen readers would read every value
sunSlider.addEventListener("change", () => {
  if (sunlight === 0)
    say("It's night, the solar panel gives no power.");
  else if (!warnWeakSolar())
    say("The solar panel gives " + Math.round(SOLAR_WATTS * sunlight) + " W.");
});

fanSlider.addEventListener("change", () => {
  if (connections.fan === "solar" && sunlight > 0)
    warnWeakSolar();
});

document.getElementById("resetButton").addEventListener("click", reset);
new ResizeObserver(renderCables).observe(bench);

setInterval(tick, TICK_MS);
render();
