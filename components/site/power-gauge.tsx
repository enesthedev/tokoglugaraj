import { cn } from "@/lib/utils";

/**
 * A segmented radial power gauge — the packages' section-appropriate signature
 * (replacing the equalizer, which now lives only in the hero). A 180° arc split
 * into three segments; the tier lights that many in glowing red. The RMS power
 * figure sits in the well. Pure SVG, deterministic, SSR-safe.
 */

const CX = 100;
const CY = 104;
const R = 74;
const GAP_DEG = 8; // gap between the three segments

// Polar → cartesian on the upper semicircle (y-down, angle CCW from +x).
function polar(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + R * Math.cos(rad), y: CY - R * Math.sin(rad) };
}

// Arc path for a segment spanning [aDeg → bDeg] with aDeg > bDeg (drawn clockwise).
function segPath(aDeg: number, bDeg: number) {
  const a = polar(aDeg);
  const b = polar(bDeg);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${R} ${R} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

// Three equal 60° segments across the 180° arc, inset by the gap.
const SEGMENTS = [0, 1, 2].map((i) => {
  const start = 180 - i * 60 - GAP_DEG / 2;
  const end = 180 - (i + 1) * 60 + GAP_DEG / 2;
  return segPath(start, end);
});

type PowerGaugeProps = {
  /** How many of the three segments light up (1–3). */
  tier: 1 | 2 | 3;
  /** RMS power figure shown in the well, e.g. "4.000W". */
  power: string;
  className?: string;
  /** unique suffix so multiple gauges don't share filter ids */
  id?: string;
};

export function PowerGauge({ tier, power, className, id = "pg" }: PowerGaugeProps) {
  return (
    <svg
      viewBox="0 0 200 118"
      className={cn("w-full", className)}
      role="img"
      aria-label={`Güç seviyesi ${tier}/3 · ${power} RMS`}
    >
      <defs>
        <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {SEGMENTS.map((d, i) => {
        const lit = i < tier;
        return (
          <path
            key={i}
            d={d}
            fill="none"
            strokeLinecap="round"
            strokeWidth="10"
            stroke={lit ? "var(--signal)" : "currentColor"}
            className={lit ? undefined : "text-white/10"}
            filter={lit ? `url(#${id}-glow)` : undefined}
          />
        );
      })}

      {/* the well: power figure + unit */}
      <text
        x={CX}
        y="90"
        textAnchor="middle"
        fill="var(--paper)"
        fontFamily="var(--font-display)"
        fontWeight="700"
        fontSize="38"
        letterSpacing="0.01em"
      >
        {power}
      </text>
      <text
        x={CX}
        y="110"
        textAnchor="middle"
        fill="currentColor"
        className="text-steel"
        fontFamily="var(--font-mono)"
        fontSize="11"
        letterSpacing="0.18em"
      >
        RMS · {tier}/3
      </text>
    </svg>
  );
}
