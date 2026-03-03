"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/nekretnine?namjena=prodaja", label: "Na prodaju" },
  { href: "/nekretnine?namjena=novogradnja", label: "Novogradnja" },
  { href: "/nekretnine?namjena=izdavanje", label: "Za izdavanje" },
  { href: "/nekretnine", label: "Sve nekretnine" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-sm">
                A
              </span>
            </div>
            <span className="font-serif text-xl text-foreground tracking-tight">
              Adriatic Estates
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Telefon */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+38269123456"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              +382 69 123 456
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile meni */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="py-2.5 px-2 text-sm text-foreground hover:text-accent rounded-lg hover:bg-secondary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-border">
              <a
                href="tel:+38269123456"
                className="flex items-center gap-2 py-2.5 px-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                +382 69 123 456
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
