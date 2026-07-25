import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-m4.jpg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-black"
    >
      {/* Massive outlined COMPETITION behind car */}
      <motion.h2
        style={{ opacity }}
        className="text-outline font-display pointer-events-none absolute inset-x-0 top-[26%] z-0 text-center text-[22vw] leading-none font-light tracking-[0.05em] md:top-[18%] md:text-[15vw]"
      >
        COMPETITION
      </motion.h2>

      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-10 will-change-transform"
      >
        <img
          src={heroImg}
          alt="BMW M4 Competition matte black"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,transparent_25%,rgba(0,0,0,0.55)_80%,#000_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-black" />
      </motion.div>

      {/* Fog */}
      <div className="animate-fog pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_75%,rgba(255,255,255,0.05),transparent_55%)]" />

      {/* Content overlay */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 z-20 flex flex-col justify-end px-6 pb-24 md:px-14 md:pb-28"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.35em] text-white/70"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse-red rounded-full bg-[#c1121f]" />
            SHADOWED · M4 COMPETITION · G82
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="font-display text-[13vw] leading-[0.88] font-semibold tracking-tighter md:text-[7.5rem]"
          >
            Power Lives
            <br />
            <span className="text-white/80">in the </span>
            <span className="italic text-[#c1121f]">Shadows.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="max-w-lg text-sm leading-relaxed text-white/60 md:text-base"
          >
            Twin-turbocharged inline-six. Carbon-forged silence. A machine
            engineered not to be noticed — until it is unmistakable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#performance"
              className="group inline-flex items-center gap-3 rounded-full bg-[#c1121f] px-7 py-3.5 text-[13px] font-medium tracking-widest text-white transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-[0_20px_50px_-15px_rgba(193,18,31,0.7)]"
            >
              EXPLORE PERFORMANCE
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#driving"
              className="glass group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[13px] font-medium tracking-widest text-white/90 transition-all duration-300 hover:brightness-125"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10">
                <Play size={10} className="translate-x-[1px]" fill="white" />
              </span>
              WATCH EXPERIENCE
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{ opacity }}
        className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 text-[10px] tracking-[0.4em] text-white/50"
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
