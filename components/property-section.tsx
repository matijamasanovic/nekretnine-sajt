import { createClient } from "@/lib/supabase/server";
import { PropertyCard, Nekretnina } from "./property-card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PropertySectionProps {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  namjena: "prodaja" | "izdavanje" | "novogradnja";
  ctaText: string;
  ctaHref?: string;
  limit?: number;
}

async function fetchNekretnine(
  namjena: string,
  limit: number
): Promise<Nekretnina[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("nekretnine")
    .select(
      `
      id, naslov, grad, kvart, cijena, cijena_po_m2,
      povrsina, broj_soba, tip, namjena, status_objekta, istaknuto,
      nekretnine_slike(url, je_naslovna)
    `
    )
    .eq("namjena", namjena)
    .eq("aktivan", true)
    .order("istaknuto", { ascending: false })
    .order("kreiran_datum", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Greška pri učitavanju nekretnina:", error.message);
    return [];
  }

  return (data ?? []) as Nekretnina[];
}

export async function PropertySection({
  id,
  badge,
  title,
  subtitle,
  namjena,
  ctaText,
  ctaHref,
  limit = 8,
}: PropertySectionProps) {
  const nekretnine = await fetchNekretnine(namjena, limit);

  return (
    <section id={id} className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Zaglavlje sekcije */}
        <div className="mb-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
            {badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Grid kartica */}
        {nekretnine.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {nekretnine.map((n) => (
              <PropertyCard key={n.id} nekretnina={n} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground text-sm">
            Trenutno nema dostupnih oglasa u ovoj kategoriji.
          </div>
        )}

        {/* CTA dugme */}
        {nekretnine.length > 0 && (
          <div className="mt-10 flex justify-center">
            <Link
              href={ctaHref ?? `/nekretnine?namjena=${namjena}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-200"
            >
              {ctaText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
