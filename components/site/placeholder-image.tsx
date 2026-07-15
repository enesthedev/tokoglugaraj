import { cn } from "@/lib/utils";

/**
 * Cinematic image placeholder — a graphite gradient, a faint concentric
 * speaker-cone ring motif (on-brand), and film grain. Fills its positioned
 * parent (`absolute inset-0`), so wrap it in a `relative` box and layer
 * captions/scrims on top.
 *
 * SWAP-IN: when a real photo is ready, drop it at the path passed as `photo`
 * (under public/) and replace this element with a <next/image fill> pointing
 * there. The path is surfaced as `data-photo` to make the target obvious.
 */
type PlaceholderImageProps = {
  /** Documented target path for the real photo, e.g. "/photos/hero.jpg". */
  photo?: string;
  /** Small caption shown centered (e.g. the car model). Omit for a bare fill. */
  label?: string;
  /** Tune the ambient red glow strength. */
  intensity?: "low" | "high";
  className?: string;
};

export function PlaceholderImage({
  photo,
  label,
  intensity = "low",
  className,
}: PlaceholderImageProps) {
  const glow = intensity === "high" ? 0.22 : 0.12;
  return (
    <div
      data-photo={photo}
      aria-hidden
      className={cn(
        "grain absolute inset-0 overflow-hidden bg-[#0c0e11]",
        className
      )}
    >
      {/* graphite lighting — a soft top-down key light + red center ember */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(120% 90% at 50% -10%, #1b1e23 0%, #0c0e11 55%), radial-gradient(60% 60% at 50% 52%, color-mix(in oklch, var(--signal) ${glow * 100}%, transparent), transparent 70%)`,
        }}
      />
      {/* the signature: concentric speaker-cone rings */}
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 text-white/[0.06]"
      >
        {[18, 34, 52, 72, 94].map((r) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
        <circle cx="100" cy="100" r="8" fill="var(--signal)" opacity="0.5" />
        <circle cx="100" cy="100" r="8" fill="none" stroke="var(--signal)" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>

      {label ? (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center pb-4">
          <span className="spec rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[0.6rem] text-steel backdrop-blur-sm">
            {label}
          </span>
        </div>
      ) : null}
    </div>
  );
}
