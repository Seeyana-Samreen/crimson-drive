import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import eyesImg from "@/assets/eyes-m4.jpg";
import heroImg from "@/assets/hero-m4.jpg";

/**
 * 10-second signature reveal:
 *  0.0-1.0  Black
 *  1.0-2.5  Eyes (red LED headlights)
 *  2.5-3.5  Breath (fog & particles)
 *  3.5-5.5  Face (kidney grille close)
 *  5.5-7.5  Beast (full car)
 *  7.5-10   Identity (typography + UI activation)
 */
export function CinematicReveal({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const s = (delay: number, next: number) =>
      timers.current.push(window.setTimeout(() => setStage(next), delay));
    s(1000, 1); // eyes
    s(2500, 2); // breath
    s(3500, 3); // face
    s(5500, 4); // beast
    s(7500, 5); // identity
    timers.current.push(window.setTimeout(onDone, 10000));
    return () => timers.current.forEach(clearTimeout);
  }, [onDone]);

  const skip = () => {
    timers.current.forEach(clearTimeout);
    setStage(5);
    setTimeout(onDone, 400);
  };

  return (
    <motion.div
      key="reveal"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      className="fixed inset-0 z-[90] overflow-hidden bg-black"
    >
      {/* Stage 1: Eyes */}
      <AnimatePresence>
        {stage >= 1 && stage < 3 && (
          <motion.div
            key="eyes"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <img
              src={eyesImg}
              alt=""
              className="h-full w-full object-cover opacity-95"
              style={{ filter: "brightness(1.05) contrast(1.1)" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage 2: Breath — fog + particles */}
      <AnimatePresence>
        {stage >= 2 && stage < 5 && (
          <motion.div
            key="breath"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6 }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="animate-fog absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,255,255,0.06),transparent_60%)]" />
            <Particles />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage 3-4: Face + Beast crossfade to the full car */}
      <AnimatePresence>
        {stage >= 3 && (
          <motion.div
            key="beast"
            initial={{ opacity: 0, scale: stage === 3 ? 1.35 : 1.12 }}
            animate={{
              opacity: 1,
              scale: stage >= 4 ? 1 : 1.35,
              x: stage >= 4 ? 0 : -20,
            }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={heroImg}
              alt="BMW M4 Competition"
              className="h-full w-full object-cover"
              style={{ objectPosition: stage === 3 ? "50% 62%" : "50% 55%" }}
            />
            {/* Cinematic spotlight vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_30%,rgba(0,0,0,0.55)_75%,#000_100%)]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage 5: Identity */}
      <AnimatePresence>
        {stage >= 5 && (
          <motion.div
            key="identity"
            className="absolute inset-x-0 bottom-[14vh] flex flex-col items-center gap-3 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-display text-[10vw] leading-[0.85] font-semibold tracking-tight text-white md:text-[7vw]">
              BMW M4
            </span>
            <span className="text-outline font-display text-[6vw] leading-none font-light tracking-[0.2em] md:text-[3vw]">
              COMPETITION
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip */}
      <button
        onClick={skip}
        className="absolute right-6 top-6 z-10 text-xs tracking-[0.3em] text-white/50 transition-colors hover:text-white"
      >
        SKIP INTRO →
      </button>

      {/* Deep bottom vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
    </motion.div>
  );
}

function Particles() {
  const dots = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0">
      {dots.map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-[2px] w-[2px] rounded-full bg-white/50"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
          animate={{
            y: [-10, -60],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 6 + (i % 5),
            repeat: Infinity,
            delay: (i % 10) * 0.3,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
