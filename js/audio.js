// Do Majör Pentatonik Frekansları (Hz) - Uyumlu, huzurlu tınılar
const PENTATONIC_NOTES = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99  // G5
];

export class GardenAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.isMuted = true;
    this.scheduledTimers = [];
  }

  // İlk kullanıcı etkileşiminde ses motorunu kurar
  init() {
    if (this.ctx) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    this.#setupAmbientWind();
  }

  // Pembe gürültü + alçak geçiren filtre ile doğal gece esintisi üretir
  #setupAmbientWind() {
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Paul Kellet algoritması ile yumuşak Pembe Gürültü (Pink Noise) sentezi
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = "lowpass";
    this.windFilter.frequency.value = 220;
    this.windFilter.Q.value = 1.2;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.35;

    noiseSource.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.masterGain);

    noiseSource.start();
  }

  // Sesi yumuşak geçişle açar veya kapatır
  async toggle() {
    this.init();

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    this.isMuted = !this.isMuted;
    const now = this.ctx.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(this.isMuted ? 0 : 0.75, now + 0.6);

    return !this.isMuted;
  }

  // Tek bir çiçeğin açılma anında pentatonik kalimba/çan tınısı çalar
  playBloomNote(x = 720, scale = 1) {
    if (this.isMuted || !this.ctx) return;

    const now = this.ctx.currentTime;
    // Küçük çiçekler tiz, büyük çiçekler daha tok notalar çalar
    const noteIndex = Math.floor(Math.random() * PENTATONIC_NOTES.length);
    const baseFreq = PENTATONIC_NOTES[noteIndex] * (scale < 0.75 ? 1.5 : 1);

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);

    // İkinci harmonik (çok hafif kristal parlaklığı için)
    const overtone = this.ctx.createOscillator();
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(baseFreq * 2, now);

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.065, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.012, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    // Stereo konumlandırma: Soldaki çiçek soldan, sağdaki sağdan duyulur
    const panner = this.ctx.createStereoPanner();
    const panValue = Math.max(-0.85, Math.min(0.85, (x - 720) / 720));
    panner.pan.value = panValue;

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(panner);
    panner.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.2);
    overtone.stop(now + 2.2);
  }

  // Tüm bahçenin açılma zamanlamasına göre notaları sıraya dizer
  scheduleGardenSymphony(gardenItems) {
    this.clearScheduled();

    for (const item of gardenItems) {
      // Taç yaprakların açıldığı an (delay + 1.95s)
      const bloomTimeMs = (item.delay + 1.95) * 1000;
      const timerId = setTimeout(() => {
        this.playBloomNote(item.x, item.scale);
      }, bloomTimeMs);

      this.scheduledTimers.push(timerId);
    }
  }

  // Rüzgâr dalgası ve imleç hızına göre esinti frekansını canlı günceller
  modulateWind(waveIntensity, pointerSpeed = 0) {
    if (this.isMuted || !this.ctx || !this.windFilter) return;

    const now = this.ctx.currentTime;
    // Dalga tepe noktasında ve fare hızlı hareket ettiğinde rüzgâr belirginleşir
    const targetFreq = 180 + Math.abs(waveIntensity) * 110 + Math.min(pointerSpeed * 18, 260);
    this.windFilter.frequency.setTargetAtTime(targetFreq, now, 0.15);
  }

  clearScheduled() {
    for (const id of this.scheduledTimers) {
      clearTimeout(id);
    }
    this.scheduledTimers = [];
  }
}