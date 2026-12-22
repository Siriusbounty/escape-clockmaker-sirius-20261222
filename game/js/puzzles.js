// puzzles.js — the three chained locks and the story state they gate.
// Lock A: gear dials set from the blueprint. Lock B: oiled iron key on the
// cabinet padlock. Lock C: safe keypad code hidden on the stopped clock.

export const GEAR_DIAL_SOLUTION = [4, 7, 2];
export const GEAR_DIAL_NAMES = ['SUN', 'MOON', 'STAR'];
export const SAFE_KEYPAD_CODE = '1147';
export const STOPPED_CLOCK_TIME = '11:47';

export function createInitialState() {
  return {
    startedAt: performance.now(),
    finishedAt: null,
    dials: [0, 0, 0],
    drawerOpen: false,
    padlockOiled: false,
    cabinetOpen: false,
    safeOpen: false,
    crankFitted: false,
    escaped: false,
    inventory: [],
    zoom: null, // 'blueprint' | 'dials' | 'keypad' | 'note' | 'clock'
    keypadEntry: '',
    toast: 'Midnight. The workshop door has locked itself — again.',
    toastUntil: performance.now() + 5200,
    hintLevel: 0,
    hintsUsed: 0,
    owlVisits: 0,
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function gearDialsSolved(state) {
  return state.dials.every((value, index) => value === GEAR_DIAL_SOLUTION[index]);
}

export function safeCodeCorrect(entry) {
  return entry === SAFE_KEYPAD_CODE;
}

export function doorReadyToOpen(state) {
  return hasItem(state, 'brass-crank') && hasItem(state, 'winding-key');
}

export function currentObjective(state) {
  if (state.escaped) return 'Escaped — dawn over the rooftops. Press R to play again.';
  if (!state.drawerOpen) return 'Objective: find a way into the locked desk drawer.';
  if (!state.cabinetOpen) return 'Objective: open the chained glass cabinet.';
  if (!state.safeOpen) return 'Objective: crack the safe keypad.';
  if (!doorReadyToOpen(state)) return 'Objective: gather what the exit door needs.';
  return 'Objective: fit the crank, wind the key, and leave.';
}

export function elapsedSeconds(state, now = performance.now()) {
  const end = state.finishedAt ?? now;
  return Math.max(0, Math.floor((end - state.startedAt) / 1000));
}

export function formatClockTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
