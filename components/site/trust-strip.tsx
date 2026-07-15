import { stats } from "@/lib/content";
import { Reveal } from "./reveal";

/** A quiet band of proof under the hero — the numbers, in mono, on a hairline grid. */
export function TrustStrip() {
  return (
    <section aria-label="Rakamlarla Tokoğlu Garaj" className="border-b border-white/8 bg-ink/60">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/8 border-x border-white/8 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 70}
            className="flex flex-col items-center gap-1 px-3 py-8 text-center sm:py-10"
          >
            <span className="display text-4xl text-paper sm:text-5xl">{s.value}</span>
            <span className="spec text-[0.62rem] leading-tight text-steel">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
