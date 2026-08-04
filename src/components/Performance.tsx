import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import wheelImg from "@/assets/wheel-m4.jpg";

const stats = [
  { value: 503, suffix: " HP", label: "Peak Output", desc: "S58 Twin-Turbo Inline-Six" },
  { value: 650, suffix: " Nm", label: "Torque", desc: "Available from 2 750 rpm" },
  { value: 3.5, suffix: "s", label: "0 – 100 km/h", desc: "M xDrive launch control", decimals: 1 },
  { value: 290, suffix: " km/h", label: "Top Speed", desc: "M Driver's Package" },
];

function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const display = useTransform(mv, (v) => v.toFixed(decimals));
  const inView = useInView(ref, { once: true, margin: "-20%" });
  useEffect(() => {
    if (inView) animate(mv, value, { duration: 2, ease: [0.22, 1, 0.36, 1] });
  }, [inView, value, mv]);
  return (
    <motion.span ref={ref}>
      <motion.span>{display}</motion.span>
    </motion.span>
  );
}

export function Performance() {
  return (
    <section
      id="performance"
      className="relative -mt-px overflow-hidden bg-[#050505] py-24 md:py-36"
    >
      <img
        src={wheelImg}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/2 hidden h-[120%] -translate-y-1/2 opacity-[0.18] mix-blend-screen md:block"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <span className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 01 — PERFORMANCE
          </span>
          <h2 className="font-display max-w-4xl text-[10vw] leading-[0.9] font-semibold tracking-tighter md:text-[6rem]">
            Engineered
            <br />
            <span className="text-white/50">to dominate.</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Every component of the M4 Competition exists for one reason —
            translating intent into motion with clinical precision.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.9, delay: i * 0.12 }}
              className="group relative bg-[#0b0b0b] p-8 transition-all duration-500 hover:bg-[#111111]"
            >
              <div className="absolute inset-x-0 top-0 h-px w-0 bg-[#c1121f] transition-all duration-700 group-hover:w-full" />
              <div className="font-display flex items-baseline text-5xl font-medium tracking-tight md:text-6xl">
                <Counter value={s.value} decimals={s.decimals ?? 0} />
                <span className="ml-1 text-2xl text-white/50">{s.suffix}</span>
              </div>
              <div className="mt-6 text-[11px] tracking-[0.3em] text-white/80">
                {s.label}
              </div>
              <div className="mt-1 text-xs text-white/40">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
