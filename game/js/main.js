// main.js — game loop and input for The Clockmaker's Last Hour.
// Click hotspots to zoom and solve; H for staged hints, R to restart,
// Esc to step back from a zoom panel, digits type on the safe keypad.

import {
  createInitialState, gearDialsSolved, safeCodeCorrect, doorReadyToOpen, hasItem,
} from './puzzles.js';
import { ROOM_HOTSPOTS, hotspotAtPoint, drawHoverLabel } from './hotspots.js';
import { addItemToInventory, removeItemFromInventory, drawInventoryBar } from './inventory.js';
import { nextHint, resetHintLevelForNewLock, owlAdvice } from './hints.js';
import {
  drawWorkshopRoom, drawBlueprintZoom, drawClockZoom, drawDialZoom,
  drawKeypadZoom, drawNoteZoom, drawDawnEnding,
} from './room-art.js';
import {
  unlockAudioOnFirstGesture, playGearClick, playPaperRustle, playPadlockClunk,
  playKeypadBeep, playWrongBuzz, playDrawerSlide, playPickupChime,
  playOwlHoot, playCrankRatchet, playDawnChime,
} from './audio.js';

const canvas = document.getElementById('room-canvas');
const ctx = canvas.getContext('2d');

let state = createInitialState();
let mouse = { x: -100, y: -100 };
let hoveredSpot = null;

function say(message, seconds = 4.2) {
  state.toast = message;
  state.toastUntil = performance.now() + seconds * 1000;
}

function restartGame() {
  state = createInitialState();
  say('Midnight again. The blueprint, the dials, the stopped clock…', 4);
}

function solveGearDrawer() {
  state.drawerOpen = true;
  state.zoom = null;
  addItemToInventory(state, 'iron-key');
  addItemToInventory(state, 'oil-can');
  resetHintLevelForNewLock(state);
  playDrawerSlide();
  setTimeout(playPickupChime, 320);
  say('The drawer slides open: an iron key and a can of oil!', 5);
}

function turnGearDial(index) {
  state.dials[index] = (state.dials[index] + 1) % 10;
  playGearClick();
  if (gearDialsSolved(state)) solveGearDrawer();
}

function tryCabinetPadlock() {
  if (state.cabinetOpen) {
    state.zoom = 'note';
    playPaperRustle();
    return;
  }
  if (!hasItem(state, 'iron-key')) {
    playPadlockClunk();
    say('Chained shut. The brass crank glints behind the glass — you need a key.', 4.5);
    return;
  }
  if (!state.padlockOiled) {
    state.padlockOiled = true;
    removeItemFromInventory(state, 'oil-can');
    playPadlockClunk();
    say('You oil the rusted padlock. It sighs, almost ready. Click it again.', 4.5);
    return;
  }
  state.cabinetOpen = true;
  removeItemFromInventory(state, 'iron-key');
  addItemToInventory(state, 'brass-crank');
  addItemToInventory(state, 'clockmaker-note');
  resetHintLevelForNewLock(state);
  playPadlockClunk();
  setTimeout(playPickupChime, 260);
  state.zoom = 'note';
  say('Padlock open! Brass crank and a folded note are yours.', 5);
}

function submitKeypadEntry() {
  if (state.safeOpen) return;
  if (safeCodeCorrect(state.keypadEntry)) {
    state.safeOpen = true;
    state.zoom = null;
    state.keypadEntry = '';
    addItemToInventory(state, 'winding-key');
    resetHintLevelForNewLock(state);
    playPadlockClunk();
    setTimeout(playPickupChime, 300);
    say('The safe swings open: the emerald winding key!', 5);
  } else {
    playWrongBuzz();
    say('Wrong code. The keypad blinks red — when did the clock stop?', 4);
    state.keypadEntry = '';
  }
}

function pressKeypadKey(key) {
  if (key === 'C') {
    state.keypadEntry = '';
    playKeypadBeep(0);
    return;
  }
  if (key === '⏎') {
    submitKeypadEntry();
    return;
  }
  if (state.keypadEntry.length < 4) {
    state.keypadEntry += key;
    playKeypadBeep(Number(key));
    if (state.keypadEntry.length === 4) setTimeout(submitKeypadEntry, 350);
  }
}

