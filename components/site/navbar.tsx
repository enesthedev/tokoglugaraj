"use client";

import * as React from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/content";
import { useActiveSection } from "@/lib/use-active-section";
import { Logo } from "./logo";
import { WhatsappIcon } from "./icons";

// Stable href list for the scroll-spy hook (defined once, not per render).
const NAV_HREFS = nav.map((item) => item.href);

/**
 * A cinematic dark header: transparent over the hero, then settles into a lit,
 * blurred panel on scroll. The mono nav sits quiet; the section in view is
 * marked with a thin red underline. Single accent, generous space.
 */
export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const active = useActiveSection(NAV_HREFS);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "border-b backdrop-blur-md transition-colors duration-300",
          scrolled
            ? "border-white/8 bg-background/80 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]"
            : "border-transparent bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6",
            scrolled ? "py-2.5" : "py-3.5"
          )}
        >
          <a
            href="#top"
            aria-label="Tokoğlu Garaj — ana sayfa"
            className="shrink-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-signal/50"
          >
            <Logo size="sm" />
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-md py-1 text-sm font-medium tracking-tight outline-none transition-colors focus-visible:ring-2 focus-visible:ring-signal/40",
                    isActive ? "text-paper" : "text-steel hover:text-paper focus-visible:text-paper"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-signal transition-all duration-300",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </a>
              );
            })}
            <Button asChild variant="signal" size="lg" className="ml-1">
              <a href={site.phoneHref}>
                <Phone data-icon="inline-start" />
                Hemen Ara
              </a>
            </Button>
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-paper hover:bg-white/8 focus-visible:ring-signal/40 md:hidden"
                aria-label="Menüyü aç"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/8 bg-elevated">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo size="md" />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-2 flex flex-col px-4">
                {nav.map((item) => {
                  const isActive = active === item.href;
                  return (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "display flex items-center gap-3 border-b border-white/8 py-4 text-2xl transition-colors",
                          isActive ? "text-signal" : "text-paper hover:text-signal"
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "h-4 w-[3px] rounded-full transition-colors",
                            isActive ? "bg-signal" : "bg-white/15"
                          )}
                        />
                        {item.label}
                      </a>
                    </SheetClose>
                  );
                })}
              </nav>
              <div className="mt-auto flex flex-col gap-2 p-4">
                <Button asChild variant="signal" size="xl">
                  <a href={site.phoneHref}>
                    <Phone data-icon="inline-start" />
                    {site.phoneDisplay}
                  </a>
                </Button>
                <Button asChild variant="outline" size="xl">
                  <a href={site.whatsappText} target="_blank" rel="noreferrer">
                    <WhatsappIcon className="size-5 fill-current" />
                    WhatsApp&apos;tan Yaz
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
