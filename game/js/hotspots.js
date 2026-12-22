// hotspots.js — clickable regions of the single-frame workshop, with the
// brass name-plates and hover labels that make each lock readable at a glance.

export const ROOM_HOTSPOTS = [
  { id: 'blueprint', label: 'Blueprint — read it', plate: 'BLUEPRINT', x: 128, y: 532, w: 238, h: 112 },
  { id: 'clock', label: 'Grandfather clock — stopped', plate: 'STOPPED 11:47', x: 306, y: 108, w: 150, h: 300 },
  { id: 'dials', label: 'Gear dial lock — set the teeth', plate: 'LOCK 1 · GEAR DIALS', x: 528, y: 404, w: 248, h: 196 },
  { id: 'cabinet', label: 'Glass cabinet — chained padlock', plate: 'LOCK 2 · PADLOCK', x: 796, y: 168, w: 168, h: 356 },
  { id: 'safe', label: 'Iron safe — keypad', plate: 'LOCK 3 · KEYPAD', x: 982, y: 418, w: 136, h: 226 },
  { id: 'door', label: 'Exit door — wheel and sun keyhole', plate: 'EXIT DOOR', x: 1136, y: 126, w: 126, h: 520 },
  { id: 'owl', label: 'Mechanical owl — ask it', plate: 'OWL', x: 822, y: 78, w: 96, h: 88 },
];

export function hotspotAtPoint(x, y) {
  // Later entries win overlaps, so the owl sits above the cabinet plate.
  for (let i = ROOM_HOTSPOTS.length - 1; i >= 0; i--) {
    const spot = ROOM_HOTSPOTS[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

export function drawBrassPlate(ctx, text, cx, y, locked) {
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 26;
  ctx.fillStyle = locked ? '#3a2410' : '#14532d';
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(cx - w / 2, y, w, 26, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = locked ? '#f2d492' : '#a7f3c5';
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, y + 18);
  ctx.textAlign = 'left';
}

export function drawHoverLabel(ctx, spot, mouse) {
  if (!spot) return;
  ctx.strokeStyle = 'rgba(255, 217, 122, 0.9)';
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 6]);
  ctx.beginPath(); ctx.roundRect(spot.x, spot.y, spot.w, spot.h, 12); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = 'bold 17px Georgia, serif';
  const w = ctx.measureText(spot.label).width + 28;
  const x = Math.min(Math.max(mouse.x - w / 2, 10), 1280 - w - 10);
  const y = Math.max(74, mouse.y - 52);
  ctx.fillStyle = 'rgba(23, 13, 5, 0.94)';
  ctx.strokeStyle = '#c9973f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, 34, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.fillText(spot.label, x + w / 2, y + 23);
  ctx.textAlign = 'left';
}
