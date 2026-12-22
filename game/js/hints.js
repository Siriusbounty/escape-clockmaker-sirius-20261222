// hints.js — staged hints (H). Each press reveals one more layer for the
// lock the player is currently stuck on; never the whole chain at once.

import { hasItem } from './puzzles.js';

const HINT_LADDERS = {
  drawer: [
    'The desk is not just furniture. Something on it was drawn by the clockmaker himself.',
    'Read the blueprint closely — three named gears, three numbers.',
    'Click the gear dials and set SUN, MOON and STAR to the blueprint numbers.',
  ],
  cabinet: [
    'That padlock has not moved in years. Iron alone will snap before it turns.',
    'The drawer held two things. One opens, the other persuades rust.',
    'Click the cabinet once to oil the padlock, then again to use the iron key.',
  ],
  safe: [
    'The safe wants four digits. The room has been showing you a time all along.',
    'The great clock stopped at a moment the clockmaker carved into its plaque.',
    'Enter the stopped time as four digits, with no colon.',
  ],
  door: [
    'The door wheel is missing its handle, and its keyhole is shaped like a sun.',
    'Crank from the cabinet, winding key from the safe. Both, then the door.',
    'Click the exit door once you carry the brass crank and the winding key.',
  ],
};

export function hintStageFor(state) {
  if (!state.drawerOpen) return 'drawer';
  if (!state.cabinetOpen) return 'cabinet';
  if (!state.safeOpen) return 'safe';
  return 'door';
}

export function nextHint(state) {
  const ladder = HINT_LADDERS[hintStageFor(state)];
  const hint = ladder[Math.min(state.hintLevel, ladder.length - 1)];
  state.hintLevel = Math.min(state.hintLevel + 1, ladder.length - 1);
  state.hintsUsed += 1;
  return `Hint: ${hint}`;
}

export function resetHintLevelForNewLock(state) {
  state.hintLevel = 0;
}

export function owlAdvice(state) {
  if (!state.drawerOpen) return 'The mechanical owl tilts its head toward the desk blueprint.';
  if (!hasItem(state, 'brass-crank')) return 'The owl taps the glass cabinet twice with a brass beak.';
  if (!state.safeOpen) return 'The owl stares, unblinking, at the stopped clock face.';
  return 'The owl spreads one wing toward the exit door. Almost.';
}
