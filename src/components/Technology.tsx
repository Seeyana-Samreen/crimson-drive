import { motion } from "framer-motion";
import { Gauge, Sparkles, Radio, Wifi, ShieldCheck, Music4 } from "lucide-react";

const features = [
  { icon: Gauge, title: "BMW Curved Display", desc: "12.3\" + 14.9\" fused into a single glass surface." },
  { icon: Radio, title: "Adaptive M Suspension", desc: "Continuously variable damping tuned per corner." },
  { icon: Wifi, title: "Wireless Apple CarPlay", desc: "Native integration, Android Auto ready." },
  { icon: Music4, title: "Harman Kardon Surround", desc: "16 speakers, 464-watt studio calibration." },
  { icon: ShieldCheck, title: "Driving Assistant Pro", desc: "Adaptive cruise, lane keeping, emergency braking." },
  { icon: Sparkles, title: "Ambient Signature", desc: "Six configurable interior light modes." },
];

export function Technology() {
  return (
    <section id="technology" className="relative bg-black py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <span className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 05 — TECHNOLOGY
          </span>
          <h2 className="font-display mt-4 text-[10vw] leading-[0.9] font-semibold tracking-tighter md:text-[6rem]">
            Silent <span className="text-white/50">intelligence.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.08 }}
                className="glass group relative overflow-hidden rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#c1121f]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <Icon size={22} className="text-[#c1121f]" strokeWidth={1.4} />
                <div className="font-display mt-6 text-lg font-medium">
                  {f.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
