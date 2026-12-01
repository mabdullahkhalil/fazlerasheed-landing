import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const PAGE_URL = "https://fazlerasheed.com/tyres";
const HERO_IMAGE = "/images/wheel-castor-retreading-service.webp";
const OG_IMAGE = "/images/tyres/industrial-forklift-tyres-og.jpg";
const LAST_UPDATED = "2026-11-30";

export const metadata: Metadata = {
  title: "Forklift & Industrial Tyres in Pakistan",
  description:
    "Solid, press-on, pneumatic and non-marking forklift tyres in Pakistan for forklifts, reach trucks, reach stackers and skid steers. Sizing and on-site fitting.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    url: PAGE_URL,
    title: "Industrial & Forklift Tyres in Pakistan | Fazlerasheed & Co.",
    description:
      "Solid resilient, press-on, pneumatic and non-marking tyres for forklifts and material handling equipment. Sizing help, supply and fitting across Pakistan.",
    siteName: "Fazlerasheed & Co.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Solid and pneumatic industrial tyres for forklifts and warehouse equipment",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial & Forklift Tyres in Pakistan",
    description:
      "Solid, press-on, pneumatic and non-marking tyres for forklifts and MHE. Supply and fitting across Pakistan.",
    images: [OG_IMAGE],
  },
};

type TyreType = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bestFor: string[];
  image: string;
  imageAlt: string;
};

const tyreTypes: TyreType[] = [
  {
    id: "solid-resilient-tyres",
    name: "Solid Resilient Tyres (SRT)",
    tagline: "Puncture-proof workhorse",
    description:
      "Solid resilient tyres have three rubber layers: a hard steel-reinforced base that grips the rim, a soft cushion centre that absorbs shock, and a tough tread that resists cuts and wear. They fit the same rims as pneumatic tyres, so you can change over without new wheels.",
    bestFor: [
      "Counterbalance forklifts (diesel, LPG and electric)",
      "Mixed indoor and outdoor yards",
      "Sites with nails, glass, metal scrap or debris",
      "Multi-shift work where downtime costs money",
    ],
    image: "/images/tyres/solid-resilient-forklift-tyres.webp",
    imageAlt: "Linde H60 counterbalance forklift fitted with solid resilient industrial tyres",
  },
  {
    id: "press-on-band-tyres",
    name: "Press-On Band Tyres (POB)",
    tagline: "Compact, low rolling resistance",
    description:
      "Press-on tyres are a rubber tread bonded to a steel band. A hydraulic press fits them onto a smooth steel wheel. They have a small profile and low rolling resistance, which gives more run time per battery charge on smooth indoor floors.",
    bestFor: [
      "Cushion-tyre and electric forklifts",
      "Smooth concrete warehouse floors",
      "Tight aisles where turning radius matters",
      "Battery-powered fleets that need longer run time",
    ],
    image: "/images/tyres/press-on-band-forklift-tyres.webp",
    imageAlt: "Cat cushion forklift in a timber warehouse fitted with press-on band tyres",
  },
  {
    id: "pneumatic-tyres",
    name: "Pneumatic Tyres",
    tagline: "Air-filled grip for rough ground",
    description:
      "Pneumatic industrial tyres are air-filled, bias-ply tyres with deep lugs. They give the softest ride and the best traction on gravel, broken concrete and uneven yards. They cost less to buy, but a puncture can stop the machine.",
    bestFor: [
      "Outdoor yards, construction sites and farms",
      "Rough-terrain and container-loading forklifts",
      "Ramps and loose or wet ground",
      "Operations that need low upfront cost",
    ],
    image: "/images/tyres/pneumatic-forklift-tyres-container-loading.webp",
    imageAlt: "Hyster forklift on pneumatic tyres loading a shipping container",
  },
  {
    id: "non-marking-tyres",
    name: "Non-Marking Tyres",
    tagline: "Clean floors in food & pharma",
    description:
      "Non-marking tyres use a light grey or white compound without carbon black, so they leave no black marks on the floor. They come in solid resilient and press-on styles and fit the same rims and wheels.",
    bestFor: [
      "Food, beverage and FMCG warehouses",
      "Pharmaceutical and clean-room areas",
      "Retail stores and showrooms",
      "Epoxy and painted warehouse floors",
    ],
    image: "/images/blog/forklift-tire-retreading.webp",
    imageAlt: "Close-up of a solid forklift tyre tread being measured with a tread depth gauge",
  },
];

