// room-art.js — the whole workshop painted in code on one 1280x800 canvas:
// plank walls, moon window, grandfather clock, turning wall gears, work desk
// with blueprint, gear-dial drawer, chained glass cabinet, keypad safe,
// exit door, mechanical owl, candles. Plus zoom panels and the dawn ending.

import { GEAR_DIAL_NAMES, STOPPED_CLOCK_TIME, currentObjective, elapsedSeconds, formatClockTime, hasItem } from './puzzles.js';
import { drawBrassPlate } from './hotspots.js';

const WOOD_DARK = '#2a1709';
const WOOD_MID = '#4a2c12';
const WOOD_LIGHT = '#6f451d';
const BRASS = '#c9973f';
const BRASS_BRIGHT = '#ffd97a';
const EMERALD = '#1f7a52';
const PARCHMENT = '#f0e2bc';
const INK = '#2c1a08';

function roundedRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function drawGear(ctx, cx, cy, radius, teeth, rotation, color, hubColor) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-radius * 0.13, -radius * 1.18, radius * 0.26, radius * 0.34);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = WOOD_DARK;
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = radius * 0.16;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.2, Math.sin(a) * radius * 0.2);
    ctx.lineTo(Math.cos(a) * radius * 0.92, Math.sin(a) * radius * 0.92);
    ctx.stroke();
  }
  ctx.fillStyle = hubColor;
  ctx.beginPath(); ctx.arc(0, 0, radius * 0.24, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawCandle(ctx, x, y, time, scale = 1) {
  const flicker = Math.sin(time * 11 + x) * 2 + Math.sin(time * 23 + y) * 1.2;
  ctx.fillStyle = 'rgba(255, 190, 90, 0.10)';
  ctx.beginPath(); ctx.arc(x, y - 26 * scale, 96 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 90, 0.12)';
  ctx.beginPath(); ctx.arc(x, y - 26 * scale, 54 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9dcc0';
  ctx.fillRect(x - 7 * scale, y - 24 * scale, 14 * scale, 30 * scale);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(x + flicker, y - 36 * scale, 6 * scale, 13 * scale, flicker * 0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.ellipse(x + flicker, y - 32 * scale, 2.6 * scale, 6 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlankWallAndFloor(ctx) {
  ctx.fillStyle = '#2c180a';
  ctx.fillRect(0, 64, 1280, 576);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 1280; x += 86) {
    ctx.beginPath(); ctx.moveTo(x, 64); ctx.lineTo(x, 640); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,205,130,0.05)';
  for (let x = 43; x <= 1280; x += 86) {
    ctx.beginPath(); ctx.moveTo(x, 64); ctx.lineTo(x, 640); ctx.stroke();
  }
  ctx.fillStyle = '#3d2412';
  ctx.fillRect(0, 640, 1280, 76);
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  for (let x = -200; x < 1500; x += 130) {
    ctx.beginPath(); ctx.moveTo(x, 716); ctx.lineTo(x + 90, 640); ctx.stroke();
  }
  // Emerald rug under the desk and dial cabinet.
  roundedRect(ctx, 300, 656, 560, 48, 10, '#123f2c', '#1f7a52');
  roundedRect(ctx, 318, 664, 524, 32, 8, null, 'rgba(201,151,63,0.55)');
}

function drawMoonWindow(ctx, time) {
  const cx = 158, cy = 224, r = 98;
  ctx.fillStyle = '#0b1c33';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#e8f0ff';
  for (let i = 0; i < 42; i++) {
    const sx = cx - r + ((i * 67) % (r * 2));
    const sy = cy - r + ((i * 41) % (r * 2));
    ctx.globalAlpha = 0.35 + ((i * 13) % 10) / 16;
    ctx.fillRect(sx, sy, 2.4, 2.4);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(240,246,255,0.14)';
  ctx.beginPath(); ctx.arc(cx + 34, cy - 36, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4ecd2';
  ctx.beginPath(); ctx.arc(cx + 34, cy - 36, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9cba6';
  ctx.beginPath(); ctx.arc(cx + 24, cy - 46, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 44, cy - 24, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#081426';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 62);
  ctx.lineTo(cx - 30, cy + 26); ctx.lineTo(cx + 8, cy + 52);
  ctx.lineTo(cx + 48, cy + 30); ctx.lineTo(cx + r, cy + 58);
  ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = WOOD_LIGHT;
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = WOOD_MID;
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
  void time;
}

function drawGrandfatherClock(ctx, time) {
  const x = 306, w = 152;
  roundedRect(ctx, x, 104, w, 542, 14, WOOD_MID, BRASS);
  roundedRect(ctx, x + 10, 114, w - 20, 522, 10, WOOD_DARK, null);
  // Arched hood and stopped face: hands frozen at 11:47, the safe clue.
  ctx.fillStyle = WOOD_LIGHT;
  ctx.beginPath(); ctx.arc(x + w / 2, 196, 66, Math.PI, 0); ctx.fill();
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath(); ctx.arc(x + w / 2, 214, 58, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x + w / 2, 214, 58, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  for (let n = 1; n <= 12; n++) {
    const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(n), x + w / 2 + Math.cos(a) * 44, 214 + Math.sin(a) * 44 + 7);
  }
  const hourAngle = ((11 + 47 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minuteAngle = (47 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(x + w / 2, 214);
  ctx.lineTo(x + w / 2 + Math.cos(hourAngle) * 30, 214 + Math.sin(hourAngle) * 30); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x + w / 2, 214);
  ctx.lineTo(x + w / 2 + Math.cos(minuteAngle) * 46, 214 + Math.sin(minuteAngle) * 46); ctx.stroke();
  ctx.fillStyle = BRASS;
  ctx.beginPath(); ctx.arc(x + w / 2, 214, 6, 0, Math.PI * 2); ctx.fill();
  // Carved plaque: the clue hidden in plain sight.
  roundedRect(ctx, x + 14, 288, w - 28, 44, 6, '#170d05', BRASS_BRIGHT);
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('LAST CHIME', x + w / 2, 307);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(STOPPED_CLOCK_TIME, x + w / 2, 329);
  // Glass trunk, swinging pendulum, hanging weights.
  roundedRect(ctx, x + 22, 348, w - 44, 238, 8, 'rgba(20,40,50,0.55)', 'rgba(201,151,63,0.7)');
  const swing = Math.sin(time * 2.1) * 0.32;
  const pivotX = x + w / 2, pivotY = 362, rodLength = 168;
  const bobX = pivotX + Math.sin(swing) * rodLength;
  const bobY = pivotY + Math.cos(swing) * rodLength;
  ctx.strokeStyle = BRASS; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(pivotX, pivotY); ctx.lineTo(bobX, bobY); ctx.stroke();
  ctx.fillStyle = '#d9a84e';
  ctx.beginPath(); ctx.arc(bobX, bobY, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a35';
  ctx.fillRect(x + 34, 392, 14, 92);
  ctx.fillRect(x + w - 48, 392, 14, 92);
  roundedRect(ctx, x + 8, 600, w - 16, 38, 6, WOOD_LIGHT, BRASS);
  ctx.textAlign = 'left';
}

function drawWallGears(ctx, time) {
  drawGear(ctx, 548, 196, 62, 12, time * 0.35, '#a87c33', BRASS_BRIGHT);
  drawGear(ctx, 652, 150, 42, 10, -time * 0.52, '#8a6428', BRASS);
  drawGear(ctx, 660, 258, 50, 11, -time * 0.42, '#b98a3e', BRASS_BRIGHT);
  drawGear(ctx, 552, 322, 34, 9, time * 0.64, '#7c5a24', BRASS);
  ctx.fillStyle = 'rgba(242,212,146,0.85)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('every gear remembers', 606, 372);
  ctx.textAlign = 'left';
}

function drawBlueprintPaper(ctx, x, y, w, h, big) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(big ? 0 : -0.035);
  ctx.translate(-w / 2, -h / 2);
  roundedRect(ctx, 0, 0, w, h, 5, '#173d5c', '#7fb2d9');
  ctx.strokeStyle = 'rgba(160,205,240,0.35)';
  ctx.lineWidth = 1;
  for (let gx = 14; gx < w; gx += 22) { ctx.beginPath(); ctx.moveTo(gx, 6); ctx.lineTo(gx, h - 6); ctx.stroke(); }
  for (let gy = 14; gy < h; gy += 22) { ctx.beginPath(); ctx.moveTo(6, gy); ctx.lineTo(w - 6, gy); ctx.stroke(); }
  ctx.fillStyle = '#eaf5ff';
  ctx.textAlign = 'center';
  ctx.font = `bold ${big ? 30 : 19}px Georgia, serif`;
  ctx.fillText('DRAWER GEARS', w / 2, big ? 48 : 30);
  ctx.font = `bold ${big ? 40 : 20}px Georgia, serif`;
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.fillText('SUN 4 · MOON 7 · STAR 2', w / 2, big ? 108 : 64);
  ctx.font = `${big ? 21 : 12}px Georgia, serif`;
  ctx.fillStyle = '#bcd9f2';
  ctx.fillText(big ? 'set the teeth in that order — drawer keeps the key' : 'drawer keeps the key', w / 2, big ? 150 : 90);
  if (big) {
    drawGear(ctx, w / 2 - 150, 228, 44, 12, 0.4, '#7fb2d9', '#eaf5ff');
    drawGear(ctx, w / 2, 228, 44, 10, -0.3, '#7fb2d9', '#eaf5ff');
    drawGear(ctx, w / 2 + 150, 228, 44, 9, 0.8, '#7fb2d9', '#eaf5ff');
    ctx.fillStyle = '#eaf5ff';
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText('☀ 4', w / 2 - 150, 302);
    ctx.fillText('☾ 7', w / 2, 302);
    ctx.fillText('★ 2', w / 2 + 150, 302);
  }
  ctx.restore();
  ctx.textAlign = 'left';
}

function drawWorkDesk(ctx, state, time) {
  // Desk top, legs, tools, pocket watches, candle.
  roundedRect(ctx, 84, 632, 404, 22, 5, WOOD_LIGHT, BRASS);
  ctx.fillStyle = WOOD_MID;
  ctx.fillRect(104, 654, 26, 62);
  ctx.fillRect(442, 654, 26, 62);
  drawBlueprintPaper(ctx, 128, 532, 238, 102, false);
  // Scattered tools right of the blueprint.
  ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(392, 612); ctx.lineTo(452, 566); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(402, 624); ctx.lineTo(466, 596); ctx.stroke();
  ctx.strokeStyle = BRASS;
  ctx.beginPath(); ctx.arc(452, 560, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath(); ctx.arc(410, 552, 17, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(410, 552, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(410, 552); ctx.lineTo(410, 540); ctx.moveTo(410, 552); ctx.lineTo(419, 557); ctx.stroke();
  drawCandle(ctx, 472, 628, time, 1);
  void state;
}

function drawDialCabinet(ctx, state, time) {
  const x = 528, y = 404, w = 248, h = 242;
  roundedRect(ctx, x, y, w, h, 12, WOOD_MID, BRASS);
  roundedRect(ctx, x + 12, y + 12, w - 24, 118, 9, WOOD_DARK, 'rgba(201,151,63,0.6)');
  const symbols = ['☀', '☾', '★'];
  for (let i = 0; i < 3; i++) {
    const cx = x + 48 + i * 76, cy = y + 66;
    drawGear(ctx, cx, cy, 30, 10, state.dials[i] * 0.628 + time * 0.05, state.drawerOpen ? '#2e9e68' : '#a87c33', BRASS_BRIGHT);
    ctx.fillStyle = '#170d05';
    ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BRASS_BRIGHT;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(state.dials[i]), cx, cy + 9);
    ctx.fillStyle = '#f2d492';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(`${symbols[i]} ${GEAR_DIAL_NAMES[i]}`, cx, cy + 52);
  }
  // Drawer below the dials: shut, or slid open with its prizes gone.
  const drawerY = y + 142;
  if (state.drawerOpen) {
    roundedRect(ctx, x + 16, drawerY, w - 32, 62, 7, '#0f2a1c', EMERALD);
    ctx.fillStyle = '#a7f3c5';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('DRAWER OPEN — key + oil taken', x + w / 2, drawerY + 38);
  } else {
    roundedRect(ctx, x + 16, drawerY, w - 32, 62, 7, WOOD_LIGHT, BRASS);
    ctx.strokeStyle = BRASS; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + w / 2, drawerY + 30, 13, 0, Math.PI); ctx.stroke();
    ctx.fillStyle = BRASS_BRIGHT;
    ctx.beginPath(); ctx.roundRect(x + w / 2 - 12, drawerY + 28, 24, 20, 4); ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(x + w / 2, drawerY + 37, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.textAlign = 'left';
}

function drawPadlock(ctx, cx, cy, open, oiled) {
  ctx.strokeStyle = open ? '#7fd4a8' : '#c8ccd4';
  ctx.lineWidth = 8;
  ctx.beginPath();
  if (open) ctx.arc(cx + 8, cy - 16, 20, Math.PI * 0.9, Math.PI * 2.05);
  else ctx.arc(cx, cy - 14, 20, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = oiled || open ? '#c9973f' : '#8a6a35';
  ctx.beginPath(); ctx.roundRect(cx - 28, cy - 14, 56, 50, 8); ctx.fill();
  ctx.strokeStyle = BRASS_BRIGHT; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(cx, cy + 8, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 3, cy + 8, 6, 14);
}

function drawGlassCabinet(ctx, state) {
  const x = 796, y = 168, w = 168, h = 356;
  roundedRect(ctx, x, y, w, h, 12, WOOD_MID, BRASS);
  roundedRect(ctx, x + 14, y + 16, w - 28, h - 32, 8, 'rgba(24,58,66,0.72)', 'rgba(160,220,230,0.55)');
  // Shelves with jars, gears and the brass crank on its hook.
  ctx.fillStyle = WOOD_LIGHT;
  ctx.fillRect(x + 14, y + 128, w - 28, 10);
  ctx.fillRect(x + 14, y + 238, w - 28, 10);
  drawGear(ctx, x + 48, y + 74, 26, 10, 0.5, '#a87c33', BRASS_BRIGHT);
  drawGear(ctx, x + 116, y + 80, 20, 9, -0.4, '#8a6428', BRASS);
  ctx.fillStyle = 'rgba(127,212,168,0.5)';
  ctx.beginPath(); ctx.roundRect(x + 30, y + 160, 34, 62, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x + 104, y + 168, 30, 54, 7); ctx.fill();
  if (!hasItem(state, 'brass-crank')) {
    ctx.strokeStyle = BRASS_BRIGHT; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + 52, y + 292); ctx.lineTo(x + 84, y + 292);
    ctx.lineTo(x + 84, y + 258); ctx.lineTo(x + 118, y + 258);
    ctx.stroke();
    ctx.fillStyle = '#8a5a1e';
    ctx.beginPath(); ctx.roundRect(x + 114, y + 248, 26, 18, 6); ctx.fill();
    ctx.fillStyle = BRASS_BRIGHT;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('BRASS CRANK', x + w / 2, y + 326);
  } else {
    ctx.fillStyle = '#a7f3c5';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('crank taken', x + w / 2, y + 292);
  }
  // Chain across the doors with the padlock at its heart.
  if (!state.cabinetOpen) {
    ctx.strokeStyle = '#9aa2ae'; ctx.lineWidth = 7; ctx.setLineDash([12, 7]);
    ctx.beginPath(); ctx.moveTo(x + 4, y + 118); ctx.lineTo(x + w - 4, y + 196); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w - 4, y + 118); ctx.lineTo(x + 4, y + 196); ctx.stroke();
    ctx.setLineDash([]);
  }
  drawPadlock(ctx, x + w / 2, y + 168, state.cabinetOpen, state.padlockOiled);
  ctx.textAlign = 'left';
}

function drawMechanicalOwl(ctx, time) {
  const cx = 870, cy = 122;
  const bob = Math.sin(time * 1.6) * 2;
  ctx.fillStyle = WOOD_LIGHT;
  ctx.fillRect(cx - 58, cy + 44, 116, 10);
  ctx.fillStyle = '#6b4a22';
  ctx.beginPath(); ctx.ellipse(cx, cy + bob, 34, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6428';
  ctx.beginPath(); ctx.ellipse(cx - 30, cy + 8 + bob, 13, 30, 0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 30, cy + 8 + bob, 13, 30, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8d5a8';
  ctx.beginPath(); ctx.ellipse(cx, cy + 14 + bob, 20, 26, 0, 0, Math.PI * 2); ctx.fill();
  drawGear(ctx, cx, cy + 16 + bob, 13, 8, time * 0.8, BRASS, BRASS_BRIGHT);
  // Ear tufts and big amber eyes that blink.
  ctx.fillStyle = '#6b4a22';
  ctx.beginPath(); ctx.moveTo(cx - 30, cy - 30 + bob); ctx.lineTo(cx - 16, cy - 52 + bob); ctx.lineTo(cx - 6, cy - 30 + bob); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx + 30, cy - 30 + bob); ctx.lineTo(cx + 16, cy - 52 + bob); ctx.lineTo(cx + 6, cy - 30 + bob); ctx.closePath(); ctx.fill();
  const blink = Math.sin(time * 0.7) > 0.96;
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#fff7dd';
    ctx.beginPath(); ctx.arc(cx + side * 15, cy - 18 + bob, 12, 0, Math.PI * 2); ctx.fill();
    if (!blink) {
      ctx.fillStyle = '#1a0f04';
      ctx.beginPath(); ctx.arc(cx + side * 15, cy - 18 + bob, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffb347';
      ctx.beginPath(); ctx.arc(cx + side * 15 + 2, cy - 20 + bob, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 6 + bob); ctx.lineTo(cx + 6, cy - 6 + bob); ctx.lineTo(cx, cy + 4 + bob);
  ctx.closePath(); ctx.fill();
}

function drawPocketWatchShelf(ctx) {
  roundedRect(ctx, 982, 300, 136, 12, 4, WOOD_LIGHT, BRASS);
  for (let i = 0; i < 3; i++) {
    const cx = 1010 + i * 42, cy = 272;
    ctx.strokeStyle = BRASS; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, 300); ctx.lineTo(cx, cy + 16); ctx.stroke();
    ctx.fillStyle = PARCHMENT;
    ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (i - 1) * 7, cy - 10); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(242,212,146,0.8)';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('pocket watches', 1050, 336);
  ctx.textAlign = 'left';
}

function drawIronSafe(ctx, state, time) {
  const x = 982, y = 418, w = 136, h = 226;
  roundedRect(ctx, x, y, w, h, 12, '#1e2a2a', BRASS);
  roundedRect(ctx, x + 12, y + 14, w - 24, h - 28, 9, null, 'rgba(201,151,63,0.65)');
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SAFE', x + w / 2, y + 40);
  // Keypad grid, readable even on the cover frame.
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  keys.forEach((key, i) => {
    const kx = x + 24 + (i % 3) * 34;
    const ky = y + 62 + Math.floor(i / 3) * 34;
    roundedRect(ctx, kx, ky, 28, 28, 6, '#0d1414', BRASS);
    ctx.fillStyle = '#ffe9b0';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText(key, kx + 14, ky + 20);
  });
  ctx.fillStyle = state.safeOpen ? '#7fd4a8' : '#ff9d7a';
  ctx.beginPath(); ctx.arc(x + w / 2 - 34, y + h - 16, 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(state.safeOpen ? 'OPEN' : 'LOCKED', x + w / 2 + 8, y + h - 11);
  drawCandle(ctx, x + w - 8, y - 4, time, 0.8);
  ctx.textAlign = 'left';
}

function drawExitDoor(ctx, state, time) {
  const x = 1136, y = 126, w = 126, h = 520;
  roundedRect(ctx, x - 8, y - 10, w + 16, h + 14, 10, WOOD_DARK, BRASS);
  roundedRect(ctx, x, y, w, h, 8, state.escaped ? '#ffe9b0' : WOOD_MID, BRASS);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * (w / 4), y + 8); ctx.lineTo(x + i * (w / 4), y + h - 8); ctx.stroke();
  }
  roundedRect(ctx, x + 16, y + 26, w - 32, 118, 8, 'rgba(11,28,51,0.85)', BRASS);
  ctx.fillStyle = '#f4ecd2';
  ctx.beginPath(); ctx.arc(x + w / 2 + 18, y + 62, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', x + w / 2, y + 128);
  // Wheel socket waiting for the crank, sun-shaped keyhole beneath.
  const wheelX = x + w / 2, wheelY = y + 258;
  ctx.strokeStyle = hasItem(state, 'brass-crank') ? BRASS_BRIGHT : '#8a6428';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(wheelX, wheelY, 38, time * (state.escaped ? 0.6 : 0), time * (state.escaped ? 0.6 : 0) + Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 6;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + (state.escaped ? time * 0.6 : 0.4);
    ctx.beginPath();
    ctx.moveTo(wheelX, wheelY);
    ctx.lineTo(wheelX + Math.cos(a) * 38, wheelY + Math.sin(a) * 38);
    ctx.stroke();
  }
  ctx.fillStyle = '#170d05';
  ctx.beginPath(); ctx.arc(wheelX, wheelY, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(wheelX, wheelY, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(hasItem(state, 'brass-crank') ? 'CRANK READY' : 'NEEDS CRANK', wheelX, wheelY + 66);
  drawGear(ctx, wheelX, wheelY + 108, 17, 9, 0.3, hasItem(state, 'winding-key') ? '#2e9e68' : '#8a6428', BRASS_BRIGHT);
  ctx.fillStyle = '#f2d492';
  ctx.fillText(hasItem(state, 'winding-key') ? 'WIND KEY READY' : 'NEEDS WIND KEY', wheelX, wheelY + 148);
  if (!state.escaped) {
    ctx.strokeStyle = '#9aa2ae'; ctx.lineWidth = 7; ctx.setLineDash([12, 7]);
    ctx.beginPath(); ctx.moveTo(x + 2, y + 176); ctx.lineTo(x + w - 2, y + 214); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.textAlign = 'left';
}

function drawTopBanner(ctx, state) {
  ctx.fillStyle = '#170d05';
  ctx.fillRect(0, 0, 1280, 64);
  ctx.fillStyle = BRASS;
  ctx.fillRect(0, 64, 1280, 3);
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText("THE CLOCKMAKER'S LAST HOUR", 26, 41);
  ctx.fillStyle = '#f2d492';
  ctx.font = '17px Georgia, serif';
  const objective = currentObjective(state);
  ctx.fillText(objective, 470, 40);
  ctx.textAlign = 'right';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText(`⏱ ${formatClockTime(elapsedSeconds(state))}`, 1252, 41);
  ctx.textAlign = 'left';
}

function drawToast(ctx, state, now) {
  if (now > state.toastUntil || !state.toast) return;
  ctx.font = 'bold 19px Georgia, serif';
  const w = Math.min(1120, ctx.measureText(state.toast).width + 44);
  const x = (1280 - w) / 2, y = 662;
  roundedRect(ctx, x, y, w, 42, 10, 'rgba(23,13,5,0.94)', BRASS);
  ctx.fillStyle = '#ffe9b0';
  ctx.textAlign = 'center';
  ctx.fillText(state.toast, 640, y + 28);
  ctx.textAlign = 'left';
}

export function drawWorkshopRoom(ctx, state, time, now) {
  drawPlankWallAndFloor(ctx);
  drawMoonWindow(ctx, time);
  drawWallGears(ctx, time);
  drawGrandfatherClock(ctx, time);
  drawWorkDesk(ctx, state, time);
  drawDialCabinet(ctx, state, time);
  drawMechanicalOwl(ctx, time);
  drawGlassCabinet(ctx, state);
  drawPocketWatchShelf(ctx);
  drawIronSafe(ctx, state, time);
  drawExitDoor(ctx, state, time);
  drawBrassPlate(ctx, 'BLUEPRINT', 247, 656, false);
  drawBrassPlate(ctx, 'LOCK 1 · GEAR DIALS', 652, 372, !state.drawerOpen);
  drawBrassPlate(ctx, state.cabinetOpen ? 'LOCK 2 · OPEN' : 'LOCK 2 · PADLOCK', 880, 540, !state.cabinetOpen);
  drawBrassPlate(ctx, state.safeOpen ? 'LOCK 3 · OPEN' : 'LOCK 3 · KEYPAD', 1050, 386, !state.safeOpen);
  drawBrassPlate(ctx, 'EXIT DOOR', 1199, 664, !state.escaped);
  drawTopBanner(ctx, state);
  drawToast(ctx, state, now);
}

function drawZoomBackdrop(ctx, title, subtitle) {
  ctx.fillStyle = 'rgba(8, 4, 2, 0.78)';
  ctx.fillRect(0, 0, 1280, 800);
  roundedRect(ctx, 300, 104, 680, 560, 18, '#241407', BRASS);
  roundedRect(ctx, 316, 120, 648, 528, 14, WOOD_DARK, 'rgba(201,151,63,0.5)');
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 640, 176);
  ctx.fillStyle = '#d9bd82';
  ctx.font = '18px Georgia, serif';
  ctx.fillText(subtitle, 640, 208);
  ctx.fillStyle = '#9a7b45';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Esc or click outside to step back', 640, 636);
  ctx.textAlign = 'left';
}

export function drawBlueprintZoom(ctx) {
  drawZoomBackdrop(ctx, 'THE BLUEPRINT', 'Pinned under a pocket watch, ink still fresh.');
  drawBlueprintPaper(ctx, 390, 240, 500, 330, true);
}

export function drawClockZoom(ctx, time) {
  drawZoomBackdrop(ctx, 'THE STOPPED CLOCK', 'Its pendulum swings, but the hands refuse to move.');
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath(); ctx.arc(640, 368, 112, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(640, 368, 112, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 32px Georgia, serif';
  ctx.textAlign = 'center';
  for (let n = 1; n <= 12; n++) {
    const a = (n / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(n), 640 + Math.cos(a) * 84, 368 + Math.sin(a) * 84 + 11);
  }
  const hourAngle = ((11 + 47 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minuteAngle = (47 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(640, 368);
  ctx.lineTo(640 + Math.cos(hourAngle) * 56, 368 + Math.sin(hourAngle) * 56); ctx.stroke();
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(640, 368);
  ctx.lineTo(640 + Math.cos(minuteAngle) * 88, 368 + Math.sin(minuteAngle) * 88); ctx.stroke();
  roundedRect(ctx, 500, 508, 280, 58, 8, '#170d05', BRASS_BRIGHT);
  ctx.fillStyle = BRASS_BRIGHT;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('LAST CHIME', 640, 532);
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(STOPPED_CLOCK_TIME, 640, 560);
  void time;
  ctx.textAlign = 'left';
}

export function drawDialZoom(ctx, state, time) {
  drawZoomBackdrop(ctx, 'LOCK 1 · GEAR DIALS', 'Click a gear to turn it one tooth. The blueprint names the order.');
  const symbols = ['☀', '☾', '★'];
  for (let i = 0; i < 3; i++) {
    const cx = 470 + i * 170, cy = 382;
    drawGear(ctx, cx, cy, 66, 12, state.dials[i] * 0.628 + time * 0.04, '#a87c33', BRASS_BRIGHT);
    ctx.fillStyle = '#170d05';
    ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = BRASS_BRIGHT;
    ctx.font = 'bold 52px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(state.dials[i]), cx, cy + 19);
    ctx.fillStyle = '#f2d492';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText(`${symbols[i]} ${GEAR_DIAL_NAMES[i]}`, cx, cy + 112);
    ctx.fillStyle = '#9a7b45';
    ctx.font = '17px Georgia, serif';
    ctx.fillText('click to turn +1', cx, cy + 140);
  }
  ctx.textAlign = 'left';
}

export function drawKeypadZoom(ctx, state) {
  drawZoomBackdrop(ctx, 'LOCK 3 · SAFE KEYPAD', 'Four digits. The room has been showing you a time all along.');
  roundedRect(ctx, 470, 238, 340, 76, 12, '#0d1f16', EMERALD);
  ctx.fillStyle = '#7fd4a8';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.textAlign = 'center';
  const shown = (state.keypadEntry + '····').slice(0, 4).split('').join(' ');
  ctx.fillText(shown, 640, 292);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⏎'];
  keys.forEach((key, i) => {
    const kx = 492 + (i % 3) * 108;
    const ky = 338 + Math.floor(i / 3) * 72;
    const isEnter = key === '⏎';
    roundedRect(ctx, kx, ky, 92, 60, 12, isEnter ? EMERALD : '#2c1a08', BRASS);
    ctx.fillStyle = isEnter ? '#eafff2' : BRASS_BRIGHT;
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(key, kx + 46, ky + 41);
  });
  ctx.textAlign = 'left';
}

export function drawNoteZoom(ctx) {
  drawZoomBackdrop(ctx, "THE MAKER'S NOTE", 'Folded around the brass crank, in a careful hand.');
  roundedRect(ctx, 420, 238, 440, 330, 8, PARCHMENT, '#8a6a35');
  ctx.fillStyle = INK;
  ctx.font = 'italic 25px Georgia, serif';
  ctx.textAlign = 'center';
  const lines = [
    '“If you are reading this,',
    'the door has locked again.',
    '',
    'The safe remembers the hour',
    'my great clock last chimed.',
    '',
    'Crank the wheel. Wind the sun.',
    'Be home before dawn. — E.”',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 640, 302 + i * 34));
  ctx.textAlign = 'left';
}

export function drawDawnEnding(ctx, state, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#2b3a67');
  sky.addColorStop(0.45, '#c96f4a');
  sky.addColorStop(0.72, '#f2b25c');
  sky.addColorStop(1, '#ffe9b0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  const sunY = 520 - Math.min(150, time * 6);
  const sunGlow = ctx.createRadialGradient(640, sunY, 10, 640, sunY, 320);
  sunGlow.addColorStop(0, 'rgba(255,240,190,0.95)');
  sunGlow.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath(); ctx.arc(640, sunY, 62, 0, Math.PI * 2); ctx.fill();
  // Rooftops and clock towers silhouetted against the dawn.
  ctx.fillStyle = '#241407';
  const roofs = [[0, 560, 240], [210, 600, 220], [410, 545, 200], [590, 610, 240], [810, 560, 220], [1010, 600, 270]];
  for (const [x, y, w] of roofs) {
    ctx.fillRect(x, y, w, 800 - y);
    ctx.beginPath();
    ctx.moveTo(x - 12, y); ctx.lineTo(x + w / 2, y - 72); ctx.lineTo(x + w + 12, y);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillRect(604, 380, 72, 240);
  ctx.beginPath(); ctx.moveTo(592, 380); ctx.lineTo(640, 300); ctx.lineTo(688, 380); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PARCHMENT;
  ctx.beginPath(); ctx.arc(640, 432, 27, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(640, 432); ctx.lineTo(640, 414); ctx.moveTo(640, 432); ctx.lineTo(654, 438); ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  for (let i = 0; i < 26; i++) {
    ctx.globalAlpha = 0.55 + ((i * 7) % 10) / 22;
    ctx.fillRect(40 + ((i * 173) % 1180), 600 + ((i * 53) % 130), 14, 18);
  }
  ctx.globalAlpha = 1;
  // The mechanical owl, free at last, crosses the sunrise.
  const owlX = 240 + ((time * 46) % 820);
  const owlY = 210 + Math.sin(time * 2.2) * 16;
  ctx.fillStyle = '#241407';
  ctx.beginPath(); ctx.ellipse(owlX, owlY, 26, 19, 0, 0, Math.PI * 2); ctx.fill();
  const flap = Math.sin(time * 9) * 20;
  ctx.beginPath();
  ctx.moveTo(owlX - 8, owlY);
  ctx.quadraticCurveTo(owlX - 58, owlY - 34 - flap, owlX - 88, owlY - 6 - flap);
  ctx.quadraticCurveTo(owlX - 48, owlY + 8, owlX - 8, owlY + 8);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(owlX + 8, owlY);
  ctx.quadraticCurveTo(owlX + 58, owlY - 34 - flap, owlX + 88, owlY - 6 - flap);
  ctx.quadraticCurveTo(owlX + 48, owlY + 8, owlX + 8, owlY + 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#170d05';
  ctx.textAlign = 'center';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('ESCAPED AT DAWN', 640, 128);
  ctx.font = '24px Georgia, serif';
  ctx.fillText(`Out in ${formatClockTime(elapsedSeconds(state))} · hints used: ${state.hintsUsed} · the owl approves`, 640, 172);
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('Press R to play again', 640, 756);
  ctx.textAlign = 'left';
}
