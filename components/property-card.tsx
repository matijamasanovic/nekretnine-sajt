"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Maximize, Heart } from "lucide-react";

export interface Nekretnina {
  id: string;
  naslov: string;
  grad: string;
  kvart?: string | null;
  cijena?: number | null;
  cijena_po_m2?: number | null;
  povrsina?: number | null;
  broj_soba?: string | null;
  tip: string;
  namjena: string;
  status_objekta?: string | null;
  istaknuto?: boolean;
  nekretnine_slike?: { url: string; je_naslovna: boolean }[];
}

interface PropertyCardProps {
  nekretnina: Nekretnina;
}

const SOBE_BROJ: Record<string, number> = {
  garsonjera: 0,
  jednosoban: 1,
  dvosoban: 2,
  trosoban: 3,
  cetvorosoban: 4,
  "petosoban+": 5,
};

function formatCijena(nekretnina: Nekretnina): string {
  if (!nekretnina.cijena) return "Cijena na upit";
  const formatted = new Intl.NumberFormat("de-DE", {
    maximumFractionDigits: 0,
  }).format(nekretnina.cijena);
  if (nekretnina.namjena === "izdavanje") return `${formatted} €/mj`;
  return `${formatted} €`;
}

function getTag(nekretnina: Nekretnina): string | undefined {
  if (nekretnina.istaknuto) return "Istaknuto";
  if (nekretnina.namjena === "novogradnja") return "U izgradnji";
  if (nekretnina.status_objekta === "renovirano") return "Renovirano";
  return undefined;
}

function getNaslovnaSlika(nekretnina: Nekretnina): string {
  if (!nekretnina.nekretnine_slike?.length)
    return "/images/property-placeholder.jpg";
  const naslovna = nekretnina.nekretnine_slike.find((s) => s.je_naslovna);
  return naslovna?.url ?? nekretnina.nekretnine_slike[0].url;
}

export function PropertyCard({ nekretnina }: PropertyCardProps) {
  const tag = getTag(nekretnina);
  const slika = getNaslovnaSlika(nekretnina);
  const lokacija = [nekretnina.grad, nekretnina.kvart]
    .filter(Boolean)
    .join(", ");
  const sobaBroj = SOBE_BROJ[nekretnina.broj_soba ?? ""] ?? null;

  return (
    <Link href={`/nekretnine/${nekretnina.id}`} className="group block">
      <article className="bg-card rounded-2xl overflow-hidden border border-border/50 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/5 transition-all duration-300">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={slika}
            alt={nekretnina.naslov}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="absolute top-3 left-3 flex gap-2">
            {tag && (
              <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                {tag}
              </span>
            )}
            {nekretnina.status_objekta === "novogradnja" && !tag && (
              <span className="px-3 py-1 rounded-full bg-card text-foreground text-xs font-medium">
                Novo
              </span>
            )}
          </div>

          {/* Heart button — stopPropagation da ne aktivira Link */}
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-accent transition-colors"
            aria-label="Sačuvaj nekretninu"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4">
          <h3 className="font-medium text-foreground text-sm leading-snug line-clamp-1 mb-2">
            {nekretnina.naslov}
          </h3>

          <div className="flex items-center gap-1 mb-3">
            <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-xs text-muted-foreground truncate">
              {lokacija}
            </span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            {sobaBroj !== null && (
              <div className="flex items-center gap-1">
                <Bed className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {sobaBroj}
                </span>
              </div>
            )}
            {nekretnina.povrsina && (
              <div className="flex items-center gap-1">
                <Maximize className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {nekretnina.povrsina} m²
                </span>
              </div>
            )}
            {nekretnina.cijena_po_m2 && (
              <span className="text-xs text-muted-foreground ml-auto">
                {new Intl.NumberFormat("de-DE", {
                  maximumFractionDigits: 0,
                }).format(nekretnina.cijena_po_m2)}{" "}
                €/m²
              </span>
            )}
          </div>

          <div className="pt-3 border-t border-border">
            <span className="text-lg font-bold text-foreground">
              {formatCijena(nekretnina)}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
