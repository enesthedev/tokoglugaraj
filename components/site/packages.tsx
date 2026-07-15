import { Check, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { packages, site } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { Equalizer, type BarsPreset } from "./equalizer";

// Each tier is plotted as its own spectrum — the shape IS the difference.
const PRESET: Record<string, BarsPreset> = {
  "01": "giris",
  "02": "performans",
  "03": "yaris",
};

export function Packages() {
  return (
    <section id="paketler" className="scroll-mt-20 border-y border-white/8 bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="Sistemini Kur"
          title={<>Sürüşüne göre üç seviye.</>}
          lead="Giriş'ten yarışa, her bütçeye net bir kurgu. Karar veremezsen uğra, aracını dinleyip doğru olanı söyleyelim."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal
              key={pkg.name}
              delay={i * 90}
              className={cn(
                "flex flex-col rounded-2xl border p-7",
                pkg.featured
                  ? "lit-signal border-signal/40 bg-elevated"
                  : "chassis border-white/8 bg-surface"
              )}
            >
              <div className="flex items-baseline justify-between">
                <span className="spec text-[0.7rem] text-steel">{pkg.index}</span>
                {pkg.featured ? (
                  <span className="spec rounded-full bg-signal px-2.5 py-1 text-[0.56rem] text-white">
                    En çok seçilen
                  </span>
                ) : null}
              </div>

              {/* the tier's tuning signature */}
              <div className="mt-4 overflow-hidden rounded-lg border border-white/8 bg-background px-3 py-2">
                <Equalizer
                  variant="mini"
                  preset={PRESET[pkg.index] ?? "performans"}
                  animate={false}
                  id={`pkg-${pkg.index}`}
                />
              </div>

              <h3 className="display mt-5 text-4xl text-paper">{pkg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{pkg.blurb}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-white/8 pt-6">
                {pkg.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2.5 text-sm text-paper/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={pkg.featured ? "signal" : "outline"}
                size="xl"
                className="mt-7"
              >
                <a href={site.phoneHref}>
                  <Phone data-icon="inline-start" />
                  Fiyat al
                </a>
              </Button>
            </Reveal>
          ))}
        </div>

        <p className="spec mt-6 text-center text-[0.66rem] text-steel">
          Fiyatlar araca ve seçilen ürünlere göre belirlenir · Ücretsiz keşif
        </p>
      </div>
    </section>
  );
}
