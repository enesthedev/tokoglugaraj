import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/lib/content";
import { Logo } from "./logo";
import { Reveal } from "./reveal";
import { InstagramIcon, WhatsappIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t-2 border-signal bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Closing CTA — the last conversion point */}
        <Reveal className="flex flex-col gap-8 border-b border-white/8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <span className="spec inline-flex items-center gap-2 text-[0.7rem] text-signal">
              <span className="h-px w-6 bg-signal" />
              Bir arama yeter
            </span>
            <h2 className="display max-w-xl text-[clamp(2.25rem,6.5vw,4.5rem)] text-paper">
              Sesi yükseltmeye hazır mısın?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="signal" size="xl">
              <a href={site.phoneHref}>
                <Phone data-icon="inline-start" />
                Hemen Ara
              </a>
            </Button>
            <a
              href={site.whatsappText}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 px-6 text-[0.95rem] font-semibold text-paper transition-colors hover:bg-white/5 focus-visible:ring-3 focus-visible:ring-signal/25 focus-visible:outline-none"
            >
              <WhatsappIcon className="size-5 fill-current" />
              WhatsApp&apos;tan Yaz
            </a>
          </div>
        </Reveal>

        {/* Links */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo size="md" />
            <p className="max-w-xs text-sm leading-relaxed text-steel">
              {site.city}&apos;da {site.since}&apos;dan beri profesyonel oto ses sistemi
              kurulumu. Sesi duyma, hisset.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="spec text-[0.62rem] text-steel">Menü</p>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-steel transition-colors hover:text-signal"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="spec text-[0.62rem] text-steel">İletişim</p>
            <a href={site.phoneHref} className="flex w-fit items-center gap-2 text-sm text-steel hover:text-signal">
              <Phone className="size-4 text-signal" /> {site.phoneDisplay}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex w-fit items-center gap-2 text-sm text-steel hover:text-signal"
            >
              <InstagramIcon className="size-4 text-signal" /> @tokoglugaraj
            </a>
            <p className="flex items-start gap-2 text-sm text-steel">
              <MapPin className="mt-0.5 size-4 shrink-0 text-signal" /> {site.address}
            </p>
          </div>
        </div>
      </div>

      {/* Oversized tagline sign-off — bookends the hero's "Sesi Hisset." */}
      <div className="overflow-hidden border-t border-white/8" aria-hidden>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="display whitespace-nowrap py-6 text-[clamp(2.5rem,15vw,9.5rem)] leading-none text-white/[0.05] select-none">
            Sesi Hisset<span className="text-signal/40">.</span>
          </p>
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="spec text-[0.58rem] text-steel">
            © {site.since}–2026 {site.name} · Tüm hakları saklıdır
          </p>
          <p className="spec text-[0.58rem] text-steel">{site.hours}</p>
        </div>
      </div>
    </footer>
  );
}
