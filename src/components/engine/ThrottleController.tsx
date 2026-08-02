import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Power, Volume2, VolumeX } from "lucide-react";
import { RpmGauge } from "./RpmGauge";
import { MODE_META, useEngine } from "./EngineContext";
import type { EngineMode } from "@/lib/engineAudio";

const MODES: EngineMode[] = ["comfort", "sport", "sportplus"];

export function ThrottleController() {
  const {
    running,
    soundOn,
    rpm,
    throttle,
    mode,
    launch,
    startEngine,
    stopEngine,
    toggleSound,
    setThrottle,
    setMode,
  } = useEngine();
  const [open, setOpen] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const applyFromPointer = useCallback(
    (clientY: number) => {
      const el = track.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setThrottle(1 - (clientY - r.top) / r.height);
    },
    [setThrottle],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => dragging.current && applyFromPointer(e.clientY);
    const up = () => {
      if (!dragging.current) return;
      dragging.current = false;
      setThrottle(0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [applyFromPointer, setThrottle]);

  const pct = Math.round(throttle * 100);

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[92] -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0">
      <div className="pointer-events-auto flex flex-col items-center gap-3">
        <button
          onClick={() => setOpen((o) => !o)}
          className="glass rounded-full px-4 py-1.5 text-[9px] tracking-[0.35em] text-white/60 transition-colors hover:text-white"
        >
          {open ? "HIDE M CONTROL" : "M CONTROL"}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong flex items-stretch gap-5 rounded-3xl p-5"
              style={{
                boxShadow: running
                  ? "0 30px 90px -30px rgba(193,18,31,0.55)"
                  : "0 30px 80px -40px rgba(0,0,0,0.9)",
              }}
            >
              {/* gauge + status */}
              <div className="flex flex-col items-center gap-3">
                <RpmGauge rpm={running ? rpm : 0} size={126} />
                <div className="flex gap-1">
                  {MODES.map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`rounded-full px-2.5 py-1 text-[8px] tracking-[0.2em] transition-all duration-300 ${
                        mode === m
                          ? "bg-[#c1121f] text-white"
                          : "bg-white/5 text-white/45 hover:text-white/80"
                      }`}
                    >
                      {MODE_META[m].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* throttle */}
              <div className="flex flex-col items-center gap-2">
                <span className="text-[8px] tracking-[0.3em] text-white/40">THROTTLE</span>
                <div
                  ref={track}
                  onPointerDown={(e) => {
                    if (!running) return;
                    dragging.current = true;
                    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                    applyFromPointer(e.clientY);
                  }}
                  role="slider"
                  aria-label="Throttle"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pct}
                  tabIndex={0}
                  className={`relative h-[124px] w-11 overflow-hidden rounded-full border border-white/10 bg-black/50 ${
                    running ? "cursor-grab active:cursor-grabbing" : "opacity-40"
                  }`}
                >
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#8b0000] to-[#c1121f]"
                    style={{ height: `${pct}%`, transition: dragging.current ? "none" : "height .35s ease-out" }}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col-reverse">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <span key={i} className="mx-2 my-[7px] h-px bg-white/15" />
                    ))}
                  </div>
                </div>
                <span className="font-display text-[11px] text-white/70">{pct}%</span>
              </div>

              {/* actions */}
              <div className="flex flex-col justify-between gap-3">
                <button
                  onClick={running ? stopEngine : startEngine}
                  aria-label={running ? "Stop engine" : "Start engine"}
                  className={`grid h-16 w-16 place-items-center rounded-full border transition-all duration-500 ${
                    running
                      ? "border-[#c1121f]/70 bg-[#c1121f]/15 text-white shadow-[0_0_40px_-8px_rgba(193,18,31,0.9)]"
                      : "border-white/15 bg-white/5 text-white/60 hover:text-white"
                  }`}
                >
                  <Power size={18} />
                </button>
                <button
                  onClick={toggleSound}
                  aria-pressed={soundOn}
                  aria-label={soundOn ? "Mute sound" : "Enable sound"}
                  className="grid h-11 w-16 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/60 transition-colors hover:text-white"
                >
                  {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>
                <div className="text-center text-[8px] leading-3 tracking-[0.2em] text-white/35">
                  {launch === "armed" ? (
                    <span className="text-[#c1121f]">LAUNCH READY</span>
                  ) : running ? (
                    "ENGINE ON"
                  ) : (
                    "ENGINE OFF"
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
