import { motion } from "framer-motion";
import { useState } from "react";
import interiorImg from "@/assets/interior-m4.jpg";

const hotspots = [
  { id: "wheel", x: 22, y: 55, title: "M Sport Wheel", desc: "Alcantara rim with red 12 o'clock marker and carbon fiber shift paddles." },
  { id: "display", x: 46, y: 32, title: "Curved Display", desc: "12.3\" instrument cluster + 14.9\" central touchscreen." },
  { id: "trim", x: 62, y: 60, title: "Carbon Trim", desc: "Exposed weave interior trim across dash and console." },
  { id: "gear", x: 55, y: 78, title: "M Selector", desc: "8-speed M Steptronic with Drivelogic." },
  { id: "seat", x: 82, y: 82, title: "M Seats", desc: "Merino leather with illuminated M logo and red contrast stitching." },
];

export function Interior() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="interior" className="relative bg-black py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14 flex flex-col gap-4"
        >
          <span className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 03 — COCKPIT
          </span>
          <h2 className="font-display text-[10vw] leading-[0.9] font-semibold tracking-tighter md:text-[6rem]">
            The driver's <span className="text-white/50">altar.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-white/8"
        >
          <img
            src={interiorImg}
            alt="BMW M4 interior cockpit"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

          {hotspots.map((h) => (
            <button
              key={h.id}
              onMouseEnter={() => setActive(h.id)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setActive(active === h.id ? null : h.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              aria-label={h.title}
            >
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c1121f] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#c1121f] shadow-[0_0_18px_rgba(193,18,31,0.9)]" />
              </span>
              {active === h.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="glass-strong absolute left-6 top-1/2 w-56 -translate-y-1/2 rounded-xl p-4 text-left"
                >
                  <div className="text-[10px] tracking-[0.3em] text-[#c1121f]">
                    DETAIL
                  </div>
                  <div className="font-display mt-1 text-sm font-medium">
                    {h.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    {h.desc}
                  </p>
                </motion.div>
              )}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
