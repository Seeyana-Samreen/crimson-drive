import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { engineAudio } from "@/lib/engineAudio";
import { useEngine } from "./EngineContext";

type Phase = "dark" | "key" | "unlocking" | "showroom" | "ignition";

/**
 * BMW Digital Key delivery experience — plays before the cinematic reveal.
 * Darkness -> key card -> unlock -> showroom awakens -> heartbeat -> start engine.
 */
export function DigitalKey({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("dark");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { startEngine } = useEngine();
  const timers = useRef<number[]>([]);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    timers.current.push(window.setTimeout(() => setPhase("key"), 1500));
    return () => timers.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      setTilt({ x: (e.clientY - cy) / cy, y: (e.clientX - cx) / cx });
      // magnetic start button
      const el = btn.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy);
        const pull = dist < 220 ? 1 - dist / 220 : 0;
        el.style.transform = `translate3d(${dx * pull * 0.25}px, ${dy * pull * 0.25}px, 0) scale(${1 + pull * 0.06})`;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [phase]);

  const unlock = async () => {
    if (phase !== "key") return;
    setPhase("unlocking");
    await engineAudio.unlockSound();
    timers.current.push(window.setTimeout(() => setPhase("showroom"), 2200));
    timers.current.push(
      window.setTimeout(() => {
        void engineAudio.heartbeat();
      }, 4200),
    );
  };

  const ignite = () => {
    setPhase("ignition");
    startEngine();
    timers.current.push(window.setTimeout(onDone, 3200));
  };

  return (
    <motion.div
      key="digital-key"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[95] overflow-hidden bg-black"
    >
      {/* showroom lighting waking up */}
      <AnimatePresence>
        {phase !== "dark" && phase !== "key" && (
          <motion.div
            key="showroom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3.5, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(255,255,255,0.07),transparent_55%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgba(255,255,255,0.05),transparent)]" />
            <div className="animate-fog absolute inset-0 bg-[radial-gradient(ellipse_at_50%_78%,rgba(255,255,255,0.05),transparent_60%)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* headlight welcome flash + rear lights */}
      <AnimatePresence>
        {(phase === "unlocking" || phase === "showroom" || phase === "ignition") && (
          <motion.div
            key="lights"
            className="pointer-events-none absolute left-1/2 top-[58%] flex -translate-x-1/2 items-center gap-24 md:gap-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.15, 0.5, 0.32] }}
            transition={{ duration: 2.6, times: [0, 0.12, 0.28, 0.6, 1] }}
          >
            <span className="block h-[3px] w-24 rounded-full bg-[#c1121f] shadow-[0_0_90px_26px_rgba(193,18,31,0.5)] md:w-40" />
            <span className="block h-[3px] w-24 rounded-full bg-[#c1121f] shadow-[0_0_90px_26px_rgba(193,18,31,0.5)] md:w-40" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* the key */}
      <AnimatePresence>
        {(phase === "key" || phase === "unlocking") && (
          <motion.div
            key="card"
            className="absolute inset-0 flex flex-col items-center justify-center gap-10 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              onClick={unlock}
              data-cursor="hotspot"
              aria-label="Tap the digital key to unlock"
              className="group relative aspect-[1.586/1] w-[300px] rounded-2xl md:w-[380px]"
              style={{ perspective: 1200 }}
              animate={
                phase === "unlocking"
                  ? { scale: [1, 1.08, 1.02], rotateY: [0, 190, 360] }
                  : { y: [0, -10, 0] }
              }
              transition={
                phase === "unlocking"
                  ? { duration: 1.6, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] transition-transform duration-300 group-hover:scale-[1.03]"
                style={{
                  transform: `rotateX(${-tilt.x * 7}deg) rotateY(${tilt.y * 10}deg)`,
                  background:
                    "linear-gradient(145deg,#2a2a2c 0%,#0d0d0f 45%,#1c1c1f 70%,#050506 100%)",
                }}
              >
                {/* brushed metal + micro scratches */}
                <div className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(115deg,rgba(255,255,255,0.5)_0px,rgba(255,255,255,0)_2px,rgba(255,255,255,0.18)_3px)]" />
                {/* travelling light */}
                <div
                  className="absolute inset-0 opacity-70 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(${100 + tilt.y * 25}deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)`,
                    transform: `translateX(${tilt.y * 12}%)`,
                  }}
                />
                <div className="relative flex h-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[11px] tracking-[0.45em] text-white/70">
                      BMW M
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                        phase === "unlocking"
                          ? "bg-[#4da3ff] shadow-[0_0_16px_4px_rgba(77,163,255,0.9)]"
                          : "bg-white/20"
                      }`}
                    />
                  </div>
                  <div>
                    <div className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                      SHADOWED M4
                    </div>
                    <div className="mt-1 text-[10px] tracking-[0.3em] text-white/45">
                      POWER LIVES IN THE SHADOWS
                    </div>
                  </div>
                </div>
              </div>
              {/* soft cast shadow */}
              <div className="absolute -bottom-10 left-1/2 h-6 w-3/4 -translate-x-1/2 rounded-[100%] bg-black/70 blur-2xl" />
            </motion.button>

            <motion.div
              className="text-center"
              animate={{ opacity: phase === "unlocking" ? 0 : 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-[10px] tracking-[0.5em] text-white/40">YOUR BMW IS WAITING</div>
              <div className="mt-3 animate-pulse text-xs tracking-[0.35em] text-white/70">
                TAP THE KEY TO UNLOCK
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* start engine */}
      <AnimatePresence>
        {phase === "showroom" && (
          <motion.div
            key="start"
            className="absolute inset-0 flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={btn}
              onClick={ignite}
              data-cursor="hover"
              className="glass-strong red-glow grid h-40 w-40 place-items-center rounded-full transition-[box-shadow,background-color] duration-500 hover:bg-white/8 md:h-48 md:w-48"
              style={{ willChange: "transform" }}
            >
              <span className="absolute inset-0 animate-ping rounded-full border border-[#c1121f]/25 [animation-duration:3.5s]" />
              <span className="font-display text-center text-[11px] leading-5 tracking-[0.35em] text-white/85">
                START
                <br />
                ENGINE
              </span>
            </button>
            <span className="text-[10px] tracking-[0.4em] text-white/30">
              ENGINE OFF · SYSTEMS READY
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ignition dashboard sweep */}
      <AnimatePresence>
        {phase === "ignition" && (
          <motion.div
            key="ignition"
            className="absolute inset-0 flex flex-col items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="glass-strong w-[300px] overflow-hidden rounded-xl p-5 md:w-[420px]"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between text-[9px] tracking-[0.35em] text-white/50">
                <span>BMW M SYSTEMS</span>
                <span className="text-[#c1121f]">ONLINE</span>
              </div>
              <motion.div
                className="mt-4 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#c1121f] to-white/70"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="mt-4 grid grid-cols-3 gap-3 text-[9px] tracking-[0.25em] text-white/45">
                <span>DRIVETRAIN</span>
                <span>M xDRIVE</span>
                <span className="text-right">IDLE 800</span>
              </div>
            </motion.div>
            <span className="text-[10px] tracking-[0.4em] text-white/35">IGNITION SEQUENCE</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
