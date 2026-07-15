"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy: tracks which section is currently in view and returns its href
 * (e.g. "#hizmetler"). Unlike `useInView` (which reveals once then disconnects),
 * this observes all sections continuously so the navbar can mark the active one.
 *
 * Pass the nav hrefs ("#id"). The hero ("#top") is intentionally not tracked —
 * no link is active while you're at the top of the page. Reduced motion is a
 * non-issue here (no animation); the consumer animates the mark, not this hook.
 */
export function useActiveSection(hrefs: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = hrefs.map((h) => h.replace(/^#/, ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    if (typeof IntersectionObserver === "undefined") return;

    // Track ratios for every observed section and pick the most-visible one.
    // The top rootMargin offset (~88px) keeps the section from registering as
    // active until it clears the floating island.
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        setActive(bestId ? `#${bestId}` : null);
      },
      {
        rootMargin: "-88px 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [hrefs]);

  return active;
}
