// ===== Sound: generated with the Web Audio API =====

let audioCtx = null;
let soundEnabled = true;

function setSoundEnabled(value) {
  soundEnabled = value;
}

// Browsers only allow audio after a click, so we create it lazily
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Play one note: frequency (Hz), delay (s), length (s), wave shape, loudness
function playTone(freq, delay, duration, type, volume) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + delay;

  osc.type = type;
  osc.frequency.value = freq;

  // Quick fade in and fade out so there are no clicks
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function playSound(name) {
  if (!soundEnabled) return;

  switch (name) {
    case "add":
      playTone(523, 0, 0.12, "sine", 0.2);
      playTone(659, 0.08, 0.15, "sine", 0.2);
      break;

    case "complete":
      playTone(659, 0, 0.15, "triangle", 0.25);
      playTone(880, 0.1, 0.25, "triangle", 0.25);
      break;

    case "uncheck":
      playTone(440, 0, 0.1, "sine", 0.18);
      playTone(330, 0.09, 0.15, "sine", 0.18);
      break;

    case "delete":
      playTone(180, 0, 0.18, "sawtooth", 0.1);
      break;

    case "levelup":
      playTone(523, 0, 0.18, "triangle", 0.28);
      playTone(659, 0.13, 0.18, "triangle", 0.28);
      playTone(784, 0.26, 0.18, "triangle", 0.28);
      playTone(1047, 0.39, 0.5, "triangle", 0.3);
      break;

    case "reset":
      playTone(784, 0, 0.15, "sine", 0.2);
      playTone(523, 0.12, 0.15, "sine", 0.2);
      playTone(392, 0.24, 0.3, "sine", 0.2);
      break;
  }
}