import Image from "next/image";
import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, site } from "@/lib/content";
import { Equalizer } from "./equalizer";
import { WhatsappIcon } from "./icons";
import heroPhoto from "@/public/tokoglu-caddy.png";

/**
 * The thesis. A full-bleed dark cabin shot (placeholder for now), a scrim that
 * sinks the bottom into black, and the site's signature — a glowing RTA
 * spectrum — running along the floor of the frame like the room's own sound.
 * The headline lands big; "Hisset" carries the red glow.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-end overflow-hidden"
    >
      {/* full-bleed cinematic photo with a slow push — the white Caddy at night */}
      <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#0a0b0d]">
        <Image
          src={heroPhoto}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="ken-burns object-cover object-[72%_center]"
        />
      </div>

      {/* scrims — darken the top (nav legibility), left (copy) and bottom (headline) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in oklch, var(--bg) 60%, transparent), transparent 20%), linear-gradient(to top, var(--bg) 4%, color-mix(in oklch, var(--bg) 72%, transparent) 36%, transparent 74%), linear-gradient(to right, color-mix(in oklch, var(--bg) 84%, transparent) 8%, transparent 62%)",
        }}
      />

      {/* the signature spectrum, anchored to the floor of the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 opacity-70 [mask-image:linear-gradient(to_top,black,transparent)]"
      >
        <Equalizer
          variant="hero"
          preset="hero"
          id="hero"
          className="h-40 w-full sm:h-52 [&_text]:hidden"
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
        <p
          className="power-on spec flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.68rem] text-steel"
          style={{ animationDelay: "40ms" }}
        >
          <span className="size-1.5 rounded-full bg-signal shadow-[0_0_10px_var(--signal)]" />
          {site.city} · Oto Ses Sistemleri · {site.since}&apos;dan beri
        </p>

        <h1
          className="power-on display mt-4 text-[clamp(4rem,17vw,11rem)] text-paper"
          style={{ animationDelay: "90ms" }}
        >
          {hero.titleTop}
          <br />
          <span className="glow-signal">{hero.titleAccent}.</span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_auto] lg:items-end">
          <div className="power-on" style={{ animationDelay: "170ms" }}>
            <p className="max-w-xl text-lg leading-relaxed text-paper/80">{hero.lead}</p>
            <p className="spec mt-5 text-[0.72rem] text-steel">{hero.spec}</p>
            <div className="mt-3 flex items-center gap-2 text-sm text-steel">
              <span className="flex text-signal">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <span className="spec text-[0.7rem]">4.9 · 1.200+ araç</span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="signal" size="xl" className="h-[3.25rem] px-7">
                <a href={site.phoneHref}>
                  <Phone data-icon="inline-start" />
                  <span className="font-semibold">Hemen Ara</span>
                </a>
              </Button>
              <Button asChild variant="glass" size="xl" className="h-[3.25rem] px-7">
                <a href={site.whatsappText} target="_blank" rel="noreferrer">
                  <WhatsappIcon className="size-5 fill-current" />
                  <span className="font-semibold">WhatsApp&apos;tan Yaz</span>
                </a>
              </Button>
            </div>
          </div>

          {/* founding badge — quiet, engraved */}
          <div
            className="power-on hidden shrink-0 lg:block"
            style={{ animationDelay: "240ms" }}
          >
            <div className="chassis flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-elevated/60 px-6 py-5 backdrop-blur-sm">
              <span className="spec text-[0.6rem] text-steel">EST.</span>
              <span className="display text-5xl leading-none text-paper">{site.since}</span>
              <span className="spec text-[0.58rem] text-signal">Trabzon</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