const machines = [
  {
    name: "Counterbalance Forklifts",
    tyres: "Solid resilient, press-on, pneumatic",
    image: "/images/equipment/forklift.webp",
    alt: "Counterbalance forklift tyres",
    href: "/products/forklifts",
  },
  {
    name: "Reach Trucks",
    tyres: "Polyurethane load wheels, drive wheels",
    image: "/images/equipment/reach-truck.webp",
    alt: "Reach truck polyurethane wheels and drive tyres",
    href: "/products/reach-trucks",
  },
  {
    name: "Power Pallets & Stackers",
    tyres: "PU and rubber drive, load and castor wheels",
    image: "/images/equipment/power-pallet.webp",
    alt: "Electric power pallet truck drive and load wheels",
    href: "/products/power-pallets",
  },
  {
    name: "Tow Tractors & GSE",
    tyres: "Solid resilient and pneumatic",
    image: "/images/equipment/tow-truck.webp",
    alt: "Electric tow tractor solid tyres for airport and factory use",
    href: "/products/tow-trucks",
  },
  {
    name: "Reach Stackers & Port Machines",
    tyres: "Heavy-duty solid and pneumatic",
    image: "/images/tyres/reach-stacker-port-tyres.webp",
    alt: "Kalmar reach stacker at a container port on heavy-duty industrial tyres",
    href: "/contact",
  },
  {
    name: "Rough-Terrain Forklifts",
    tyres: "Deep-lug pneumatic and solid",
    image: "/images/tyres/rough-terrain-forklift-pneumatic-tyres.webp",
    alt: "Manitou rough-terrain forklift on deep-lug pneumatic tyres",
    href: "/contact",
  },
  {
    name: "Port Trailers & Straddle Carriers",
    tyres: "Smooth and treaded heavy-duty solid",
    image: "/images/tyres/port-straddle-carrier-tyres.webp",
    alt: "Straddle carrier moving a container on heavy-duty port tyres",
    href: "/contact",
  },
  {
    name: "Skid Steers & Loaders",
    tyres: "Solid skid-steer and pneumatic",
    image: "/images/tyres/skid-steer-solid-tyres.webp",
    alt: "Case skid steer loader on industrial tyres",
    href: "/contact",
  },
];

const comparisonRows = [
  { feature: "Puncture risk", srt: "None", pob: "None", pneumatic: "High" },
  { feature: "Best surface", srt: "Indoor & outdoor", pob: "Smooth indoor", pneumatic: "Rough outdoor" },
  { feature: "Ride comfort", srt: "Good", pob: "Firm", pneumatic: "Best" },
  { feature: "Typical service life", srt: "Longest", pob: "Long", pneumatic: "Shortest" },
  { feature: "Rolling resistance", srt: "Low", pob: "Lowest", pneumatic: "Higher" },
  { feature: "Fits pneumatic rims", srt: "Yes", pob: "No (smooth band wheel)", pneumatic: "Yes" },
  { feature: "Upfront cost", srt: "Medium", pob: "Medium", pneumatic: "Low" },
];

const commonSizes = [
  { type: "Solid / Pneumatic", sizes: ["5.00-8", "6.00-9", "6.50-10", "7.00-12", "7.00-15", "8.15-15 (28x9-15)", "8.25-15", "250-15", "300-15", "18x7-8", "21x8-9", "23x9-10"] },
  { type: "Press-On Band", sizes: ["16x6x10.5", "18x7x12.125", "18x8x12.125", "21x7x15", "21x8x15", "22x9x16"] },
];

const tiers = [
  {
    name: "Premium",
    text: "Highest-grade natural rubber compounds with the best heat dissipation and longest life. For multi-shift, heavy-load and high-speed work.",
  },
  {
    name: "Standard",
    text: "Balanced performance and price for single or double shifts in typical warehouse and factory use.",
  },
  {
    name: "Economy",
    text: "Lower upfront cost for light-duty machines, low hours or short-term use.",
  },
];

