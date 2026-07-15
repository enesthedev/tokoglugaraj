import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

// Body — a warm, technical grotesque. latin-ext carries Turkish ğ/ş/ı/İ/ö/ç/ü.
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

// Display — tall, condensed industrial signage. Garage/workshop energy.
const display = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

// The technical voice: Hz / W / dB spec labels.
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tokoğlu Garaj — Profesyonel Oto Ses Sistemleri | Trabzon",
    template: "%s · Tokoğlu Garaj",
  },
  description:
    "Subwoofer, amfi, hoparlör, multimedya ve ses yalıtımı. Trabzon'da 2009'dan beri, işçilik garantili oto ses sistemi kurulumu. Hemen ara, sesi hisset.",
  keywords: [
    "oto ses sistemi",
    "subwoofer",
    "amfi",
    "hoparlör",
    "araç ses sistemi",
    "Trabzon oto ses",
    "Tokoğlu Garaj",
  ],
  openGraph: {
    title: "Tokoğlu Garaj — Sesi Hisset",
    description:
      "Trabzon'da profesyonel oto ses sistemi kurulumu. Subwoofer, amfi, multimedya ve ses yalıtımı.",
    type: "website",
    locale: "tr_TR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={cn(
        "h-full antialiased",
        sans.variable,
        display.variable,
        mono.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          İçeriğe geç
        </a>
        {children}
      </body>
    </html>
  );
}
