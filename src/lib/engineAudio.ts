/**
 * Layered synthesised BMW-M-inspired engine audio.
 * Never autoplays — everything is created on an explicit user gesture.
 */
export type EngineMode = "comfort" | "sport" | "sportplus";

const MODE_TONE: Record<EngineMode, { gain: number; growl: number; cutoff: number }> = {
  comfort: { gain: 0.16, growl: 0.35, cutoff: 900 },
  sport: { gain: 0.24, growl: 0.6, cutoff: 1500 },
  sportplus: { gain: 0.32, growl: 0.85, cutoff: 2300 },
};

function noiseBuffer(ctx: AudioContext, seconds = 3) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export class EngineAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private ambGain: GainNode | null = null;
  private turboGain: GainNode | null = null;
  private osc: OscillatorNode[] = [];
  private turboOsc: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private started = false;
  mode: EngineMode = "sport";

  private ensure() {
    if (this.ctx) return this.ctx;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.master = master;
    return ctx;
  }

  async unlockSound() {
    const ctx = this.ensure();
    await ctx.resume();
    const t = ctx.currentTime;
    [1200, 900].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.13);
      g.gain.exponentialRampToValueAtTime(0.12, t + i * 0.13 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.13 + 0.09);
      o.connect(g).connect(this.master!);
      o.start(t + i * 0.13);
      o.stop(t + i * 0.13 + 0.12);
    });
    this.master!.gain.cancelScheduledValues(t);
    this.master!.gain.setValueAtTime(1, t);
  }

  /** One deep engine heartbeat pulse. */
  async heartbeat() {
    const ctx = this.ensure();
    await ctx.resume();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.55);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(g).connect(this.master!);
    o.start(t);
    o.stop(t + 1.2);
    this.master!.gain.setValueAtTime(1, t);
  }

  async startEngine(mode: EngineMode) {
    const ctx = this.ensure();
    await ctx.resume();
    this.mode = mode;
    if (this.started) return;
    this.started = true;
    const t = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = MODE_TONE[mode].cutoff;
    filter.Q.value = 0.8;
    this.filter = filter;

    const engineGain = ctx.createGain();
    engineGain.gain.value = 0;
    filter.connect(engineGain).connect(this.master!);
    this.engineGain = engineGain;

    // layered inline-six harmonics
    const shapes: OscillatorType[] = ["sawtooth", "square", "triangle"];
    [1, 2, 3].forEach((h, i) => {
      const o = ctx.createOscillator();
      o.type = shapes[i];
      o.frequency.value = 40 * h;
      const g = ctx.createGain();
      g.gain.value = [0.5, 0.22, 0.12][i];
      o.connect(g).connect(filter);
      o.start();
      this.osc.push(o);
    });

    // exhaust rumble noise
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer(ctx);
    noise.loop = true;
    const nf = ctx.createBiquadFilter();
    nf.type = "bandpass";
    nf.frequency.value = 160;
    nf.Q.value = 0.7;
    const ng = ctx.createGain();
    ng.gain.value = 0.35;
    noise.connect(nf).connect(ng).connect(filter);
    noise.start();

    // turbo spool
    const turbo = ctx.createOscillator();
    turbo.type = "sine";
    turbo.frequency.value = 2200;
    const tg = ctx.createGain();
    tg.gain.value = 0;
    turbo.connect(tg).connect(this.master!);
    turbo.start();
    this.turboOsc = turbo;
    this.turboGain = tg;

    // showroom ambience
    const amb = ctx.createBufferSource();
    amb.buffer = noiseBuffer(ctx, 4);
    amb.loop = true;
    const af = ctx.createBiquadFilter();
    af.type = "lowpass";
    af.frequency.value = 300;
    const ag = ctx.createGain();
    ag.gain.value = 0.03;
    amb.connect(af).connect(ag).connect(this.master!);
    amb.start();
    this.ambGain = ag;

    // ignition crank -> idle swell
    engineGain.gain.setValueAtTime(0.0001, t);
    engineGain.gain.linearRampToValueAtTime(0.9, t + 0.5);
    engineGain.gain.linearRampToValueAtTime(MODE_TONE[mode].gain, t + 1.8);
  }

  setMode(mode: EngineMode) {
    this.mode = mode;
    if (!this.ctx || !this.filter) return;
    this.filter.frequency.setTargetAtTime(MODE_TONE[mode].cutoff, this.ctx.currentTime, 0.3);
  }

  /** Called every frame with live rpm. */
  update(rpm: number) {
    if (!this.ctx || !this.engineGain) return;
    const t = this.ctx.currentTime;
    const tone = MODE_TONE[this.mode];
    const norm = Math.min(1, Math.max(0, (rpm - 800) / 6200));
    const base = 28 + (rpm / 7000) * 145;
    this.osc.forEach((o, i) => o.frequency.setTargetAtTime(base * (i + 1), t, 0.05));
    this.engineGain.gain.setTargetAtTime(tone.gain * (1 + norm * 1.9), t, 0.08);
    if (this.filter)
      this.filter.frequency.setTargetAtTime(tone.cutoff + norm * 2600, t, 0.08);
    if (this.turboGain && this.turboOsc) {
      this.turboGain.gain.setTargetAtTime(norm > 0.25 ? norm * 0.035 * tone.growl : 0, t, 0.15);
      this.turboOsc.frequency.setTargetAtTime(1800 + norm * 4200, t, 0.15);
    }
  }

  /** Subtle overrun exhaust pop. */
  pop() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = noiseBuffer(this.ctx, 0.2);
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 220;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.25 * MODE_TONE[this.mode].growl, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + 0.2);
  }

  stopEngine() {
    if (!this.ctx || !this.engineGain) return;
    const t = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(0.0001, t, 0.25);
    this.turboGain?.gain.setTargetAtTime(0.0001, t, 0.2);
    window.setTimeout(() => {
      this.osc.forEach((o) => {
        try {
          o.stop();
        } catch {
          /* already stopped */
        }
      });
      this.osc = [];
      try {
        this.turboOsc?.stop();
      } catch {
        /* noop */
      }
      this.turboOsc = null;
      this.started = false;
    }, 900);
  }

  setMuted(muted: boolean) {
    if (!this.ctx || !this.master) return;
    this.master.gain.setTargetAtTime(muted ? 0.0001 : 1, this.ctx.currentTime, 0.35);
  }

  suspend() {
    void this.ctx?.suspend();
  }
  resume() {
    void this.ctx?.resume();
  }
  dispose() {
    this.stopEngine();
    void this.ctx?.close();
    this.ctx = null;
  }
}

export const engineAudio = new EngineAudio();
