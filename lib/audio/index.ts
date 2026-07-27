class AudioManager {
  private static instance: AudioManager;
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = true;
  private initialized: boolean = false;

  private constructor() {
    // Singleton pattern
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  // Inicializa o AudioContext imediatamente no gesto do usuário.
  // Deve ser chamado diretamente dentro de um event handler (click/touch)
  // para garantir que o contexto seja criado no mesmo frame do gesto.
  public initOnUserGesture(): void {
    if (this.initialized) return;
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
      }
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API não suportado ou bloqueado:', e);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!muted && this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  // Synthesize 8-bit sound effects (no external mp3 files required)
  public playClick(): void {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {
      console.warn('Failed to play click sound:', e);
    }
  }

  // Som de porta de vidro deslizante pesada:
  // Composto por trilho metálico (ruído filtrado) + impacto de fechamento suave
  public playDoor(): void {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;
      const duration = 1.4; // duração total do som (match da animação)

      // ── Camada 1: Ruído de trilho metálico (sliding rail noise) ──
      const bufferSize = ctx.sampleRate * duration;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        noiseData[i] = (Math.random() * 2 - 1) * 0.6;
      }
      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;

      // Filtro passa-banda simula o ranger do trilho (frequência média)
      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(800, now);
      bandpass.frequency.linearRampToValueAtTime(200, now + duration);
      bandpass.Q.value = 1.8;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0, now);
      noiseGain.gain.linearRampToValueAtTime(0.12, now + 0.05); // fade-in rápido
      noiseGain.gain.linearRampToValueAtTime(0.08, now + duration * 0.7);
      noiseGain.gain.linearRampToValueAtTime(0, now + duration); // fade-out suave

      noiseSource.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noiseSource.start(now);
      noiseSource.stop(now + duration);

      // ── Camada 2: Impacto inicial (clunk de desbloqueio) ──
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(120, now);
      thud.frequency.exponentialRampToValueAtTime(40, now + 0.15);
      thudGain.gain.setValueAtTime(0.25, now);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      thud.connect(thudGain);
      thudGain.connect(ctx.destination);
      thud.start(now);
      thud.stop(now + 0.2);

      // ── Camada 3: Impacto final (batida suave de encaixe) ──
      const endThud = ctx.createOscillator();
      const endGain = ctx.createGain();
      endThud.type = 'sine';
      endThud.frequency.setValueAtTime(90, now + duration - 0.05);
      endThud.frequency.exponentialRampToValueAtTime(30, now + duration + 0.1);
      endGain.gain.setValueAtTime(0.15, now + duration - 0.05);
      endGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.15);
      endThud.connect(endGain);
      endGain.connect(ctx.destination);
      endThud.start(now + duration - 0.05);
      endThud.stop(now + duration + 0.15);
    } catch (e) {
      console.warn('Falha ao reproduzir som de porta:', e);
    }
  }

  public playConfirm(): void {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      
      // Note 1: C5
      const osc1 = this.audioCtx.createOscillator();
      const gain1 = this.audioCtx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(523.25, now);
      gain1.gain.setValueAtTime(0.2, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc1.connect(gain1);
      gain1.connect(this.audioCtx.destination);
      osc1.start(now);
      osc1.stop(now + 0.1);

      // Note 2: E5
      const osc2 = this.audioCtx.createOscillator();
      const gain2 = this.audioCtx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(659.25, now + 0.08);
      gain2.gain.setValueAtTime(0.25, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc2.connect(gain2);
      gain2.connect(this.audioCtx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.25);
    } catch (e) {
      console.warn('Failed to play confirm sound:', e);
    }
  }

  public playSelect(): void {
    if (this.isMuted || !this.audioCtx) return;
    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(600, now);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.03);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch (e) {
      console.warn('Failed to play select sound:', e);
    }
  }
}

export const audioManager = AudioManager.getInstance();
