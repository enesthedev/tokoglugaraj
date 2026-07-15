/**
 * Tokoğlu Garaj — site content.
 *
 * All copy and placeholder data live here so the client can edit text,
 * phone numbers, brands and stats in one place. Swap the PLACEHOLDER values
 * (phone, WhatsApp, address, map, project photos) with the real ones.
 */

export const site = {
  name: "Tokoğlu Garaj",
  tagline: "Profesyonel Oto Ses Sistemleri",
  city: "Trabzon",
  since: 2009,

  // PLACEHOLDER — swap with the real numbers
  phoneDisplay: "+90 555 000 00 00",
  phoneHref: "tel:+905550000000",
  whatsappHref: "https://wa.me/905550000000",
  whatsappText:
    "https://wa.me/905550000000?text=Merhaba%2C%20arac%C4%B1m%20i%C3%A7in%20ses%20sistemi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.",

  address: "Sanayi Mah. Ses Sok. No: 1, Ortahisar / Trabzon",
  hours: "Pzt–Cmt 09:00 – 19:00",
  email: "merhaba@tokoglugaraj.com",

  instagram: "https://instagram.com/tokoglugaraj",
  // Generic Trabzon map embed — replace with the shop's exact location
  mapEmbed:
    "https://www.google.com/maps?q=Trabzon%20Ortahisar&output=embed",
} as const;

/**
 * Hero copy + the full-bleed background photo.
 * PLACEHOLDER image — drop a wide, dark cabin/subwoofer shot at the `image`
 * path (public/) and it renders in place of the cinematic placeholder block.
 */
export const hero = {
  eyebrowRight: "Ölçerek akort · DSP",
  titleTop: "Sesi",
  titleAccent: "Hisset",
  lead: "Fabrika hoparlörünün boğukluğu değil; koltuğunda hissettiğin temiz, kontrollü bir bas. Subwoofer, amfi, multimedya ve ses yalıtımını tek elden, işçilik garantisiyle kuruyoruz.",
  spec: "20Hz–20kHz · 4000W RMS · İşçilik garantili",
  image: "/tokoglu-caddy.png", // real hero shot (2000×1000), statically imported in hero.tsx
} as const;

export const stats = [
  { value: "2009", label: "'dan beri Trabzon'da" },
  { value: "1.200+", label: "araçta kurulum" },
  { value: "4.9", label: "ortalama puan" },
  { value: "12+", label: "yetkili marka" },
] as const;

/**
 * "Hikâye" — the warm, editorial about section (reference-style).
 * PLACEHOLDER image at `image`; swap in a real photo of the bay/team.
 */
export const about = {
  eyebrow: "Hikâye",
  title: "Trabzon'un ses garajı",
  paragraphs: [
    "2009'da küçük bir tezgâh ve bir kanca anahtarıyla başladık. Değişmeyen tek şey, ilk günkü takıntımız oldu: her aracı, kendi aracımızmış gibi ölçerek kurmak.",
    "Bugün aynı özeni bin ikiyüzden fazla araçta gösterdik. Kapı kartından bagaj kasasına, her bağlantı geri sökülebilir; her sistem, kulağıyla değil ölçü aletiyle akort edilir.",
    "Yetkili distribütör ürünleri, temiz işçilik ve dürüst fiyat — Tokoğlu Garaj bu üçünü aynı çatı altında tutar.",
  ],
  points: [
    "Ölçüm cihazıyla DSP akort",
    "Geri sökülebilir, orijinali koruyan montaj",
    "Pakete göre 1–3 yıl işçilik garantisi",
  ],
  image: "/photos/atolye.jpg", // PLACEHOLDER — swap in a real workshop photo
} as const;

export type Service = {
  icon: string;
  title: string;
  desc: string;
  spec: string;
};

export const services: Service[] = [
  {
    icon: "speaker",
    title: "Subwoofer & Bass",
    desc: "Koltuğunda hissedeceğin temiz, kontrollü bas. Bagaja özel kasa tasarımı.",
    spec: "20–80 Hz · 4000W RMS",
  },
  {
    icon: "volume",
    title: "Hoparlör Yükseltme",
    desc: "Boğuk fabrika hoparlörlerini berrak, dengeli bir sahneyle değiştiriyoruz.",
    spec: "2 yön · 88–108 dB",
  },
  {
    icon: "sliders",
    title: "Amfi & İşlemci",
    desc: "Her sürücüye doğru gücü dağıtan amfi ve DSP ile sıfırdan akort.",
    spec: "5 kanal · 31 bant DSP",
  },
  {
    icon: "screen",
    title: "Multimedya & Android Ekran",
    desc: "CarPlay, Android Auto ve geri görüş kamerası ile modern kokpit.",
    spec: "9–13\" · CarPlay / AA",
  },
  {
    icon: "layers",
    title: "Ses Yalıtımı",
    desc: "Kapı ve tavan yalıtımı ile yol gürültüsü dışarıda, müzik içeride kalır.",
    spec: "−9 dB yol gürültüsü",
  },
  {
    icon: "shield",
    title: "Oto Alarm & Güvenlik",
    desc: "Çift yönlü alarm, immobilizer ve takip sistemleriyle aracın emniyette.",
    spec: "GPS · çift yön",
  },
  {
    icon: "led",
    title: "Ambians & LED",
    desc: "Müzikle senkron çalışan iç aydınlatma ile kokpite karakter katıyoruz.",
    spec: "RGB · müzik senkron",
  },
];

