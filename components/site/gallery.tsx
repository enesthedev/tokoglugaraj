import { cn } from "@/lib/utils";
import { projects } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { PlaceholderImage } from "./placeholder-image";

export function Gallery() {
  return (
    <section id="projeler" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Projeler"
        title={<>Garajdan çıkan işler.</>}
        lead="Her araç farklı; kasa, akort ve yalıtım ona göre. Son kurulumlardan bir kesit."
      />

      <div className="mt-12 grid auto-rows-[15rem] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal
            key={p.car}
            delay={(i % 3) * 70}
            // first and fourth tiles span wider for an editorial rhythm
            className={cn(
              "group relative overflow-hidden rounded-xl border border-white/8",
              (i === 0 || i === 3) && "col-span-2 lg:col-span-1"
            )}
          >
            {/* PLACEHOLDER visual — swap for <Image> at p.image once photos exist */}
            <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
              <PlaceholderImage photo={p.image} />
            </div>
            {/* legibility scrim, bottom-up */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.72) 2%, transparent 46%)",
              }}
            />
            {/* red wash on hover */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                backgroundImage:
                  "radial-gradient(80% 80% at 85% 92%, color-mix(in oklch, var(--signal) 20%, transparent), transparent 62%)",
              }}
            />

            <div className="relative flex h-full flex-col justify-between p-5">
              <span className="spec w-fit rounded-full border border-white/12 bg-black/40 px-2.5 py-1 text-[0.6rem] text-paper/80 backdrop-blur-sm">
                {p.tag}
              </span>
              <div>
                <h3 className="display text-xl text-paper">{p.car}</h3>
                <p className="mt-1 text-sm text-steel">{p.work}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
