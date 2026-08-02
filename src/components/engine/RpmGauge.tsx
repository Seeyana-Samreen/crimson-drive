import { IDLE_RPM, MAX_RPM } from "./EngineContext";

/** Sweep from 135deg to 405deg (270deg arc). */
const START = 135;
const SWEEP = 270;

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)] as const;
}

function arc(r: number, from: number, to: number) {
  const [x1, y1] = polar(100, 100, r, START + (from / MAX_RPM) * SWEEP);
  const [x2, y2] = polar(100, 100, r, START + (to / MAX_RPM) * SWEEP);
  const large = (to - from) / MAX_RPM > 0.5 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export function RpmGauge({ rpm, size = 132 }: { rpm: number; size?: number }) {
  const angle = START + (Math.max(0, Math.min(MAX_RPM, rpm)) / MAX_RPM) * SWEEP;
  const ticks = Array.from({ length: 15 });

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className="overflow-visible">
      <circle cx="100" cy="100" r="88" fill="rgba(255,255,255,0.02)" />
      <path d={arc(78, 0, MAX_RPM)} stroke="rgba(255,255,255,0.10)" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* zones */}
      <path d={arc(78, 0, 2500)} stroke="rgba(255,255,255,0.28)" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d={arc(78, 2500, 5500)} stroke="rgba(255,255,255,0.5)" strokeWidth="6" fill="none" />
      <path d={arc(78, 5500, MAX_RPM)} stroke="#c1121f" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* live value */}
      <path
        d={arc(66, 0, Math.max(1, Math.min(MAX_RPM, rpm)))}
        stroke="#c1121f"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity={rpm > IDLE_RPM * 0.5 ? 0.9 : 0.3}
      />
      {ticks.map((_, i) => {
        const v = (i / (ticks.length - 1)) * MAX_RPM;
        const a = START + (v / MAX_RPM) * SWEEP;
        const [x1, y1] = polar(100, 100, 60, a);
        const [x2, y2] = polar(100, 100, i % 2 === 0 ? 50 : 55, a);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={v >= 5500 ? "rgba(193,18,31,0.85)" : "rgba(255,255,255,0.35)"}
            strokeWidth={i % 2 === 0 ? 2 : 1}
          />
        );
      })}
      {/* needle */}
      <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "100px 100px", willChange: "transform" }}>
        <line x1="100" y1="100" x2="172" y2="100" stroke="#c1121f" strokeWidth="3" strokeLinecap="round" />
        <line x1="100" y1="100" x2="78" y2="100" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="100" cy="100" r="7" fill="#0b0b0b" stroke="rgba(255,255,255,0.25)" />
      <text
        x="100"
        y="150"
        textAnchor="middle"
        className="font-display"
        fill="rgba(255,255,255,0.9)"
        fontSize="26"
        fontWeight="600"
      >
        {Math.round(rpm).toLocaleString()}
      </text>
      <text x="100" y="166" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" letterSpacing="3">
        RPM
      </text>
    </svg>
  );
}