const benefits = [
  {
    title: "Zero Punctures",
    text: "Solid and press-on tyres cannot go flat, so a nail or sharp scrap does not stop your shift.",
  },
  {
    title: "Better Heat Dissipation",
    text: "Quality rubber compounds stay cooler under heavy loads. This reduces blow-outs and chunking.",
  },
  {
    title: "Low Rolling Resistance",
    text: "Less energy goes into the tyre. Electric forklifts get more run time from each charge.",
  },
  {
    title: "Stability & Safety",
    text: "Solid tyres do not compress like air tyres. The mast stays steadier at height with heavy loads.",
  },
];

const faqs = [
  {
    q: "What is the difference between solid and pneumatic forklift tyres?",
    a: "Pneumatic forklift tyres are filled with air. They give a soft ride and good grip on rough ground, but they can puncture. Solid (solid resilient) tyres are made fully of rubber in layers. They cannot puncture, they last longer and they keep the forklift more stable. Both types fit the same rims.",
  },
  {
    q: "When should I replace forklift tyres?",
    a: "Replace a solid tyre when the tread wears down to the wear indicator line moulded on the sidewall. Also replace it if you see chunking, deep cracks, flat spots or rubber separating from the base. For press-on tyres, replace them when about 5 cm of rubber is left above the steel band. Always replace tyres in pairs on the same axle.",
  },
  {
    q: "How do I find my forklift tyre size?",
    a: "The size is moulded on the sidewall. Pneumatic and solid resilient sizes look like 6.50-10 or 28x9-15. Press-on sizes have three numbers, such as 18x7x12.125 (outer diameter x width x inner diameter, in inches). Send us a photo of the sidewall and we will confirm the size.",
  },
  {
    q: "Can I put solid tyres on a forklift that has pneumatic tyres?",
    a: "Yes. Solid resilient tyres are made to fit standard pneumatic rims. Many fleets in Pakistan change to solid tyres to stop punctures and downtime. We check the rim type and condition before fitting.",
  },
  {
    q: "Do you supply non-marking tyres?",
    a: "Yes. We supply non-marking solid and press-on tyres for food, pharmaceutical, FMCG and retail warehouses where black marks on the floor are not acceptable.",
  },
  {
    q: "Do you fit tyres on site?",
    a: "Yes. Our service team fits solid and pneumatic tyres at your site in Lahore and in other cities on request. Press-on tyres need a hydraulic press, so we fit them at our workshop or bring a press for large orders.",
  },
  {
    q: "Can worn forklift tyres and wheels be retreaded?",
    a: "Yes. We retread worn wheels, castors and rollers for forklifts, hand pallets and reach trucks. Retreading restores the running surface at a lower cost than a new wheel.",
  },
];

const photoCredits = [
  { title: "Linde H60 Gabelstapler", author: "Ubahnverleih", license: "CC0 1.0", url: "https://commons.wikimedia.org/w/index.php?curid=38019683" },
  { title: "Forklift", author: "JeepersMedia", license: "CC BY 2.0", url: "https://www.flickr.com/photos/39160147@N03/14445901388" },
  { title: "forklift-truck-loading-container", author: "Darren Moloney", license: "CC BY 2.0", url: "https://www.flickr.com/photos/94154739@N06/8743115515" },
  { title: "Heftruck", author: "vitalyzator", license: "CC BY 2.0", url: "https://www.flickr.com/photos/70475110@N00/80906844" },
  { title: "Kalmar K1250 Reach stacker", author: "Alf van Beem", license: "CC0 1.0", url: "https://commons.wikimedia.org/w/index.php?curid=21424567" },
  { title: "Case skid-steer loader", author: "Daderot", license: "CC0 1.0", url: "https://commons.wikimedia.org/w/index.php?curid=113496353" },
  { title: "SISU Valmet straddle carrier", author: "Alf van Beem", license: "CC0 1.0", url: "https://commons.wikimedia.org/w/index.php?curid=21424585" },
];

