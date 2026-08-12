import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SPECS, carImage, formatPrice } from "./config";
import { useBuild } from "./BuildContext";

type Props = {
  onExit: () => void;
};

type Phase = "preparing" | "lights" | "arrival" | "hero" | "interactive";

type CameraSubject = "exterior" | "wheel" | "interior";

const CAMERAS: Array<{
  id: string;
  label: string;
  subject: CameraSubject;
  scale: number;
  x: number;
  y: number;
}> = [
  { id: "wide", label: "Wide", subject: "exterior", scale: 1.0, x: 0, y: 0 },
  { id: "front34", label: "Front 3/4", subject: "exterior", scale: 1.25, x: 4, y: 2 },
  { id: "lights", label: "Headlights", subject: "exterior", scale: 2.1, x: 18, y: 6 },
  { id: "badge", label: "Badge", subject: "exterior", scale: 2.4, x: 8, y: 2 },
  { id: "wheels", label: "Wheels", subject: "wheel", scale: 1, x: 0, y: 0 },
  { id: "interior", label: "Interior", subject: "interior", scale: 1, x: 0, y: 0 },
  { id: "side", label: "Side", subject: "exterior", scale: 1.5, x: -18, y: 3 },
];

export function Showroom({ onExit }: Props) {
  // single source of truth — live-synced with the configurator
  const { build, price, code } = useBuild();
  const [phase, setPhase] = useState<Phase>("preparing");
  const [cam, setCam] = useState(0);
  const [photoMode, setPhotoMode] = useState(false);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setPhase("lights"), 2400),
      window.setTimeout(() => setPhase("arrival"), 5200),
      window.setTimeout(() => setPhase("hero"), 8600),
      window.setTimeout(() => setPhase("interactive"), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // cinematic camera choreography until the hero moment
  useEffect(() => {
    if (phase !== "arrival" && phase !== "hero") return;
    let i = 0;
    const seq = [1, 2, 3, 4, 5, 6, 0];
    const id = window.setInterval(() => {
      setCam(seq[i % seq.length]);
      i++;
    }, 1400);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "interactive") setCam(0);
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") (photoMode ? setPhotoMode(false) : onExit());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoMode, onExit]);

  const camera = CAMERAS[cam];
  const carVisible = phase === "arrival" || phase === "hero" || phase === "interactive";
  const uiVisible = phase === "interactive" && !photoMode;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[200] overflow-hidden bg-black"
    >
      {/* SCENE 01 — preparing */}
      <AnimatePresence>
        {phase === "preparing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 z-40 flex flex-col items-center justify-center px-8 text-center"
          >
            <motion.h2
              initial={{ opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-sm tracking-[0.4em] text-white/90 md:text-lg"
            >
              PREPARING YOUR BMW...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 2, delay: 0.6 }}
              className="mt-6 max-w-md text-xs leading-relaxed text-white/50"
            >
              Please wait while we prepare your personalised BMW M4 Competition.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 02 — architectural lights coming alive */}
      <div className="pointer-events-none absolute inset-0">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "preparing" ? 0 : 1 }}
            transition={{ duration: 2.2, delay: 0.35 * i, ease: "easeOut" }}
            className="absolute top-0 h-[70%] w-[16%] blur-3xl"
            style={{
              left: `${6 + i * 20}%`,
              background: `linear-gradient(to bottom, ${build.paint.glow}, transparent 78%)`,
            }}
          />
        ))}
        {/* volumetric fog */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "preparing" ? 0 : 0.5 }}
          transition={{ duration: 3 }}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 65%, rgba(255,255,255,0.09), transparent 60%)",
          }}
        />
        {/* wet floor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "preparing" ? 0 : 1 }}
          transition={{ duration: 2.5, delay: 1 }}
          className="absolute inset-x-0 bottom-0 h-[38%]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(0,0,0,0.9))",
          }}
        />
        {/* floating dust */}
        {phase !== "preparing" &&
          Array.from({ length: 26 }).map((_, i) => (
            <span
              key={i}
              className="absolute h-[2px] w-[2px] rounded-full bg-white/40"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animation: `bmw-dust ${12 + (i % 7) * 2}s linear ${i * 0.4}s infinite`,
              }}
            />
          ))}
      </div>

      {/* SCENE 03/04 — every view reads directly from the shared build */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          opacity: carVisible ? 1 : 0,
          scale: camera.scale,
          x: `${camera.x}%`,
          y: `${camera.y}%`,
        }}
        transition={{
          opacity: { duration: 2.4, ease: "easeOut" },
          default: { duration: 2.4, ease: [0.22, 1, 0.36, 1] },
        }}
        style={{ willChange: "transform, opacity" }}
      >
        <AnimatePresence mode="sync" initial={false}>
          {camera.subject === "exterior" && (
            <motion.img
              key={`paint-${build.paint.id}-${build.wheel.id}`}
              src={carImage(build)}
              alt={`BMW M4 Competition in ${build.paint.name}`}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
              width={1536}
              height={960}
            />
          )}

          {camera.subject === "wheel" && (
            <motion.div
              key={`wheel-${build.wheel.id}-${build.caliper.id}`}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center bg-black"
            >
              <img
                src={build.wheel.image}
                alt={`${build.wheel.name} with ${build.caliper.name} brake calipers`}
                className="h-full w-full object-contain"
                width={768}
                height={768}
              />
              <motion.span
                key={build.caliper.id}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute left-[34%] top-1/2 h-[12%] min-h-10 w-[4.5%] min-w-3 -translate-y-1/2 rounded-full"
                style={{
                  background: build.caliper.hex,
                  boxShadow: `0 0 28px ${build.caliper.hex}`,
                }}
              />
              <BuildViewLabel eyebrow="WHEEL & BRAKE" title={build.wheel.name} detail={`${build.caliper.name} M calipers`} />
            </motion.div>
          )}

          {camera.subject === "interior" && (
            <motion.div
              key={`interior-${build.interior.id}`}
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-black"
            >
              <img
                src={build.interior.image}
                alt={build.interior.name}
                className="h-full w-full object-cover"
                width={1280}
                height={768}
              />
              <BuildViewLabel eyebrow="CABIN" title={build.interior.name} detail={build.interior.code} />
            </motion.div>
          )}
        </AnimatePresence>
        {/* moving rim light */}
        <motion.div
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          animate={{ opacity: [0.14, 0.32, 0.14], x: ["-12%", "12%", "-12%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: `radial-gradient(ellipse at 30% 40%, ${build.paint.glow}, transparent 55%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50" />
      </motion.div>

      {/* SCENE 06 — hero typography */}
      <AnimatePresence>
        {phase === "hero" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-[16%] z-30 text-center"
          >
            <h2 className="font-display text-2xl tracking-[0.3em] md:text-4xl">
              YOUR BMW M4 COMPETITION
            </h2>
            <p className="mt-4 text-[11px] tracking-[0.4em] text-white/50">
              CRAFTED TO YOUR VISION.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCENE 07 — interactive showroom UI */}
      <AnimatePresence>
        {uiVisible && (
          <>
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong absolute right-4 top-1/2 z-40 hidden w-[300px] -translate-y-1/2 rounded-2xl p-6 md:block"
            >
              <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">
                /// YOUR BUILD
              </div>
              <div className="font-display mt-3 text-xl tracking-tight">{SPECS.model}</div>
              <div className="mt-1 text-[10px] tracking-[0.3em] text-white/40">
                {code}
              </div>
              <dl className="mt-6 space-y-2.5 text-xs">
                <Row k="Paint" v={build.paint.name} />
                <Row k="Wheels" v={build.wheel.name} />
                <Row k="Calipers" v={build.caliper.name} />
                <Row k="Interior" v={build.interior.name} />
                <div className="my-3 h-px bg-white/10" />
                <Row k="Power" v={SPECS.power} />
                <Row k="Torque" v={SPECS.torque} />
                <Row k="0–100 km/h" v={SPECS.sprint} />
                <Row k="Top Speed" v={SPECS.topSpeed} />
                <div className="my-3 h-px bg-white/10" />
                <Row k="Estimated Price" v={formatPrice(price)} accent />
              </dl>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-x-0 bottom-6 z-40 flex flex-wrap items-center justify-center gap-2 px-4"
            >
              {CAMERAS.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setCam(i)}
                  className={`rounded-full px-4 py-2 text-[10px] tracking-[0.3em] transition-all hover:-translate-y-0.5 ${
                    cam === i ? "bg-white text-black" : "glass text-white/70"
                  }`}
                >
                  {c.label.toUpperCase()}
                </button>
              ))}
              <button
                onClick={() => setPhotoMode(true)}
                className="glass rounded-full px-4 py-2 text-[10px] tracking-[0.3em] text-white/80 transition-all hover:-translate-y-0.5"
              >
                PHOTO MODE
              </button>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onExit}
              className="glass absolute left-4 top-4 z-40 rounded-full px-5 py-2.5 text-[10px] tracking-[0.3em] text-white/80 transition-all hover:text-white"
            >
              ← BACK TO CONFIGURATOR
            </motion.button>
          </>
        )}
      </AnimatePresence>

      {/* Photo mode exit */}
      <AnimatePresence>
        {photoMode && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoMode(false)}
            className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/15 px-5 py-2 text-[10px] tracking-[0.3em] text-white/40 transition-all hover:text-white/80"
          >
            EXIT PHOTO MODE
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-[10px] tracking-[0.2em] text-white/40">{k.toUpperCase()}</dt>
      <dd className={`text-right text-xs ${accent ? "text-[#c1121f]" : "text-white/85"}`}>
        {v}
      </dd>
    </div>
  );
}

function BuildViewLabel({
  eyebrow,
  title,
  detail,
}: {
  eyebrow: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="pointer-events-none absolute bottom-[14%] left-6 z-20 md:left-14">
      <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">/// {eyebrow}</div>
      <div className="font-display mt-2 text-xl md:text-3xl">{title}</div>
      <div className="mt-2 text-[10px] tracking-[0.3em] text-white/50">{detail.toUpperCase()}</div>
    </div>
  );
}
