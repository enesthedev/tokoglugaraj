import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { TrustStrip } from "@/components/site/trust-strip";
import { Services } from "@/components/site/services";
import { Packages } from "@/components/site/packages";
import { Gallery } from "@/components/site/gallery";
import { Brands } from "@/components/site/brands";
import { About } from "@/components/site/about";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { FloatingCta } from "@/components/site/floating-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pb-16 md:pb-0">
        <Hero />
        <TrustStrip />
        <Services />
        <Packages />
        <Gallery />
        <Brands />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingCta />
      <Toaster position="top-center" />
    </>
  );
}
