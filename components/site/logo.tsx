import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /** Rendered lockup height in px (art height, transparent margins cropped). */
  size?: "sm" | "md" | "lg";
  /**
   * "mono" (default) renders the lockup pure white for the dark stage — the
   * source PNG's black wordmark would otherwise vanish. "brand" keeps the
   * original black + red artwork (use only over a light surface).
   */
  tone?: "mono" | "brand";
};

const HEIGHTS: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 42,
  md: 54,
  lg: 76,
};

// Bounding box of the artwork inside the 2000×2000 transparent PNG, as
// fractions (measured from the file's alpha channel). Crops the generous
// transparent margins (display-only — the file is never modified) so the
// lockup sits tight in the header without clipping any glyphs.
const ART = { top: 0.202, bottom: 0.664, left: 0.0, right: 1.0 } as const;
const ART_H = ART.bottom - ART.top;
const ART_W = ART.right - ART.left;

/**
 * The brand lockup, rendered from the real logo file (`tokoglu-garaj.png`) —
 * black monogram + "TOKOGLU" over red "GARAJ". Black+red sits directly on the
 * light stage; no plate. The transparent margins are cropped with an
 * overflow-hidden window so the lockup reads tight and refined.
 */
export function Logo({ className, size = "sm", tone = "mono" }: LogoProps) {
  const h = HEIGHTS[size];
  const img = h / ART_H; // displayed size of the full (square) image
  const wrapperW = h * (ART_W / ART_H);

  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      <span className="block overflow-hidden" style={{ height: h, width: wrapperW }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- local PNG lockup, rendered unmodified */}
        <img
          src="/tokoglu-garaj.png"
          alt="Tokoğlu Garaj"
          width={img}
          height={img}
          decoding="async"
          className={cn(tone === "mono" && "[filter:brightness(0)_invert(1)]")}
          style={{
            maxWidth: "none",
            transform: `translate(${-ART.left * img}px, ${-ART.top * img}px)`,
          }}
        />
      </span>
    </span>
  );
}
