import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { MODE_META, useEngine } from "./EngineContext";

/**
 * Global vehicle reaction layer: idle vibration, headlight breathing,
 * ambient mode lighting, floor reflection strength and exhaust heat haze.
 * Purely presentational — sits above the page, never blocks interaction.
 */
export function VehicleReaction() {
  const { running, intensity, mode, launch } = useEngine();
  const shell = useRef<HTMLDivElement>(null);

  // micro camera vibration driven by rpm, applied to the whole page shell
  useEffect(() => {
    const root = document.getElementById("experience-shell");
    if (!root) return;
    if (!running) {
      root.style.transform = "";
      return;
    }
    let raf = 0;
    const tick = () => {
      const amp = 0.25 + intensity * 1.4 + (launch === "armed" ? 0.5 : 0);
      const t = performance.now();
      root.style.transform = `translate3d(${Math.sin(t / 37) * amp}px, ${Math.cos(t / 29) * amp}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      root.style.transform = "";
    };
  }, [running, intensity, launch]);

  if (!running) return null;

  return (
    <div ref={shell} className="pointer-events-none fixed inset-0 z-[89]">
      {/* ambient drive-mode lighting */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: 0.12 + intensity * 0.25 }}
        transition={{ duration: 0.6 }}
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${MODE_META[mode].ambient}, transparent 60%)`,
        }}
      />
      {/* headlight breathing / brightening */}
      <motion.div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2"
        animate={{ opacity: 0.25 + intensity * 0.55 }}
        transition={{ duration: 0.35 }}
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(193,18,31,0.22), transparent 55%)",
        }}
      />
      {/* stronger floor reflection under load */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[28vh]"
        animate={{ opacity: 0.1 + intensity * 0.5 }}
        transition={{ duration: 0.5 }}
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.10), rgba(193,18,31,0.06) 40%, transparent)",
          filter: `blur(${6 + intensity * 8}px)`,
        }}
      />
      {/* exhaust heat distortion */}
      <motion.div
        className="absolute bottom-[8vh] left-1/2 h-24 w-[38vw] -translate-x-1/2 rounded-full"
        animate={{
          opacity: intensity > 0.35 ? intensity * 0.5 : 0,
          scaleY: [1, 1.08, 1],
        }}
        transition={{ scaleY: { duration: 1.1, repeat: Infinity }, opacity: { duration: 0.4 } }}
        style={{
          background: "radial-gradient(ellipse, rgba(255,255,255,0.08), transparent 70%)",
          filter: "blur(14px)",
        }}
      />
    </div>
  );
}
