import {
  Layers,
  Lightbulb,
  MonitorSmartphone,
  ShieldCheck,
  SlidersHorizontal,
  Speaker,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";

const icons: Record<string, LucideIcon> = {
  speaker: Speaker,
  volume: Volume2,
  sliders: SlidersHorizontal,
  screen: MonitorSmartphone,
  layers: Layers,
  shield: ShieldCheck,
  led: Lightbulb,
};

export function Services() {
  return (
    <section id="hizmetler" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Hizmetler"
        title={<>Ne yaparsak yapalım, temiz iş.</>}
        lead="Tek bir hoparlörden tam yarış kurulumuna kadar; her işi planlayıp, ölçüp, garantili teslim ediyoruz."
      />

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = icons[service.icon] ?? Speaker;
          return (
            <Reveal
              key={service.title}
              delay={(i % 3) * 70}
              className="group relative flex flex-col gap-4 bg-surface p-7 transition-colors hover:bg-elevated"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-signal transition-colors group-hover:border-signal/40 group-hover:text-signal-glow">
                  <Icon className="size-5" />
                </span>
                <span className="spec text-[0.64rem] text-steel">{service.spec}</span>
              </div>
              <div>
                <h3 className="display text-2xl text-paper">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{service.desc}</p>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
