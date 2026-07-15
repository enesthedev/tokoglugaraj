"use client";

import * as React from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, site } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { WhatsappIcon } from "./icons";

export function Contact() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    // No backend yet — confirm receipt and nudge toward a call.
    toast.success("Mesajın alındı.", {
      description: "En kısa sürede döneceğiz. Acelesi varsa hemen arayabilirsin.",
    });
    form.reset();
  }

  return (
    <section id="iletisim" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="İletişim"
        title={<>Bir arama, ücretsiz keşif.</>}
        lead="Aracını anlat, sana en doğru kurguyu söyleyelim. Uğramak istersen garaj kapısı açık."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr]">
        {/* Left — direct contact + map + hours */}
        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={site.phoneHref}
              className="chassis group flex flex-col gap-2 rounded-xl border border-white/8 bg-surface p-5 transition-colors hover:border-signal/45"
            >
              <Phone className="size-5 text-signal" />
              <span className="spec text-[0.64rem] text-steel">Telefon</span>
              <span className="text-base font-medium text-paper group-hover:text-signal">
                {site.phoneDisplay}
              </span>
            </a>
            <a
              href={site.whatsappText}
              target="_blank"
              rel="noreferrer"
              className="chassis group flex flex-col gap-2 rounded-xl border border-white/8 bg-surface p-5 transition-colors hover:border-signal/45"
            >
              <WhatsappIcon className="size-5 fill-signal" />
              <span className="spec text-[0.64rem] text-steel">WhatsApp</span>
              <span className="text-base font-medium text-paper group-hover:text-signal">
                Anında cevap
              </span>
            </a>
          </div>

          <div className="chassis flex flex-col gap-3 rounded-xl border border-white/8 bg-surface p-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-signal" />
              <p className="text-sm text-paper">{site.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="size-5 shrink-0 text-signal" />
              <p className="text-sm text-paper">{site.hours}</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/8">
            <iframe
              title="Tokoğlu Garaj konum"
              src={site.mapEmbed}
              className="h-56 w-full"
              style={{ filter: "invert(0.92) hue-rotate(180deg) brightness(0.95) contrast(0.9) grayscale(0.3)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right — quick message form + FAQ */}
        <div className="flex flex-col gap-8">
          <form
            onSubmit={onSubmit}
            className="chassis flex flex-col gap-4 rounded-xl border border-white/8 bg-surface p-6"
          >
            <div className="grid gap-2">
              <Label htmlFor="ad">Ad Soyad</Label>
              <Input id="ad" name="ad" required placeholder="Adın" autoComplete="name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="telefon">Telefon</Label>
              <Input
                id="telefon"
                name="telefon"
                type="tel"
                required
                placeholder="05xx xxx xx xx"
                autoComplete="tel"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="mesaj">Aracın ve isteğin</Label>
              <Textarea
                id="mesaj"
                name="mesaj"
                required
                rows={4}
                placeholder="Örn: Golf 7, bagaja kasalı subwoofer ve amfi istiyorum."
              />
            </div>
            <Button type="submit" variant="signal" size="xl">
              Mesajı Gönder
            </Button>
            <p className="spec text-[0.62rem] text-steel">
              Form yanıtı yalnızca geri dönüş içindir · Acil işler için ara
            </p>
          </form>

          <div>
            <p className="spec mb-3 text-[0.66rem] text-signal">Sıkça Sorulanlar</p>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-white/8">
                  <AccordionTrigger className="text-left text-paper hover:text-signal hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-steel">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
