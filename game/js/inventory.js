// inventory.js — items the clockmaker's apprentice carries, and the brass
// inventory bar drawn along the bottom of the room frame.

export const ITEM_CATALOG = {
  'iron-key': { name: 'Iron Key', short: 'KEY', color: '#c8ccd4' },
  'oil-can': { name: 'Oil Can', short: 'OIL', color: '#7fd4a8' },
  'brass-crank': { name: 'Brass Crank', short: 'CRANK', color: '#e8b34b' },
  'winding-key': { name: 'Winding Key', short: 'WIND KEY', color: '#ffd97a' },
  'clockmaker-note': { name: "Maker's Note", short: 'NOTE', color: '#f0e2bc' },
};

export const INVENTORY_SLOTS = 5;

export function addItemToInventory(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function removeItemFromInventory(state, itemId) {
  state.inventory = state.inventory.filter((held) => held !== itemId);
}

function drawItemIcon(ctx, itemId, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (itemId === 'iron-key') {
    ctx.strokeStyle = '#d7dbe2';
    ctx.beginPath(); ctx.arc(-14, 0, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(26, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 10); ctx.moveTo(26, 0); ctx.lineTo(26, 13); ctx.stroke();
  } else if (itemId === 'oil-can') {
    ctx.fillStyle = '#1f6b4a';
    ctx.beginPath(); ctx.roundRect(-16, -6, 32, 24, 5); ctx.fill();
    ctx.strokeStyle = '#7fd4a8';
    ctx.beginPath(); ctx.moveTo(8, -6); ctx.lineTo(24, -22); ctx.stroke();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(27, -25, 4, 0, Math.PI * 2); ctx.fill();
  } else if (itemId === 'brass-crank') {
    ctx.strokeStyle = '#e8b34b';
    ctx.beginPath();
    ctx.moveTo(-24, 14); ctx.lineTo(-6, 14); ctx.lineTo(-6, -12); ctx.lineTo(16, -12);
    ctx.stroke();
    ctx.fillStyle = '#8a5a1e';
    ctx.beginPath(); ctx.roundRect(14, -18, 16, 12, 5); ctx.fill();
    ctx.beginPath(); ctx.arc(-24, 14, 7, 0, Math.PI * 2); ctx.fill();
  } else if (itemId === 'winding-key') {
    ctx.strokeStyle = '#ffd97a';
    ctx.beginPath(); ctx.arc(0, -12, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(0, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-9, 20); ctx.lineTo(9, 20); ctx.stroke();
  } else {
    ctx.fillStyle = '#f0e2bc';
    ctx.beginPath(); ctx.roundRect(-17, -20, 34, 40, 3); ctx.fill();
    ctx.strokeStyle = '#8a6a35'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(-11, -10 + i * 8); ctx.lineTo(11, -10 + i * 8); ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawInventoryBar(ctx, state) {
  ctx.fillStyle = '#170d05';
  ctx.fillRect(0, 716, 1280, 84);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(0, 716, 1280, 3);
  ctx.fillStyle = '#e8c87a';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 28, 748);
  ctx.fillStyle = '#9a7b45';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('click objects · H hint · R restart · Esc close', 28, 774);

  const slotW = 150;
  const startX = 470;
  for (let i = 0; i < INVENTORY_SLOTS; i++) {
    const x = startX + i * (slotW + 12);
    const itemId = state.inventory[i];
    ctx.fillStyle = itemId ? '#2c1a08' : '#201306';
    ctx.strokeStyle = itemId ? '#c9973f' : '#4d3517';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, 726, slotW, 64, 9); ctx.fill(); ctx.stroke();
    if (itemId) {
      drawItemIcon(ctx, itemId, x + 38, 758);
      ctx.fillStyle = ITEM_CATALOG[itemId].color;
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(ITEM_CATALOG[itemId].name, x + 68, 764);
    } else {
      ctx.fillStyle = '#5d4423';
      ctx.font = '15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('· empty ·', x + slotW / 2, 764);
    }
  }
  ctx.textAlign = 'left';
}
