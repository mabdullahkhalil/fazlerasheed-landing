import Image from "next/image";
import Link from "next/link";

const tyreLinks = [
  { label: "Solid Resilient Tyres", href: "/tyres#solid-resilient-tyres" },
  { label: "Press-On Band Tyres", href: "/tyres#press-on-band-tyres" },
  { label: "Pneumatic Tyres", href: "/tyres#pneumatic-tyres" },
  { label: "Non-Marking Tyres", href: "/tyres#non-marking-tyres" },
];

export default function TyresHighlight() {
  return (
    <section data-fast-scroll="scroll_to_tyres" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src="/images/tyres/solid-resilient-forklift-tyres.webp"
              alt="Counterbalance forklift fitted with solid resilient industrial tyres"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
              New: Industrial Tyres
            </p>
            <h2 className="mb-5 text-3xl font-bold text-foreground font-heading md:text-4xl">
              Forklift &amp; Industrial Tyres &mdash;{" "}
              <span className="text-primary">Supplied and Fitted</span>
            </h2>
            <p className="mb-6 text-base leading-relaxed text-muted">
              We supply solid, press-on, pneumatic and non-marking tyres for
              forklifts, reach trucks, tow tractors, reach stackers and skid
              steers. Send us your tyre size and we fit the new tyres at your
              site.
            </p>
            <ul className="mb-8 grid gap-3 sm:grid-cols-2">
              {tyreLinks.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-primary" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/tyres"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-dark hover:shadow-lg"
              >
                View Industrial Tyres
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-primary/20 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                Get a Tyre Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