export type Pkg = {
  index: string;
  name: string;
  blurb: string;
  /** Headline RMS power figure shown in the tier's power gauge. */
  power: string;
  /** Tier level 1–3 — how far the power gauge fills. */
  tier: 1 | 2 | 3;
  specs: string[];
  featured?: boolean;
};

export const packages: Pkg[] = [
  {
    index: "01",
    name: "Giriş",
    power: "500W",
    tier: 1,
    blurb: "Fabrika sesinden ilk büyük sıçrama. Günlük sürüş için temiz ve dolu bir ton.",
    specs: ["4 hoparlör yükseltme", "1 subwoofer · 500W", "2 kanal amfi", "1 yıl işçilik garantisi"],
  },
  {
    index: "02",
    name: "Performans",
    power: "1.500W",
    tier: 2,
    blurb: "Hem berraklık hem vuruş. Hafta sonu kaçamaklarının resmi ses kurgusu.",
    specs: [
      "Komponent ön sistem + tweeter",
      "1 subwoofer · 1500W kasalı",
      "5 kanal amfi + DSP akort",
      "Kapı ses yalıtımı",
      "2 yıl işçilik garantisi",
    ],
    featured: true,
  },
  {
    index: "03",
    name: "Yarış",
    power: "4.000W",
    tier: 3,
    blurb: "Yarışma seviyesi SPL ve sahne. Sınırı zorlayanlar için tam kurgu.",
    specs: [
      "Çok yönlü komponent sahne",
      "Çift subwoofer · 4000W RMS",
      "Mono + çok kanal amfi rack",
      "Tam araç ses yalıtımı",
      "Özel bagaj show kurulum",
      "3 yıl işçilik garantisi",
    ],
  },
];

export type Project = {
  car: string;
  work: string;
  tag: string;
  /** PLACEHOLDER swap path — drop a real photo here (public/) to replace the block. */
  image: string;
};

// PLACEHOLDER projects — replace captions and drop real photos at each `image`.
export const projects: Project[] = [
  { car: "VW Golf 7", work: "Komponent sahne + 12\" subwoofer", tag: "SPL", image: "/photos/projeler/golf7.jpg" },
  { car: "BMW 3.20", work: "DSP akort + tam ses yalıtımı", tag: "SQ", image: "/photos/projeler/bmw320.jpg" },
  { car: "Ford Focus", work: "CarPlay ekran + geri kamera", tag: "Multimedya", image: "/photos/projeler/focus.jpg" },
  { car: "Audi A3", work: "Çift subwoofer show bagaj", tag: "Show", image: "/photos/projeler/a3.jpg" },
  { car: "Renault Clio", work: "Giriş paketi + amfi", tag: "Günlük", image: "/photos/projeler/clio.jpg" },
  { car: "Mercedes C180", work: "5 kanal amfi + ambians LED", tag: "Premium", image: "/photos/projeler/c180.jpg" },
];

// PLACEHOLDER brand list — keep the ones actually carried
export const brands = [
  "Pioneer",
  "JBL",
  "Focal",
  "Hertz",
  "Audison",
  "Kicker",
  "Rockford Fosgate",
  "Sony",
  "Alpine",
  "Morel",
  "DD Audio",
  "Helix",
];

export type Testimonial = {
  name: string;
  car: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Caner Y.",
    car: "Golf 7 sahibi",
    quote:
      "Bagajdaki kasayı milimetrik işlediler. Bas net, gösterge tablosu titremiyor. Tam istediğim gibi.",
  },
  {
    name: "Seda K.",
    car: "Clio sahibi",
    quote:
      "İlk defa aracımda müziği gerçekten dinliyorum. Yol gürültüsü de bariz azaldı, fiyatı da dürüsttü.",
  },
  {
    name: "Murat T.",
    car: "BMW 320 sahibi",
    quote:
      "DSP akordu için saatlerce uğraştılar. Sahne tam önümde duruyor. İşçilik kalitesi başka seviye.",
  },
  {
    name: "Emre D.",
    car: "Audi A3 sahibi",
    quote:
      "Yarışmaya hazırlık yaptırdım, bagaj show kurulumu kusursuz. Garaj temiz, ekip işini biliyor.",
  },
];

export type Faq = { q: string; a: string };

export const faq: Faq[] = [
  {
    q: "Kurulum aracıma zarar verir mi?",
    a: "Hayır. Orijinal tesisata dokunmadan, geri sökülebilir bağlantılarla çalışıyoruz. Araç ikinci el değerini korur.",
  },
  {
    q: "İşlem ne kadar sürer?",
    a: "Giriş paketleri çoğunlukla aynı gün biter. Tam sahne, DSP akort ve yalıtım işleri 1–3 gün arası sürebilir.",
  },
  {
    q: "Garanti veriyor musunuz?",
    a: "İşçiliğe paket seviyesine göre 1–3 yıl garanti veriyoruz. Ürünler ise yetkili distribütör garantisindedir.",
  },
  {
    q: "Randevu gerekiyor mu?",
    a: "Keşif ve fiyat için uğrayabilirsin, ama kurulum gününü ayırmak adına önceden aramanı öneririz.",
  },
];

export const nav = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Paketler", href: "#paketler" },
  { label: "Projeler", href: "#projeler" },
  { label: "Markalar", href: "#markalar" },
  { label: "İletişim", href: "#iletisim" },
] as const;
