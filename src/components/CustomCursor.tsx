import { useEffect, useRef, useState } from "react";

type Mode = "default" | "hover" | "car" | "hotspot";

const LABEL: Record<Mode, string> = {
  default: "",
  hover: "",
  car: "EXPLORE",
  hotspot: "DETAILS",
};

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
      }
      const el = e.target as HTMLElement | null;
      const ctx = el?.closest?.("[data-cursor]") as HTMLElement | null;
      const kind = ctx?.dataset.cursor;
      if (kind === "hotspot") setMode("hotspot");
      else if (kind === "car") setMode("car");
      else if (el?.closest?.("a, button, [data-cursor='hover']")) setMode("hover");
      else setMode("default");
    };

    let raf = 0;
    const tick = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 40}px, ${ry - 40}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  const scale =
    mode === "car" ? 1 : mode === "hotspot" ? 0.7 : mode === "hover" ? 0.55 : 0.42;
  const label = LABEL[mode];

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-[#c1121f]"
        style={{ willChange: "transform", opacity: mode === "car" ? 0 : 1 }}
      />
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[100] grid h-20 w-20 place-items-center"
        style={{ willChange: "transform" }}
      >
        <div
          className="grid h-full w-full place-items-center rounded-full border transition-[transform,border-color,background-color,box-shadow] duration-300"
          style={{
            transform: `scale(${scale})`,
            borderColor:
              mode === "default" ? "rgba(255,255,255,0.45)" : "rgba(193,18,31,0.9)",
            backgroundColor:
              mode === "car" || mode === "hotspot"
                ? "rgba(193,18,31,0.10)"
                : "transparent",
            boxShadow:
              mode === "car" || mode === "hotspot"
                ? "0 0 40px -8px rgba(193,18,31,0.8)"
                : "none",
          }}
        />
        {label && (
          <span className="absolute text-[9px] tracking-[0.3em] text-white/90">
            {label}
          </span>
        )}
      </div>

    </>
  );
}
