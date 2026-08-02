import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { useEngine } from "./EngineContext";

/**
 * Launch Control: arms after holding >6500 rpm for 3s, then the visitor
 * unchains the beast and the environment streaks into the driving experience.
 */
export function LaunchControl() {
  const { launch, beginLaunch, endLaunch, running } = useEngine();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = btn.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      const pull = d < 260 ? 1 - d / 260 : 0;
      el.style.transform = `translate3d(${dx * pull * 0.22}px, ${dy * pull * 0.22}px, 0) scale(${1 + pull * 0.05})`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [launch]);

  useEffect(() => {
    if (launch !== "launching") return;
    const t = window.setTimeout(() => {
      endLaunch();
      document.getElementById("driving")?.scrollIntoView({ behavior: "smooth" });
    }, 3400);
    return () => clearTimeout(t);
  }, [launch, endLaunch]);

  return (
    <>
      <AnimatePresence>
        {running && launch === "armed" && (
          <motion.div
            key="armed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="pointer-events-none fixed inset-0 z-[93] flex flex-col items-center justify-center gap-8 px-6"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(193,18,31,0.16),transparent_65%)] backdrop-blur-[2px]" />
            <motion.div
              initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-center"
            >
              <h3 className="font-display text-[9vw] leading-[0.9] font-semibold tracking-tighter md:text-[4.5rem]">
                LAUNCH CONTROL
                <br />
                <span className="text-[#c1121f]">ACTIVATED</span>
              </h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 1.2 }}
                className="mt-5 text-xs tracking-[0.4em] text-white/55"
              >
                READY TO UNLEASH THE BEAST
              </motion.p>
            </motion.div>

            <div className="pointer-events-auto relative">
              <button
                ref={btn}
                onClick={beginLaunch}
                data-cursor="hover"
                className="glass-strong red-glow rounded-full px-10 py-5 text-[11px] tracking-[0.45em] text-white transition-colors duration-500 hover:bg-white/10"
                style={{ willChange: "transform" }}
              >
                UNCHAIN THE BEAST
              </button>
            </div>

            <div className="relative flex gap-8 text-[9px] tracking-[0.3em] text-white/40">
              <span>TRACTION · MDM</span>
              <span>CLUTCH · ENGAGED</span>
              <span>RPM · 5 000</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* launch sequence — silence, then explosive streaking acceleration */}
      <AnimatePresence>
        {launch === "launching" && (
          <motion.div
            key="launching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed inset-0 z-[94] overflow-hidden bg-black/55"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1] }}
              transition={{ duration: 1.2, times: [0, 0.4, 1] }}
              className="absolute inset-0"
            >
              {Array.from({ length: 28 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute h-px rounded-full bg-white/60"
                  style={{ top: `${(i * 3.4 + 4) % 100}%`, left: "-30%", width: "40%" }}
                  animate={{ x: ["0vw", "160vw"], opacity: [0, 0.8, 0] }}
                  transition={{
                    duration: 0.5 + (i % 4) * 0.12,
                    repeat: Infinity,
                    delay: (i % 7) * 0.08,
                    ease: "easeIn",
                  }}
                />
              ))}
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_25%,#000_85%)]"
              animate={{ scale: [1, 1.15, 1.05] }}
              transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 3.2, times: [0, 0.35, 1] }}
              className="absolute inset-x-0 bottom-[18vh] text-center text-[10px] tracking-[0.5em] text-white/60"
            >
              ACCELERATING
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
