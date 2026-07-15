import { brands } from "@/lib/content";

export function Brands() {
  // duplicate the list so the marquee loops seamlessly (-50% translate)
  const row = [...brands, ...brands];

  return (
    <section
      id="markalar"
      aria-label="Çalıştığımız markalar"
      className="scroll-mt-20 border-y border-white/8 bg-background py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="spec text-center text-[0.66rem] text-steel">
          Yetkili ve orijinal ürün · 12+ marka
        </p>
      </div>

      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-12 pr-12">
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="display whitespace-nowrap text-2xl text-paper/25 transition-colors hover:text-paper sm:text-3xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
