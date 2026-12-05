let audioCtx = null;
let muted = false;

function getCtx() {
  if (muted) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(val) {
  muted = Boolean(val);
}

export function isSoundMuted() {
  return muted;
}

function tone(freq, endFreq, duration, type = "sine", volume = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ses çalınamazsa sessizce geç
  }
}

export const sfx = {
  hoe() {
    tone(180, 95, 0.11, "triangle", 0.1);
  },
  plant() {
    tone(320, 440, 0.09, "sine", 0.07);
  },
  water() {
    tone(480, 680, 0.09, "sine", 0.06);
    tone(620, 820, 0.08, "sine", 0.05, 0.06);
  },
  harvest() {
    tone(523.25, 659.25, 0.09, "triangle", 0.09);
    tone(659.25, 783.99, 0.12, "triangle", 0.09, 0.08);
  },
  coin() {
    tone(987.77, 1318.5, 0.08, "sine", 0.08);
    tone(1318.5, 1567.98, 0.14, "sine", 0.08, 0.07);
  },
  heart() {
    tone(587.33, 880, 0.12, "sine", 0.07);
    tone(880, 1046.5, 0.14, "sine", 0.07, 0.09);
  },
  sleep() {
    tone(523.25, 392, 0.18, "sine", 0.07);
    tone(392, 329.63, 0.24, "sine", 0.06, 0.14);
  },
  quest() {
    tone(523.25, 523.25, 0.09, "triangle", 0.09, 0);
    tone(659.25, 659.25, 0.09, "triangle", 0.09, 0.09);
    tone(783.99, 1046.5, 0.22, "triangle", 0.1, 0.18);
  },
  error() {
    tone(220, 160, 0.12, "sawtooth", 0.05);
  },
  splash() {
    tone(380, 220, 0.14, "sine", 0.08);
    tone(520, 760, 0.12, "triangle", 0.06, 0.08);
  },
  craft() {
    tone(440, 554.37, 0.09, "triangle", 0.08);
    tone(554.37, 659.25, 0.1, "triangle", 0.08, 0.08);
    tone(659.25, 880, 0.16, "sine", 0.09, 0.16);
  },
};

// Hafif, sakin pentatonik akustik çiftlik arka plan müziği (CPU dostu)
const MELODY_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0, 329.63, 293.66, 329.63, 392.0];
let musicTimer = null;
let musicStep = 0;

export function isMusicPlaying() {
  return Boolean(musicTimer);
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function startMusic() {
  if (musicTimer) return;
  musicTimer = setInterval(() => {
    if (muted) return;
    const freq = MELODY_NOTES[musicStep % MELODY_NOTES.length];
    const bass = musicStep % 4 === 0 ? freq / 2 : null;
    tone(freq, freq, 0.42, "triangle", 0.025);
    if (bass) {
      tone(bass, bass, 0.65, "sine", 0.022);
    }
    musicStep += 1;
  }, 620);
}

export function toggleMusic() {
  if (musicTimer) {
    stopMusic();
    return false;
  }
  startMusic();
  return true;
}
