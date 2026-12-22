// audio.js — every sound is synthesized with WebAudio: ticking, gear clicks,
// padlock clunks, keypad beeps, the owl, and the final dawn chime. No files.

let audioContext = null;
let tickTimer = null;

function ensureAudioContext() {
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (Ctor) audioContext = new Ctor();
  }
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone({ frequency = 440, duration = 0.12, type = 'sine', gain = 0.08, slideTo = null, delay = 0 }) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noiseBurst({ duration = 0.08, gain = 0.05, delay = 0, filterFrequency = 1800 }) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = filterFrequency;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter).connect(amp).connect(ctx.destination);
  source.start(start);
}

export function playGearClick() {
  noiseBurst({ duration: 0.045, gain: 0.09, filterFrequency: 2600 });
  tone({ frequency: 1180, duration: 0.05, type: 'square', gain: 0.018 });
}

export function playPaperRustle() {
  noiseBurst({ duration: 0.22, gain: 0.045, filterFrequency: 900 });
}

export function playPadlockClunk() {
  tone({ frequency: 160, slideTo: 70, duration: 0.18, type: 'triangle', gain: 0.14 });
  noiseBurst({ duration: 0.07, gain: 0.08, filterFrequency: 700, delay: 0.02 });
}

export function playKeypadBeep(digit) {
  tone({ frequency: 620 + digit * 45, duration: 0.09, type: 'sine', gain: 0.06 });
}

export function playWrongBuzz() {
  tone({ frequency: 140, duration: 0.28, type: 'sawtooth', gain: 0.05 });
  tone({ frequency: 147, duration: 0.28, type: 'sawtooth', gain: 0.04 });
}

export function playDrawerSlide() {
  noiseBurst({ duration: 0.4, gain: 0.06, filterFrequency: 420 });
  tone({ frequency: 220, slideTo: 330, duration: 0.35, type: 'triangle', gain: 0.03 });
}

export function playPickupChime() {
  tone({ frequency: 880, duration: 0.14, gain: 0.05 });
  tone({ frequency: 1318, duration: 0.2, gain: 0.05, delay: 0.09 });
}

export function playOwlHoot() {
  tone({ frequency: 392, slideTo: 330, duration: 0.22, type: 'sine', gain: 0.07 });
  tone({ frequency: 392, slideTo: 311, duration: 0.34, type: 'sine', gain: 0.07, delay: 0.3 });
}

export function playCrankRatchet() {
  for (let i = 0; i < 7; i++) {
    noiseBurst({ duration: 0.04, gain: 0.07, filterFrequency: 2000 + i * 160, delay: i * 0.13 });
  }
}

export function playDawnChime() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => {
    tone({ frequency, duration: 1.4, type: 'sine', gain: 0.07, delay: i * 0.28 });
    tone({ frequency: frequency * 2, duration: 0.7, type: 'sine', gain: 0.02, delay: i * 0.28 });
  });
}

export function startClockTicking() {
  if (tickTimer) return;
  let high = false;
  tickTimer = setInterval(() => {
    high = !high;
    noiseBurst({ duration: 0.03, gain: 0.016, filterFrequency: high ? 3200 : 2400 });
  }, 1000);
}

export function unlockAudioOnFirstGesture() {
  ensureAudioContext();
  startClockTicking();
}
