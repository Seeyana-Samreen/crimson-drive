import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import heroImg from "@/assets/hero-m4.jpg";
import rearImg from "@/assets/rear-m4.jpg";
import carbonImg from "@/assets/carbon-m4.jpg";

const paints = [
  { id: "matte-black", name: "Matte Black", hex: "#0a0a0a" },
  { id: "frozen-grey", name: "Frozen Grey", hex: "#5a5d61" },
  { id: "alpine-white", name: "Alpine White", hex: "#e8e8e8" },
  { id: "brooklyn-grey", name: "Brooklyn Grey", hex: "#2a2d31" },
  { id: "portimao", name: "Portimao Blue", hex: "#1a3b7c" },
  { id: "toronto-red", name: "Toronto Red", hex: "#8b0f10" },
];
const wheels = ["826 M Forged", "825 M Bi-Colour", "V-Spoke 763 M"];
const calipers = [
  { id: "red", name: "Red", hex: "#c1121f" },
  { id: "black", name: "Black", hex: "#111" },
  { id: "gold", name: "Gold", hex: "#c0a060" },
];
const angles = [
  { id: "front", name: "Front", img: heroImg },
  { id: "rear", name: "Rear", img: rearImg },
  { id: "detail", name: "Detail", img: carbonImg },
];

export function Configurator() {
  const [paint, setPaint] = useState(paints[0]);
  const [wheel, setWheel] = useState(wheels[0]);
  const [caliper, setCaliper] = useState(calipers[0]);
  const [angle, setAngle] = useState(angles[0]);

  const filter = useMemo(() => {
    // Simulate paint via CSS filter
    switch (paint.id) {
      case "alpine-white":
        return "brightness(1.5) saturate(0.5)";
      case "frozen-grey":
        return "brightness(1.15) saturate(0.6) contrast(0.95)";
      case "brooklyn-grey":
        return "brightness(0.95) saturate(0.7) hue-rotate(-5deg)";
      case "portimao":
        return "brightness(0.95) saturate(1.5) hue-rotate(190deg)";
      case "toronto-red":
        return "brightness(0.95) saturate(1.8) hue-rotate(-25deg)";
      default:
        return "brightness(1) saturate(1)";
    }
  }, [paint.id]);

  return (
    <section id="configurator" className="relative bg-[#050505] py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-14"
        >
          <span className="text-[10px] tracking-[0.4em] text-[#c1121f]">
            /// 06 — CONFIGURATOR
          </span>
          <h2 className="font-display mt-4 text-[10vw] leading-[0.9] font-semibold tracking-tighter md:text-[6rem]">
            Build your <span className="text-white/50">shadow.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={angle.id + paint.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                src={angle.img}
                alt={angle.name}
                loading="lazy"
                style={{ filter }}
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <div className="glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] text-white/80">
                {paint.name.toUpperCase()} · {wheel.toUpperCase()}
              </div>
              <div className="flex gap-2">
                {angles.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setAngle(a)}
                    className={`rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] transition-all ${
                      angle.id === a.id
                        ? "bg-white text-black"
                        : "glass text-white/70 hover:text-white"
                    }`}
                  >
                    {a.name.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-strong sticky top-24 flex flex-col gap-8 self-start rounded-2xl p-7">
            <Section title="Paint">
              <div className="grid grid-cols-6 gap-2">
                {paints.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPaint(p)}
                    aria-label={p.name}
                    className={`h-10 rounded-md border transition-all ${
                      paint.id === p.id
                        ? "border-white ring-2 ring-[#c1121f]/60"
                        : "border-white/10 hover:border-white/40"
                    }`}
                    style={{ background: p.hex }}
                  />
                ))}
              </div>
              <div className="mt-2 text-xs text-white/60">{paint.name}</div>
            </Section>

            <Section title="Wheel">
              <div className="flex flex-col gap-2">
                {wheels.map((w) => (
                  <button
                    key={w}
                    onClick={() => setWheel(w)}
                    className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-left text-xs transition-all ${
                      wheel === w
                        ? "border-white/40 bg-white/5 text-white"
                        : "border-white/10 text-white/60 hover:border-white/30"
                    }`}
                  >
                    <span>{w}</span>
                    {wheel === w && <span className="text-[#c1121f]">●</span>}
                  </button>
                ))}
              </div>
            </Section>

            <Section title="Brake Caliper">
              <div className="flex gap-2">
                {calipers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCaliper(c)}
                    className={`flex-1 rounded-lg border py-3 text-[11px] tracking-widest transition-all ${
                      caliper.id === c.id
                        ? "border-white/40 bg-white/5"
                        : "border-white/10 text-white/60 hover:border-white/30"
                    }`}
                  >
                    <span
                      className="mx-auto mb-1 block h-2 w-6 rounded-full"
                      style={{ background: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </Section>

            <div className="flex gap-2 pt-2">
              <button className="flex-1 rounded-full bg-[#c1121f] py-3 text-[11px] tracking-[0.3em] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(193,18,31,0.6)]">
                SAVE BUILD
              </button>
              <button className="glass rounded-full px-5 py-3 text-[11px] tracking-[0.3em]">
                SHARE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.3em] text-white/50">
        <span>{title.toUpperCase()}</span>
        <span className="h-px flex-1 bg-white/10 mx-3" />
      </div>
      {children}
    </div>
  );
}
