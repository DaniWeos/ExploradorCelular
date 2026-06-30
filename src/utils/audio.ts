/**
 * Safe audio synthesizer module using Web Audio API
 */
let audioCtx: AudioContext | null = null;

function initAudio() {
  if (typeof window === 'undefined') return;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  // Resume context if suspended (browser security blocks autoplay)
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

export function playTapSound() {
  try {
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {
    // Fail silently without crashing the app if audio is restricted
    console.warn('Audio feedback blocked by browser settings:', e);
  }
}

export function playSuccessSound() {
  try {
    initAudio();
    if (!audioCtx) return;

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'sine';
    // Arpeggio sound
    osc.frequency.setValueAtTime(261.63, t); // C4
    osc.frequency.setValueAtTime(329.63, t + 0.1); // E4
    osc.frequency.setValueAtTime(392.00, t + 0.2); // G4
    osc.frequency.setValueAtTime(523.25, t + 0.3); // C5

    gain.gain.setValueAtTime(0.12, t);
    gain.gain.setValueAtTime(0.12, t + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

    osc.start();
    osc.stop(t + 0.6);
  } catch (e) {
    console.warn('Success sound failed to play:', e);
  }
}

export function playErrorSound() {
  try {
    initAudio();
    if (!audioCtx) return;

    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.linearRampToValueAtTime(110, t + 0.3);

    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.start();
    osc.stop(t + 0.3);
  } catch (e) {
    console.warn('Error sound failed to play:', e);
  }
}

export function playCheerSound() {
  try {
    initAudio();
    if (!audioCtx) return;

    const t = audioCtx.currentTime;
    // Layered notes for a celebratory cord
    const frequencies = [261.63, 329.63, 392.00, 523.25, 659.25];
    
    frequencies.forEach((freq, index) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + index * 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, t + 0.4);

      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

      osc.start();
      osc.stop(t + 0.5);
    });
  } catch (e) {
    console.warn('Cheer sound failed:', e);
  }
}
