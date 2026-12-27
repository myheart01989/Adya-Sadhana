/**
 * Web Audio synthesis utilities for sacred temple bell chimes,
 * gentle mala bead clicks, and a soft ambient tanpura-inspired drone.
 * Zero external audio files required — works offline in every browser.
 */

let sharedCtx: AudioContext | null = null;
let droneNodes: {
  gain: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
} | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

/** Resonant brass temple bell chime for ritual transitions & step changes */
export function playTempleBell(intensity: "soft" | "resonant" = "soft"): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  const peak = intensity === "resonant" ? 0.22 : 0.12;
  const duration = intensity === "resonant" ? 3.8 : 2.2;

  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(peak, now + 0.015);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  master.connect(ctx.destination);

  // Brass bell partial frequencies (fundamental + inharmonic overtones)
  const partials = [
    { freq: 432, amp: 1.0, decay: duration },
    { freq: 864, amp: 0.45, decay: duration * 0.72 },
    { freq: 1296, amp: 0.25, decay: duration * 0.55 },
    { freq: 1848, amp: 0.14, decay: duration * 0.4 },
    { freq: 2630, amp: 0.08, decay: duration * 0.28 },
  ];

  partials.forEach(({ freq, amp, decay }) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(amp * 0.5, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + decay + 0.05);
  });
}

/** Subtle wooden rudraksha bead tap sound for the 108-bead japa counter */
export function playBeadClick(isQuarterMark = false): void {
  if (isQuarterMark) {
    playTempleBell("soft");
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(190, now + 0.055);

  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

/** Toggle a warm, meditative C# / G# tanpura-inspired ambient drone */
export function startAmbientDrone(): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (droneNodes) return true;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(340, now);
  filter.Q.setValueAtTime(1.2, now);

  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.065, now + 2.2);

  // Subtle breathing LFO on filter cutoff
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(0.11, now);
  lfoGain.gain.setValueAtTime(75, now);
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start(now);

  // Sa (136.1 Hz Om/Earth frequency), Pa (204.15 Hz), low Sa (68.05 Hz)
  const freqs: Array<{ f: number; type: OscillatorType; vol: number }> = [
    { f: 68.05, type: "sine", vol: 0.55 },
    { f: 136.1, type: "triangle", vol: 0.42 },
    { f: 204.15, type: "sine", vol: 0.28 },
    { f: 272.2, type: "sine", vol: 0.14 },
  ];

  const oscillators: OscillatorNode[] = [];
  freqs.forEach(({ f, type, vol }) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(vol, now);
    osc.connect(g);
    g.connect(filter);
    osc.start(now);
    oscillators.push(osc);
  });

  filter.connect(master);
  master.connect(ctx.destination);
  droneNodes = { gain: master, oscillators, lfo };
  return true;
}

export function stopAmbientDrone(): void {
  if (!droneNodes || !sharedCtx) return;
  const { gain, oscillators, lfo } = droneNodes;
  const now = sharedCtx.currentTime;
  try {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
    setTimeout(() => {
      oscillators.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // already stopped
        }
      });
      try {
        lfo.stop();
        lfo.disconnect();
      } catch {
        // already stopped
      }
      gain.disconnect();
    }, 850);
  } catch {
    // ignore cleanup errors
  }
  droneNodes = null;
}

export function isAmbientDroneActive(): boolean {
  return droneNodes !== null;
}
