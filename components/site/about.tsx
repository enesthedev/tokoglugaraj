import { Check } from "lucide-react";
import { about, site } from "@/lib/content";
import { Reveal } from "./reveal";
import { PlaceholderImage } from "./placeholder-image";

/**
 * The warm, editorial "Hikâye" — a portrait of the bay beside the story.
 * Reference-style: image left, narrative right, a founding stamp over the photo.
 */
export function About() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/8 sm:aspect-[4/3] lg:aspect-[4/5]">
            <PlaceholderImage photo={about.image} label="Atölye · Ortahisar" intensity="high" />
          </div>
          {/* engraved founding stamp, sitting over the frame */}
          <div className="chassis absolute -bottom-5 right-5 flex items-center gap-3 rounded-xl border border-white/10 bg-elevated px-5 py-3">
            <span className="display text-4xl leading-none text-signal">{site.since}</span>
            <span className="spec max-w-[7rem] text-[0.58rem] leading-tight text-steel">
              yılından beri aynı çatı
            </span>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-5">
          <span className="spec inline-flex items-center gap-2 text-[0.7rem] text-signal">
            <span className="h-px w-6 bg-signal" />
            {about.eyebrow}
          </span>
          <h2 className="display text-[2.75rem] leading-[0.9] text-paper sm:text-6xl">
            {about.title}
          </h2>
          <div className="flex flex-col gap-4">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-base leading-relaxed text-steel sm:text-lg">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-2 flex flex-col gap-3 border-t border-white/8 pt-6">
            {about.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm text-paper/90">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-signal/40 text-signal">
                  <Check className="size-3" />
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
