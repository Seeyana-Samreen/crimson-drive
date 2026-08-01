import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function EndingScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const carOpacity = useTransform(scrollYProgress, [0, 0.35], [0.5, 0]);
  const lightsOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.75], [1, 1, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 0.85]);

  return (
    <section
      ref={ref}
      aria-label="Closing sequence"
      className="relative h-[220svh] bg-black"
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.div
          style={{ opacity: carOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,255,255,0.05),transparent_60%)]"
        />

        <motion.div
          style={{ opacity: lightsOpacity }}
          className="animate-pulse-red absolute top-1/2 flex -translate-y-1/2 items-center gap-16 md:gap-28"
        >
          <span className="block h-1.5 w-24 rounded-full bg-[#c1121f] shadow-[0_0_80px_20px_rgba(193,18,31,0.55)] md:w-36" />
          <span className="block h-1.5 w-24 rounded-full bg-[#c1121f] shadow-[0_0_80px_20px_rgba(193,18,31,0.55)] md:w-36" />
        </motion.div>

        <motion.div
          style={{ opacity: titleOpacity }}
          className="relative z-10 px-6 text-center"
        >
          <h2 className="font-display text-[14vw] leading-[0.85] font-semibold tracking-tighter md:text-[8rem]">
            SHADOWED <span className="italic text-[#c1121f]">M4</span>
          </h2>
          <p className="mt-5 text-sm tracking-[0.3em] text-white/60">
            POWER LIVES IN THE SHADOWS
          </p>
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-white/35">
            A cinematic portfolio experience inspired by the BMW M4 Competition.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
