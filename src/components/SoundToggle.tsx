import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Ambient showroom atmosphere synthesised with the Web Audio API.
 * Muted by default — never autoplays.
 */
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gain: GainNode; stop: () => void } | null>(null);

  useEffect(() => {
    return () => {
      nodesRef.current?.stop();
      ctxRef.current?.close();
    };
  }, []);

  const toggle = async () => {
    if (on) {
      nodesRef.current?.stop();
      nodesRef.current = null;
      setOn(false);
      return;
    }

    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = ctxRef.current ?? new Ctx();
    ctxRef.current = ctx;
    await ctx.resume();

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // low room hum
    const hum = ctx.createOscillator();
    hum.type = "sine";
    hum.frequency.value = 54;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.12;
    hum.connect(humGain).connect(master);

    // filtered noise = ambient air / distant turbo spool
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 320;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.05;
    noise.connect(filter).connect(noiseGain).connect(master);

    hum.start();
    noise.start();
    master.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.6);

    nodesRef.current = {
      gain: master,
      stop: () => {
        master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
        setTimeout(() => {
          hum.stop();
          noise.stop();
          master.disconnect();
        }, 700);
      },
    };
    setOn(true);
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Mute ambient sound" : "Enable ambient sound"}
      className="glass fixed bottom-6 right-6 z-[90] grid h-11 w-11 place-items-center rounded-full text-white/70 transition-all duration-300 hover:scale-105 hover:text-white"
    >
      {on ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}
