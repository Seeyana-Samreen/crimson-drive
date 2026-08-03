import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Showroom } from "./configurator/Showroom";

import {
  Build,
  CALIPERS,
  DEFAULT_BUILD,
  INTERIORS,
  PAINTS,
  SPECS,
  WHEELS,
  buildCode,
  buildPrice,
  formatPrice,
} from "./configurator/config";

export function Configurator() {
  const [build, setBuild] = useState<Build>(DEFAULT_BUILD);
  const [saved, setSaved] = useState(false);
  const [showroom, setShowroom] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // bump on every change → drives the cinematic camera breathing motion
  const [pulse, setPulse] = useState(0);

  const price = useMemo(() => buildPrice(build), [build]);
  const customised = useMemo(
    () =>
      build.paint.id !== DEFAULT_BUILD.paint.id ||
      build.wheel.id !== DEFAULT_BUILD.wheel.id ||
      build.caliper.id !== DEFAULT_BUILD.caliper.id ||
      build.interior.id !== DEFAULT_BUILD.interior.id,
    [build],
  );

  const set = <K extends keyof Build>(key: K, value: Build[K]) => {
    setBuild((b) => ({ ...b, [key]: value }));
    setPulse((p) => p + 1);
    setSaved(false);
  };

  const reset = () => {
    setBuild(DEFAULT_BUILD);
    setPulse((p) => p + 1);
    setSaved(false);
  };

  useEffect(() => {
    if (!saved) return;
    const t = window.setTimeout(() => setSaved(false), 4200);
    return () => clearTimeout(t);
  }, [saved]);

  useEffect(() => {
    if (!showroom) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showroom]);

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
          {/* ——— LIVE PREVIEW ——— */}
          <div className="flex flex-col gap-6">
            <motion.div
              key={pulse}
              initial={{ scale: 1.012 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/8 bg-black"
              style={{ willChange: "transform" }}
            >
              <AnimatePresence mode="sync">
                <motion.img
                  key={build.paint.id}
                  src={build.paint.image}
                  alt={`BMW M4 Competition in ${build.paint.name}`}
                  width={1536}
                  height={960}
                  loading="lazy"
                  initial={{ opacity: 0, scale: 1.035 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.55, ease: "easeInOut" },
                    scale: { duration: 1.6, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ willChange: "opacity, transform" }}
                />
              </AnimatePresence>

              {/* lighting adaptation to the selected paint */}
              <motion.div
                key={`glow-${build.paint.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9 }}
                className="pointer-events-none absolute inset-0 mix-blend-screen"
                style={{
                  background: `radial-gradient(ellipse at 55% 35%, ${build.paint.glow}, transparent 60%)`,
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* wheel + caliper live inset */}
              <div className="absolute bottom-4 right-4 flex items-end gap-3">
                <div className="glass relative h-24 w-24 overflow-hidden rounded-xl md:h-28 md:w-28">
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={build.wheel.id}
                      src={build.wheel.image}
                      alt={build.wheel.name}
                      width={768}
                      height={768}
                      loading="lazy"
                      initial={{ opacity: 0, rotate: -14 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <motion.span
                    key={build.caliper.id}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-2 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full"
                    style={{
                      background: build.caliper.hex,
                      boxShadow: `0 0 14px ${build.caliper.hex}`,
                    }}
                  />
                </div>
                <div className="glass relative h-24 w-32 overflow-hidden rounded-xl md:h-28 md:w-40">
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={build.interior.id}
                      src={build.interior.image}
                      alt={build.interior.name}
                      width={1280}
                      height={768}
                      loading="lazy"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="glass absolute bottom-5 left-5 rounded-full px-4 py-1.5 text-[10px] tracking-[0.3em] text-white/80">
                {build.paint.name.toUpperCase()} · {build.paint.code}
              </div>
            </motion.div>

            {/* ——— SPECIFICATION PANEL ——— */}
            <div className="glass-strong grid grid-cols-2 gap-x-8 gap-y-3 rounded-2xl p-6 md:grid-cols-3">
              <Spec k="Model" v={SPECS.model} />
              <Spec k="Paint" v={build.paint.name} />
              <Spec k="Wheels" v={build.wheel.name} />
              <Spec k="Calipers" v={build.caliper.name} />
              <Spec k="Interior" v={build.interior.name} />
              <Spec k="Build Code" v={buildCode(build)} />
              <Spec k="Power" v={SPECS.power} />
              <Spec k="Torque" v={SPECS.torque} />
              <Spec k="0–100 km/h" v={SPECS.sprint} />
              <Spec k="Top Speed" v={SPECS.topSpeed} />
              <Spec k="Estimated Price" v={formatPrice(price)} accent />
            </div>
          </div>

          {/* ——— OPTIONS ——— */}
          <div className="glass-strong sticky top-24 flex flex-col gap-8 self-start rounded-2xl p-7">
            <Section title="Paint">
              <div className="grid grid-cols-7 gap-2">
                {PAINTS.map((p) => {
                  const active = build.paint.id === p.id;
                  return (
                    <motion.button
                      key={p.id}
                      onClick={() => set("paint", p)}
                      aria-label={p.name}
                      aria-pressed={active}
                      whileTap={{ scale: 0.92 }}
                      animate={{ scale: active ? 1.12 : 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22 }}
                      className={`h-10 rounded-md border transition-colors duration-300 ${
                        active
                          ? "border-white"
                          : "border-white/10 hover:border-white/40"
                      }`}
                      style={{
                        background: p.hex,
                        boxShadow: active
                          ? `0 0 0 2px rgba(193,18,31,0.55), 0 10px 26px -8px ${p.glow}`
                          : "none",
                      }}
                    />
                  );
                })}
              </div>
              <div className="mt-3 flex items-baseline justify-between text-xs">
                <span className="text-white/70">{build.paint.name}</span>
                <span className="text-white/35">
                  {build.paint.price ? formatPrice(build.paint.price) : "Included"}
                </span>
              </div>
            </Section>

            <Section title="Wheel">
              <div className="flex flex-col gap-2">
                {WHEELS.map((w) => {
                  const active = build.wheel.id === w.id;
                  return (
                    <motion.button
                      key={w.id}
                      onClick={() => set("wheel", w)}
                      whileTap={{ scale: 0.985 }}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-xs transition-all ${
                        active
                          ? "border-white/40 bg-white/5 text-white"
                          : "border-white/10 text-white/60 hover:border-white/30"
                      }`}
                    >
                      <img
                        src={w.image}
                        alt=""
                        aria-hidden
                        width={768}
                        height={768}
                        loading="lazy"
                        className="h-9 w-9 rounded-full object-cover"
                      />
                      <span className="flex-1">
                        {w.name}
                        <span className="block text-[10px] text-white/35">{w.size}</span>
                      </span>
                      {active && <span className="text-[#c1121f]">●</span>}
                    </motion.button>
                  );
                })}
              </div>
            </Section>

            <Section title="Brake Caliper">
              <div className="flex gap-2">
                {CALIPERS.map((c) => {
                  const active = build.caliper.id === c.id;
                  return (
                    <motion.button
                      key={c.id}
                      onClick={() => set("caliper", c)}
                      whileTap={{ scale: 0.94 }}
                      animate={{ scale: active ? 1.06 : 1 }}
                      className={`flex-1 rounded-lg border py-3 text-[10px] tracking-widest transition-colors ${
                        active
                          ? "border-white/40 bg-white/5 text-white"
                          : "border-white/10 text-white/55 hover:border-white/30"
                      }`}
                      style={{
                        boxShadow: active ? `0 0 18px -4px ${c.hex}` : "none",
                      }}
                    >
                      <span
                        className="mx-auto mb-1 block h-2 w-6 rounded-full"
                        style={{ background: c.hex }}
                      />
                      {c.name}
                    </motion.button>
                  );
                })}
              </div>
            </Section>

            <Section title="Interior">
              <div className="grid grid-cols-2 gap-2">
                {INTERIORS.map((it) => {
                  const active = build.interior.id === it.id;
                  return (
                    <motion.button
                      key={it.id}
                      onClick={() => set("interior", it)}
                      whileTap={{ scale: 0.97 }}
                      className={`overflow-hidden rounded-lg border text-left transition-all ${
                        active
                          ? "border-white/50 bg-white/5"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <img
                        src={it.image}
                        alt={it.name}
                        width={1280}
                        height={768}
                        loading="lazy"
                        className="h-14 w-full object-cover"
                      />
                      <span className="block px-2.5 py-2 text-[10px] leading-tight text-white/70">
                        {it.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </Section>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => setSaved(true)}
                className="flex-1 rounded-full bg-[#c1121f] py-3 text-[11px] tracking-[0.3em] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_rgba(193,18,31,0.6)]"
              >
                SAVE BUILD
              </button>
              <button
                onClick={reset}
                className="glass rounded-full px-5 py-3 text-[11px] tracking-[0.3em] text-white/75 transition-all hover:text-white"
              >
                RESET
              </button>
            </div>

            <AnimatePresence>
              {customised && (
                <motion.button
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setShowroom(true)}
                  className="glass-strong group relative overflow-hidden rounded-full py-4 text-[11px] tracking-[0.35em] text-white transition-all hover:-translate-y-0.5"
                  style={{ boxShadow: `0 18px 50px -18px ${build.paint.glow}` }}
                >
                  <span className="relative z-10">SEE YOUR BUILD IN THE SHOWROOM</span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </motion.button>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs"
                >
                  <div className="text-[10px] tracking-[0.3em] text-[#c1121f]">
                    BUILD SAVED
                  </div>
                  <div className="mt-2 text-white/70">{buildCode(build)}</div>
                  <div className="mt-1 text-white/45">
                    {build.paint.name} · {build.wheel.code} · {build.caliper.name} ·{" "}
                    {build.interior.name}
                  </div>
                  <div className="mt-2 text-white/85">{formatPrice(price)}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {showroom && <Showroom build={build} onExit={() => setShowroom(false)} />}
          </AnimatePresence>,
          document.body,
        )}

    </section>
  );
}

function Spec({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[9px] tracking-[0.25em] text-white/35">{k.toUpperCase()}</div>
      <motion.div
        key={v}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className={`mt-1 text-xs ${accent ? "text-[#c1121f]" : "text-white/85"}`}
      >
        {v}
      </motion.div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-[10px] tracking-[0.3em] text-white/50">
        <span>{title.toUpperCase()}</span>
        <span className="mx-3 h-px flex-1 bg-white/10" />
      </div>
      {children}
    </div>
  );
}