const ChevronRight = ({ className = "" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const Check = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function TyresPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://fazlerasheed.com" },
        { "@type": "ListItem", position: 2, name: "Industrial Tyres", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Industrial Tyres in Pakistan - Solid, Press-On & Pneumatic Forklift Tyres",
      description:
        "Solid resilient, press-on band, pneumatic and non-marking industrial tyres for forklifts and material handling equipment in Pakistan.",
      inLanguage: "en",
      dateModified: LAST_UPDATED,
      isPartOf: { "@id": "https://fazlerasheed.com/#website" },
      about: { "@id": `${PAGE_URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `https://fazlerasheed.com${HERO_IMAGE}`,
        width: 1024,
        height: 585,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Industrial & Forklift Tyre Supply and Fitting",
      serviceType: "Industrial tyre supply and fitting",
      provider: { "@id": "https://fazlerasheed.com/#organization" },
      areaServed: { "@type": "Country", name: "Pakistan" },
      url: PAGE_URL,
      description:
        "Supply, sizing and fitting of solid resilient, press-on band, pneumatic and non-marking tyres for forklifts, reach trucks, tow tractors, reach stackers and skid steers.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Industrial Tyres",
        itemListElement: tyreTypes.map((t) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `${t.name} supply and fitting`,
            description: t.description,
            image: `https://fazlerasheed.com${t.image}`,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/60">
              <Link href="/" className="transition-colors hover:text-white/90">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-white/90">Industrial Tyres</span>
            </nav>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
              Solid &middot; Press-On &middot; Pneumatic &middot; Non-Marking
            </p>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-white font-heading md:text-5xl">
              Industrial &amp; Forklift Tyres in Pakistan
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Fazlerasheed &amp; Co. supplies and fits solid resilient,
              press-on band, pneumatic and non-marking tyres (also called
              forklift tires) for forklifts,
              reach trucks, tow tractors, reach stackers and skid steers. We
              help you pick the right size and compound, then fit it at your
              site to keep your fleet moving.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary shadow-lg transition-all hover:shadow-xl"
              >
                Get a Tyre Quote
                <ChevronRight className="transition-transform group-hover/btn:translate-x-0.5" />
              </Link>
              <a
                href="https://wa.me/923336871970?text=Hi%2C%20I%20need%20a%20quote%20for%20forklift%20tyres.%20Size%3A%20"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-7 py-3 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
              >
                Send Tyre Size on WhatsApp
              </a>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <dt className="text-xs text-white/60">Tyre types</dt>
                <dd className="text-2xl font-bold text-white font-heading">4+</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">Rim sizes</dt>
                <dd className="text-2xl font-bold text-white font-heading">8&quot;&ndash;16&quot;</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">Experience</dt>
                <dd className="text-2xl font-bold text-white font-heading">10+ yrs</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl bg-white/5 p-3 ring-1 ring-white/15">
              <Image
                src={HERO_IMAGE}
                alt="Range of solid, press-on and pneumatic industrial tyres for forklifts, reach trucks and pallet trucks"
                width={1024}
                height={585}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tyre type quick nav */}
      <section className="border-b border-border bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted">Jump to:</span>
          {tyreTypes.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary-light hover:text-primary"
            >
              {t.name.replace(/ \(.*\)/, "")}
            </a>
          ))}
          <a href="#tyre-sizes" className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary-light hover:text-primary">
            Sizes
          </a>
          <a href="#faq" className="rounded-full border border-border px-4 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/30 hover:bg-primary-light hover:text-primary">
            FAQ
          </a>
        </div>
      </section>

      {/* Pick your machine */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
              Tyre Finder
            </p>
            <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-bold text-foreground font-heading md:text-4xl">
              Pick Your Machine
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted">
              Each machine needs a different tyre. Choose your equipment to see
              which tyres fit it, then send us the size for a quote.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {machines.map((m) => (
              <Link
                key={m.name}
                href={m.href}
                className="group overflow-hidden rounded-2xl border border-border bg-white transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-primary-light">
                  <Image
                    src={m.image}
                    alt={m.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-1 text-lg font-bold text-foreground font-heading">{m.name}</h3>
                  <p className="mb-4 text-sm text-muted">{m.tyres}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                    {m.href === "/contact" ? "Ask for a quote" : "View equipment"}
                    <ChevronRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tyre types */}
      {tyreTypes.map((t, i) => (
        <section
          key={t.id}
          id={t.id}
          className={`scroll-mt-24 py-20 lg:py-24 ${i % 2 === 0 ? "bg-white" : "bg-surface"}`}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-light to-light-blue p-4 lg:p-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={t.image}
                    alt={t.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="text-4xl font-bold text-foreground/10 font-heading">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent" />
                </div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">{t.tagline}</p>
                <h2 className="mb-5 text-3xl font-bold text-foreground font-heading md:text-4xl">{t.name}</h2>
                <p className="mb-6 text-base leading-relaxed text-muted">{t.description}</p>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-foreground">
                  Best uses for {t.name.replace(/ \(.*\)/, "").toLowerCase()}
                </h3>
                <ul className="mb-8 grid gap-2.5 sm:grid-cols-2">
                  {t.bestFor.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                      <Check />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/25"
                >
                  Enquire about {t.name.replace(/ \(.*\)/, "").toLowerCase()}
                  <ChevronRight className="transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Benefits */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark to-primary py-20 lg:py-24">
        <div className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Why Solid Tyres</p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white font-heading md:text-4xl">
              Built for Long Run Time and Low Downtime
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <h3 className="mb-2 text-lg font-bold text-white font-heading">{b.title}</h3>
                <p className="text-sm leading-relaxed text-white/75">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Compare</p>
            <h2 className="mb-4 text-3xl font-bold text-foreground font-heading md:text-4xl">
              Solid vs Press-On vs Pneumatic Tyres
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted">
              Use this table to choose a tyre for your floor, your load and your
              shift pattern.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Comparison of solid resilient, press-on band and pneumatic forklift tyres</caption>
              <thead className="bg-primary-light text-foreground">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">Feature</th>
                  <th scope="col" className="px-5 py-4 font-bold">Solid Resilient</th>
                  <th scope="col" className="px-5 py-4 font-bold">Press-On Band</th>
                  <th scope="col" className="px-5 py-4 font-bold">Pneumatic</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((r, i) => (
                  <tr key={r.feature} className={i % 2 === 0 ? "bg-white" : "bg-surface"}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-foreground">{r.feature}</th>
                    <td className="px-5 py-3.5 text-muted">{r.srt}</td>
                    <td className="px-5 py-3.5 text-muted">{r.pob}</td>
                    <td className="px-5 py-3.5 text-muted">{r.pneumatic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sizes + how to read */}
      <section id="tyre-sizes" className="scroll-mt-24 bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Tyre Sizes</p>
              <h2 className="mb-5 text-3xl font-bold text-foreground font-heading md:text-4xl">
                Common Forklift Tyre Sizes We Supply
              </h2>
              <p className="mb-8 text-base leading-relaxed text-muted">
                These are the most common sizes for 1.5 to 5 ton forklifts in
                Pakistan. We also source larger sizes for reach stackers, port
                trailers and heavy forklifts on request.
              </p>
              {commonSizes.map((group) => (
                <div key={group.type} className="mb-6">
                  <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-foreground">{group.type}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.sizes.map((s) => (
                      <li key={s} className="rounded-lg border border-border bg-white px-3 py-1.5 font-mono text-sm text-foreground">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="rounded-3xl border border-border bg-white p-8 lg:p-10">
              <h2 className="mb-5 text-2xl font-bold text-foreground font-heading">
                How to Read a Forklift Tyre Size
              </h2>
              <div className="space-y-6 text-sm leading-relaxed text-muted">
                <div>
                  <p className="mb-1 font-mono text-lg font-bold text-primary">6.50-10</p>
                  <p>
                    <strong className="text-foreground">Solid or pneumatic.</strong> The
                    first number is the section width (6.50 inches). The second
                    number is the rim diameter (10 inches).
                  </p>
                </div>
                <div>
                  <p className="mb-1 font-mono text-lg font-bold text-primary">28x9-15</p>
                  <p>
                    <strong className="text-foreground">Solid or pneumatic.</strong> 28-inch
                    outer diameter, 9-inch width, for a 15-inch rim. This is the
                    same as 8.15-15.
                  </p>
                </div>
                <div>
                  <p className="mb-1 font-mono text-lg font-bold text-primary">18x7x12.125</p>
                  <p>
                    <strong className="text-foreground">Press-on band.</strong> 18-inch
                    outer diameter, 7-inch width and a 12.125-inch inner (band)
                    diameter.
                  </p>
                </div>
                <div className="rounded-xl bg-primary-light p-4 text-foreground">
                  <strong>Not sure?</strong> Take a photo of the tyre sidewall and
                  send it to us on{" "}
                  <a href="https://wa.me/923336871970" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                    WhatsApp
                  </a>
                  . We will confirm the size and the rim type.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Range</p>
            <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-bold text-foreground font-heading md:text-4xl">
              Premium, Standard and Economy Tyres
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted">
              We match the tyre grade to your hours and load, so you do not pay
              for more than you need.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {tiers.map((tier, i) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-8 ${i === 0 ? "border-primary/30 bg-primary-light" : "border-border bg-white"}`}
              >
                <h3 className="mb-3 text-xl font-bold text-foreground font-heading">{tier.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{tier.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fitting & retreading */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/blog/forklift-wheel-alignment-balancing.webp"
                alt="Technician fitting and checking a solid tyre on a forklift wheel"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Service</p>
              <h2 className="mb-5 text-3xl font-bold text-foreground font-heading md:text-4xl">
                Tyre Fitting, Replacement &amp; Retreading
              </h2>
              <p className="mb-6 text-base leading-relaxed text-muted">
                Our technicians remove old tyres, check the rim, and fit new
                tyres at your site. We also retread worn wheels, castors and
                rollers for reach trucks and pallet trucks. This costs less than
                a new wheel.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "On-site fitting for solid and pneumatic tyres",
                  "Workshop press fitting for press-on band tyres",
                  "Rim inspection and wear checks",
                  "Wheel, castor and roller retreading",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                    <Check />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary-dark"
                >
                  View Retreading Service
                  <ChevronRight />
                </Link>
                <Link
                  href="/blog/guide-to-forklift-tire-retreading-when-and-why-it-matters"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 px-7 py-3 text-sm font-semibold text-primary transition-all hover:border-primary/40 hover:bg-primary/5"
                >
                  Read the Retreading Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">FAQ</p>
            <h2 className="text-3xl font-bold text-foreground font-heading md:text-4xl">
              Forklift Tyre Questions
            </h2>
          </div>
          <div className="divide-y divide-border rounded-2xl border border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-bold text-foreground font-heading">
                  <h3>{f.q}</h3>
                  <span className="shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="border-t border-border bg-surface py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-4 text-sm lg:px-8">
          <span className="text-muted">Related:</span>
          <Link href="/spare-parts/category/tires-wheels" className="font-semibold text-primary hover:underline">Tyre &amp; Wheel Spare Parts</Link>
          <span className="text-border">|</span>
          <Link href="/batteries" className="font-semibold text-primary hover:underline">Traction Batteries</Link>
          <span className="text-border">|</span>
          <Link href="/products/forklifts" className="font-semibold text-primary hover:underline">Forklifts</Link>
          <span className="text-border">|</span>
          <Link href="/blog/ultimate-guide-to-forklift-wheel-alignment-and-balancing" className="font-semibold text-primary hover:underline">Wheel Alignment Guide</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark py-20 lg:py-24">
        <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-white font-heading md:text-4xl">
            Need New Tyres for Your Fleet?
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            Send us the tyre size, the machine model and the quantity. We will
            reply with options and prices.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group/btn inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-primary shadow-lg transition-all hover:shadow-xl hover:shadow-black/10"
            >
              Contact Us
              <ChevronRight className="transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
            <a
              href="tel:+923336871970"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-white/25 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
            >
              +92 333 6871970
            </a>
          </div>
        </div>
      </section>

      {/* Photo credits (required by CC BY licences) */}
      <section className="bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-[11px] leading-relaxed text-muted lg:px-8">
          <p className="mb-1">
            Last updated <time dateTime={LAST_UPDATED}>30 November 2026</time> by the Fazlerasheed &amp; Co. service team.
          </p>
          Photo credits:{" "}
          {photoCredits.map((c, i) => (
            <span key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer nofollow" className="hover:underline">
                &ldquo;{c.title}&rdquo; by {c.author}
              </a>{" "}
              ({c.license}){i < photoCredits.length - 1 ? "; " : "."}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
