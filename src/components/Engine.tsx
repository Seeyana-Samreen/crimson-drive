import { motion } from "framer-motion";
import engineImg from "@/assets/engine-m4.jpg";

const specs = [
  ["Powerplant", "S58 · TwinPower Turbo Inline-6"],
  ["Displacement", "2 993 cc"],
  ["Transmission", "8-speed M Steptronic"],
  ["Drivetrain", "M xDrive AWD"],
  ["Chassis", "Adaptive M Suspension"],
  ["Braking", "M Compound · 380mm front"],
];

export function Engine() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-32 md:py-44">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-2 md:gap-20">
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/8"
        >
          <img src={engineImg} alt="S58 engine" loading="lazy" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-y-0 -left-full w-1/3 animate-scan bg-gradient-to-r from-transparent via-white/12 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent" />
        </motion.div>

        <div className="flex flex-col justify-center">
          <span className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 04 — HEART
          </span>
          <h2 className="font-display mt-4 text-[9vw] leading-[0.9] font-semibold tracking-tighter md:text-[4.5rem]">
            Engineered for <span className="text-white/50">precision.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/60">
            A hand-built high-revving straight-six with mono-scroll turbos and
            a forged crank. Response measured not in seconds, but in decisions.
          </p>

          <div className="mt-10 divide-y divide-white/8 border-y border-white/8">
            {specs.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="flex items-center justify-between py-4 text-sm"
              >
                <span className="text-[11px] tracking-[0.28em] text-white/50">
                  {k}
                </span>
                <span className="font-display text-right text-white">{v}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
