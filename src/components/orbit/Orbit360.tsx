import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { frames } from "./frames";
import { Particles } from "./Particles";

const N = frames.length;

export function Orbit360() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef({ t: 0 });
  const driftRef = useRef(0);

  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const [idle, setIdle] = useState(false);

  // ---- scroll-driven orbit -------------------------------------------------
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    const render = () => {
      const raw = progressRef.current.t + driftRef.current;
      const t = ((raw % N) + N) % N;
      const i = Math.floor(t);
      const blend = t - i;

      imgRefs.current.forEach((el, k) => {
        if (!el) return;
        let o = 0;
        if (k === i) o = 1 - blend;
        else if (k === (i + 1) % N) o = blend;
        el.style.opacity = String(o);
      });

      // cinematic camera: slow push + micro vertical drift + breathing tilt
      const phase = (t / N) * Math.PI * 2;
      const scale = 1.04 + Math.sin(phase) * 0.045;
      const y = Math.sin(phase * 2) * 12;
      const rot = Math.sin(phase) * 0.6;
      if (carRef.current) {
        carRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(${scale}) rotate(${rot}deg)`;
      }

      const next = (i + (blend > 0.5 ? 1 : 0)) % N;
      setIndex((prev) => (prev === next ? prev : next));
    };

    const st = ScrollTrigger.create({
      trigger: sectionRef.current!,
      start: "top top",
      end: "bottom bottom",
      pin: stageRef.current,
      pinSpacing: false,
      scrub: reduce ? true : 0.45,
      onUpdate: (self) => {
        progressRef.current.t = self.progress * N;
        render();
      },
    });

    render();
    return () => {
      st.kill();
    };
  }, []);

  // ---- showroom mode: idle 15s -> slow auto orbit ---------------------------
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let raf = 0;
    let last = performance.now();
    let running = false;

    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      driftRef.current += dt * 0.34;
      window.dispatchEvent(new Event("orbit-drift"));
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      setIdle(true);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (running) {
        running = false;
        cancelAnimationFrame(raf);
      }
      setIdle(false);
    };
    const reset = () => {
      stop();
      clearTimeout(timer);
      timer = setTimeout(start, 6000);
    };

    const events = ["mousemove", "scroll", "keydown", "touchstart", "wheel"];
    events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => {
      events.forEach((e) => window.removeEventListener(e, reset));
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  // drift repaint bridge (keeps render logic in one place)
  useEffect(() => {
    const onDrift = () => {
      const raw = progressRef.current.t + driftRef.current;
      const t = ((raw % N) + N) % N;
      const i = Math.floor(t);
      const blend = t - i;
      imgRefs.current.forEach((el, k) => {
        if (!el) return;
        el.style.opacity = String(k === i ? 1 - blend : k === (i + 1) % N ? blend : 0);
      });
      setIndex((prev) => {
        const next = (i + (blend > 0.5 ? 1 : 0)) % N;
        return prev === next ? prev : next;
      });
    };
    window.addEventListener("orbit-drift", onDrift);
    return () => window.removeEventListener("orbit-drift", onDrift);
  }, []);

  // ---- mouse-reactive reflection sheen -------------------------------------
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = sheenRef.current;
      if (!el) return;
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      el.style.background = `radial-gradient(60% 45% at ${x}% ${y}%, rgba(255,255,255,0.10), transparent 70%)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const frame = frames[index];

  return (
    <section
      id="orbit"
      ref={sectionRef}
      aria-label="360 degree BMW M4 Competition showcase"
      className="relative h-[420svh] bg-black"
    >
      <div
        ref={stageRef}
        className="relative h-[100svh] w-full overflow-hidden bg-black"
      >
        {/* environment: parallax showroom depth */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.07),transparent_60%)]" />
        <div className="animate-fog pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(255,255,255,0.06),transparent_60%)]" />
        <Particles count={40} />

        {/* the hero: cross-faded orbit renders */}
        <div
          ref={carRef}
          data-cursor="car"
          className="absolute inset-0 will-change-transform"
        >
          {frames.map((f, i) => (
            <img
              key={f.angle}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              src={f.src}
              width={1536}
              height={864}
              loading="eager"
              decoding="async"
              fetchPriority={i === 0 ? "high" : "low"}
              alt={
                i === 0
                  ? "Matte black BMW M4 Competition front view in a dark showroom"
                  : ""
              }
              aria-hidden={i !== 0}
              className="absolute inset-0 h-full w-full object-contain md:object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
        </div>

        {/* reflections + vignette */}
        <div ref={sheenRef} className="pointer-events-none absolute inset-0 mix-blend-screen" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_35%,rgba(0,0,0,0.6)_85%,#000_100%)]" />

        {/* hotspots */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${idle ? "opacity-0" : "opacity-100"}`}
        >
          {frame.hotspots.map((h) => (
            <button
              key={frame.angle + h.id}
              data-cursor="hotspot"
              onMouseEnter={() => setActive(h.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(h.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === h.id ? null : h.id)}
              aria-label={h.title}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
            >
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c1121f] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c1121f] shadow-[0_0_20px_rgba(193,18,31,0.95)]" />
              </span>
              <AnimatePresence>
                {active === h.id && (
                  <motion.span
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-strong absolute left-6 top-1/2 block w-60 -translate-y-1/2 rounded-xl p-4 text-left"
                  >
                    <span className="block text-[10px] tracking-[0.3em] text-[#c1121f]">
                      DETAIL
                    </span>
                    <span className="font-display mt-1 block text-sm font-medium text-white">
                      {h.title}
                    </span>
                    <span className="mt-2 block text-xs leading-relaxed text-white/60">
                      {h.desc}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        {/* scroll storytelling */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-14 transition-opacity duration-1000 md:px-14 ${idle ? "opacity-20" : "opacity-100"}`}
        >
          <div className="mx-auto max-w-6xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={frame.angle}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                  exit: { duration: 0.12 },
                }}
                className="max-w-xl"
              >
                <div className="text-[10px] tracking-[0.4em] text-[#c1121f]">
                  /// {frame.eyebrow}
                </div>
                <h2 className="font-display mt-3 text-[9vw] leading-[0.9] font-semibold tracking-tighter md:text-[4.5rem]">
                  {frame.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {frame.body}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* orbit dial */}
            <div className="mt-8 flex items-center gap-3">
              {frames.map((f, i) => (
                <span
                  key={f.angle}
                  className={`h-px transition-all duration-500 ${
                    i === index ? "w-10 bg-[#c1121f]" : "w-5 bg-white/25"
                  }`}
                />
              ))}
              <span className="ml-3 text-[10px] tracking-[0.35em] text-white/40">
                {String(frame.angle).padStart(3, "0")}°
              </span>
            </div>
          </div>
        </div>

        {idle && (
          <div className="pointer-events-none absolute inset-x-0 top-24 text-center text-[10px] tracking-[0.4em] text-white/30">
            SHOWROOM MODE — MOVE TO RESUME
          </div>
        )}
      </div>
    </section>
  );
}
