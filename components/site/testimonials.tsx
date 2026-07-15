import { Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

export function Testimonials() {
  return (
    <section className="border-t border-white/8 bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="Yorumlar"
          title={<>Koltukta dinleyenler anlatsın.</>}
          align="center"
        />

        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="flex text-signal">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" />
            ))}
          </span>
          <span className="spec text-[0.72rem] text-steel">4.9 / 5 · 1.200+ araç</span>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={(i % 2) * 80}
              className="chassis flex flex-col gap-4 rounded-2xl border border-white/8 bg-surface p-6"
            >
              <span className="flex text-signal">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </span>
              <p className="text-base leading-relaxed text-paper/90">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto flex items-center gap-3 border-t border-white/8 pt-4">
                <span className="display flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm text-signal">
                  {t.name.charAt(0)}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-paper">{t.name}</p>
                  <p className="spec text-[0.62rem] text-steel">{t.car}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
