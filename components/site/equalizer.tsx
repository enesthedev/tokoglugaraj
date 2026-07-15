import { cn } from "@/lib/utils";

/**
 * The site's signature: a real-time spectrum analyzer (RTA) — the meter the
 * shop reads while tuning a car by measurement ("ölçerek akort · DSP"). It
 * replaces the frequency-response curve with the equalizer people expect from
 * a system, without becoming a generic music-player bar-bouncer.
 *
 * What keeps it honest as a *measurement* instrument, not decoration:
 *  - Peak-hold caps hang above every bar, tracing the tuning envelope (the old
 *    "bass-forward house curve" lives on as the ceiling the bars rise toward).
 *  - The Hz axis + faint dB gridlines stay (hero variant).
 * Bars dance beneath their caps via staggered, deterministic CSS keyframes
 * (see `.eq-bar` + `@keyframes eq-*`) — no JS, no Web Audio, SSR-safe.
 *
 * Bar heights are normalized 0..1 across a log frequency axis (20Hz → 20kHz);
 * presets encode each package's real character (see `CHARACTER`).
 */

// Plot area inside the 720×240 viewBox (shared with the readout chrome).
const VB_W = 720;
const VB_H = 240;
const X0 = 14;
const X1 = 706;
const Y_TOP = 30;
const Y_BOTTOM = 206;

const HZ_LABELS = ["20", "60", "200", "1k", "5k", "20k"] as const;

// Tuning character per package, sampled low→high. Resampled to the bar count.
export const CHARACTER = {
  // bass-forward house curve — the hero readout
  hero: [0.86, 0.93, 0.8, 0.6, 0.52, 0.5, 0.53, 0.6, 0.66, 0.5, 0.32],
  // Giriş — modest, close to flat with a small low-end lift
  giris: [0.54, 0.6, 0.58, 0.54, 0.5, 0.5, 0.5, 0.52, 0.52, 0.46, 0.36],
  // Performans — a balanced smile: clean bass + a touch of presence
  performans: [0.72, 0.83, 0.72, 0.58, 0.5, 0.48, 0.5, 0.59, 0.62, 0.5, 0.36],
  // Yarış — an aggressive SPL bass shelf
  yaris: [0.95, 0.99, 0.9, 0.7, 0.56, 0.5, 0.5, 0.56, 0.63, 0.52, 0.34],
} as const;

export type BarsPreset = keyof typeof CHARACTER;

// The three dance patterns, distributed round-robin across bars so the
// spectrum never pulses in unison. Names must match @keyframes in globals.css.
const EQ_KEYFRAMES = ["eq-a", "eq-b", "eq-c"] as const;

function py(v: number) {
  return Y_TOP + (Y_BOTTOM - Y_TOP) * (1 - v);
}

/** Linearly resample a coarse character array to `n` bars. */
function resample(src: readonly number[], n: number): number[] {
  if (n <= 1) return [src[0] ?? 0];
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * (src.length - 1);
    const lo = Math.floor(t);
    const hi = Math.ceil(t);
    const f = t - lo;
    out.push(src[lo] * (1 - f) + src[hi] * f);
  }
  return out;
}

type EqualizerProps = {
  preset?: BarsPreset;
  data?: number[];
  /** hero → grid + Hz axis + live dance; mini → bare static bars for cards */
  variant?: "hero" | "mini";
  animate?: boolean;
  className?: string;
  /** unique suffix so multiple equalizers don't share <defs> ids */
  id?: string;
};

export function Equalizer({
  preset = "hero",
  data,
  variant = "hero",
  animate = true,
  className,
  id = preset,
}: EqualizerProps) {
  const isHero = variant === "hero";
  const n = isHero ? 24 : 14;
  const heights = data ? resample(data, n) : resample(CHARACTER[preset], n);

  const gid = `eq-${id}`;
  const slot = (X1 - X0) / n;
  const barW = slot * 0.58;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={cn("w-full", className)}
      role="img"
      aria-label="Frekans spektrumu — bas ağırlıklı akort"
    >
      <defs>
        <linearGradient id={`${gid}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--signal)" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {isHero ? (
        <g stroke="currentColor" className="text-white/[0.08]" strokeWidth="1">
          {/* horizontal dB gridlines */}
          {[0.25, 0.5, 0.75].map((v) => (
            <line key={v} x1={X0} y1={py(v)} x2={X1} y2={py(v)} />
          ))}
        </g>
      ) : null}

      {/* the bars — dance beneath their peak-hold caps */}
      <g>
        {heights.map((v, i) => {
          const x = X0 + slot * i + (slot - barW) / 2;
          const topY = py(v);
          const h = Y_BOTTOM - topY;
          // Deterministic per-bar timing → desynced, SSR-safe (no random).
          const dur = 0.85 + (i % 5) * 0.16;
          const delay = -(((i * 13) % 110) / 100);
          const dancing = animate && isHero;
          return (
            <g key={i}>
              <rect
                x={x}
                y={topY}
                width={barW}
                height={h}
                rx={Math.min(2, barW / 2)}
                fill={`url(#${gid}-bar)`}
                className={dancing ? "eq-bar" : undefined}
                style={
                  dancing
                    ? {
                        animationName: EQ_KEYFRAMES[i % EQ_KEYFRAMES.length],
                        animationDuration: `${dur}s`,
                        animationDelay: `${delay}s`,
                      }
                    : undefined
                }
              />
              {/* peak-hold cap — the envelope ceiling (the tuning curve) */}
              <rect
                x={x}
                y={topY - 3}
                width={barW}
                height={2.5}
                rx={1.25}
                fill="var(--signal)"
              />
            </g>
          );
        })}
      </g>

      {isHero ? (
        <g fill="currentColor" className="text-steel" fontSize="13" fontFamily="var(--font-mono)">
          {HZ_LABELS.map((label, i) => {
            const x = X0 + ((X1 - X0) * i) / (HZ_LABELS.length - 1);
            const anchor = i === 0 ? "start" : i === HZ_LABELS.length - 1 ? "end" : "middle";
            return (
              <text key={label} x={x} y={Y_BOTTOM + 24} textAnchor={anchor}>
                {label}
              </text>
            );
          })}
        </g>
      ) : null}
    </svg>
  );
}
