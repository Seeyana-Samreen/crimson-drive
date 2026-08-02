import { motion, AnimatePresence } from "framer-motion";
import { MODE_META, useEngine } from "./EngineContext";

/** Floating premium glass instrument cluster, visible while the engine runs. */
export function Dashboard() {
  const { running, rpm, mode, soundOn, launch, intensity } = useEngine();
  const speed = Math.round(Math.max(0, (rpm - 800) / 6200) * 305);
  const temp = Math.round(78 + intensity * 34);

  return (
    <AnimatePresence>
      {running && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong pointer-events-none fixed left-1/2 top-20 z-[91] hidden -translate-x-1/2 gap-7 rounded-2xl px-7 py-3 md:flex"
        >
          <Item label="RPM" value={Math.round(rpm).toLocaleString()} />
          <Item label="SPEED" value={`${speed} km/h`} />
          <Item label="MODE" value={MODE_META[mode].label} accent />
          <Item label="ENGINE" value={launch === "armed" ? "LAUNCH" : "RUNNING"} accent={launch === "armed"} />
          <Item label="TEMP" value={`${temp}°C`} />
          <Item label="SOUND" value={soundOn ? "ON" : "OFF"} />
          <div className="flex flex-col justify-center gap-1">
            <span className="text-[8px] tracking-[0.3em] text-white/35">FUEL</span>
            <div className="h-1 w-16 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#c1121f] to-white/70"
                style={{ width: `${Math.max(12, 92 - intensity * 30)}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Item({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[8px] tracking-[0.3em] text-white/35">{label}</span>
      <span
        className={`font-display text-sm tracking-tight ${accent ? "text-[#c1121f]" : "text-white/85"}`}
      >
        {value}
      </span>
    </div>
  );
}