function tryExitDoor() {
  if (state.escaped) return;
  if (!doorReadyToOpen(state)) {
    playPadlockClunk();
    const missing = [];
    if (!hasItem(state, 'brass-crank')) missing.push('a brass crank for the wheel');
    if (!hasItem(state, 'winding-key')) missing.push('a winding key for the sun lock');
    say(`The exit door still needs ${missing.join(' and ')}.`, 4.5);
    return;
  }
  state.crankFitted = true;
  state.escaped = true;
  state.finishedAt = performance.now();
  playCrankRatchet();
  setTimeout(playDawnChime, 650);
}

function activateHotspot(spot) {
  if (!spot) return;
  if (spot.id === 'blueprint') { state.zoom = 'blueprint'; playPaperRustle(); }
  else if (spot.id === 'clock') { state.zoom = 'clock'; playGearClick(); }
  else if (spot.id === 'dials') {
    if (state.drawerOpen) say('The drawer is open and empty. Onward — the cabinet chain.', 4);
    else { state.zoom = 'dials'; playGearClick(); }
  } else if (spot.id === 'cabinet') tryCabinetPadlock();
  else if (spot.id === 'safe') {
    if (state.safeOpen) say('The safe is open. The winding key is already in your pocket.', 4);
    else { state.zoom = 'keypad'; playKeypadBeep(5); }
  } else if (spot.id === 'door') tryExitDoor();
  else if (spot.id === 'owl') {
    state.owlVisits += 1;
    playOwlHoot();
    say(owlAdvice(state), 4.5);
  }
}

function handleZoomClick(x, y) {
  const insidePanel = x >= 300 && x <= 980 && y >= 104 && y <= 664;
  if (!insidePanel) {
    state.zoom = null;
    return;
  }
  if (state.zoom === 'dials') {
    for (let i = 0; i < 3; i++) {
      const cx = 470 + i * 170, cy = 382;
      if (Math.hypot(x - cx, y - cy) <= 82) { turnGearDial(i); return; }
    }
  } else if (state.zoom === 'keypad') {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⏎'];
    keys.forEach((key, i) => {
      const kx = 492 + (i % 3) * 108;
      const ky = 338 + Math.floor(i / 3) * 72;
      if (x >= kx && x <= kx + 92 && y >= ky && y <= ky + 60) pressKeypadKey(key);
    });
  }
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 800,
  };
}

canvas.addEventListener('pointermove', (event) => {
  mouse = canvasPoint(event);
  hoveredSpot = state.zoom || state.escaped ? null : hotspotAtPoint(mouse.x, mouse.y);
  canvas.style.cursor = hoveredSpot || state.zoom ? 'pointer' : 'default';
});

canvas.addEventListener('pointerdown', (event) => {
  unlockAudioOnFirstGesture();
  const point = canvasPoint(event);
  mouse = point;
  if (state.escaped) return;
  if (state.zoom) { handleZoomClick(point.x, point.y); return; }
  activateHotspot(hotspotAtPoint(point.x, point.y));
});

window.addEventListener('keydown', (event) => {
  unlockAudioOnFirstGesture();
  const key = event.key;
  if (key === 'Escape') state.zoom = null;
  else if (key === 'r' || key === 'R') restartGame();
  else if (key === 'h' || key === 'H') {
    if (!state.escaped) say(nextHint(state), 5.5);
  } else if (state.zoom === 'keypad' && /^[0-9]$/.test(key)) pressKeypadKey(key);
  else if (state.zoom === 'keypad' && key === 'Enter') pressKeypadKey('⏎');
  else if (state.zoom === 'keypad' && key === 'Backspace') {
    state.keypadEntry = state.keypadEntry.slice(0, -1);
  }
});

function drawFrame(now) {
  const time = now / 1000;
  if (state.escaped) {
    drawDawnEnding(ctx, state, time);
  } else {
    drawWorkshopRoom(ctx, state, time, now);
    drawInventoryBar(ctx, state);
    if (!state.zoom) drawHoverLabel(ctx, hoveredSpot, mouse);
    if (state.zoom === 'blueprint') drawBlueprintZoom(ctx);
    else if (state.zoom === 'clock') drawClockZoom(ctx, time);
    else if (state.zoom === 'dials') drawDialZoom(ctx, state, time);
    else if (state.zoom === 'keypad') drawKeypadZoom(ctx, state);
    else if (state.zoom === 'note') drawNoteZoom(ctx);
  }
  requestAnimationFrame(drawFrame);
}

// Small read-only handle so automated playthroughs can verify the win state.
window.__clockmaker = {
  get state() { return state; },
  hotspots: ROOM_HOTSPOTS.map((spot) => spot.id),
};

requestAnimationFrame(drawFrame);
