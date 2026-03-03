import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

const NEKRETNINE_LINKS = [
  { href: "/nekretnine?namjena=prodaja", label: "Na prodaju" },
  { href: "/nekretnine?namjena=izdavanje", label: "Za izdavanje" },
  { href: "/nekretnine?namjena=novogradnja", label: "Novi projekti" },
  { href: "/nekretnine?tip=vila", label: "Luksuzna kolekcija" },
  { href: "/nekretnine?tip=poslovni_prostor", label: "Poslovni prostori" },
];

const LOKACIJE_LINKS = [
  "Podgorica",
  "Budva",
  "Tivat",
  "Kotor",
  "Bar",
  "Herceg Novi",
  "Ulcinj",
];

const BRZI_LINKOVI = [
  { href: "/#about", label: "O nama" },
  { href: "/#team", label: "Naš tim" },
  { href: "/#guide", label: "Vodič za kupovinu" },
  { href: "/#blog", label: "Blog" },
  { href: "/politika-privatnosti", label: "Politika privatnosti" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-primary pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-primary-foreground/10">
          {/* Kompanija */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">
                  A
                </span>
              </div>
              <span className="font-serif text-xl text-primary-foreground">
                Adriatic Estates
              </span>
            </div>
            <p className="text-sm text-primary-foreground/50 leading-relaxed mb-6">
              Vaš pouzdani partner za nekretnine u Crnoj Gori. Pomažemo
              klijentima da pronađu svoju nekretninu iz snova od 2015. godine.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+38269123456"
                className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                +382 69 123 456
              </a>
              <a
                href="mailto:info@adriaticestates.me"
                className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@adriaticestates.me
              </a>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
                <MapPin className="h-4 w-4 shrink-0" />
                Podgorica, Crna Gora
              </div>
            </div>
          </div>

          {/* Nekretnine */}
          <div>
            <h4 className="font-medium text-primary-foreground mb-4 text-sm uppercase tracking-wider">
              Nekretnine
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NEKRETNINE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Lokacije */}
          <div>
            <h4 className="font-medium text-primary-foreground mb-4 text-sm uppercase tracking-wider">
              Lokacije
            </h4>
            <ul className="flex flex-col gap-2.5">
              {LOKACIJE_LINKS.map((grad) => (
                <li key={grad}>
                  <Link
                    href={`/nekretnine?grad=${grad}`}
                    className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                  >
                    {grad}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brzi linkovi */}
          <div>
            <h4 className="font-medium text-primary-foreground mb-4 text-sm uppercase tracking-wider">
              Brzi linkovi
            </h4>
            <ul className="flex flex-col gap-2.5">
              {BRZI_LINKOVI.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs text-primary-foreground/40">
            © 2025 Adriatic Estates. Sva prava zadržana.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/uslovi-koristenja"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors"
            >
              Uslovi korišćenja
            </Link>
            <Link
              href="/politika-privatnosti"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors"
            >
              Privatnost
            </Link>
            <Link
              href="/kolacici"
              className="text-xs text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors"
            >
              Kolačići
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
