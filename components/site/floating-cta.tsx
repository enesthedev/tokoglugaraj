"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/content";
import { WhatsappIcon } from "./icons";

/** Mobile-only quick actions pinned to the bottom — call + WhatsApp. */
export function FloatingCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/8 bg-elevated/92 p-3 backdrop-blur-md md:hidden">
      <a
        href={site.phoneHref}
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-signal text-sm font-semibold text-white"
      >
        <Phone className="size-5" />
        Hemen Ara
      </a>
      <a
        href={site.whatsappText}
        target="_blank"
        rel="noreferrer"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-white/12 bg-surface text-sm font-semibold text-paper"
      >
        <WhatsappIcon className="size-5 fill-signal" />
        WhatsApp
      </a>
    </div>
  );
}
