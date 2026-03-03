import { createClient } from "@/lib/supabase/server";
import { PropertyCard } from "@/components/property-card";
import type { Nekretnina } from "@/components/property-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Building2 } from "lucide-react";
import { NekretninaFilteri } from "./NekretninaFilteri";

export const revalidate = 60;

interface SearchParams {
  namjena?: string;
  grad?: string;
  tip?: string;
  cijena_min?: string;
  cijena_max?: string;
  sobe?: string;
  status?: string;
  povrsina_min?: string;
  povrsina_max?: string;
  istaknuto?: string;
}

export default async function NekretninePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("nekretnine")
    .select(
      `
      id, naslov, grad, kvart, cijena, cijena_po_m2,
      povrsina, broj_soba, tip, namjena, status_objekta, istaknuto,
      nekretnine_slike ( url, je_naslovna )
    `
    )
    .eq("aktivan", true)
    .order("istaknuto", { ascending: false })
    .order("kreiran_datum", { ascending: false });

  if (params.namjena) query = query.eq("namjena", params.namjena);
  if (params.grad) query = query.eq("grad", params.grad);
  if (params.tip) query = query.eq("tip", params.tip);
  if (params.sobe) query = query.eq("broj_soba", params.sobe);
  if (params.status) query = query.eq("status_objekta", params.status);
  if (params.istaknuto === "true") query = query.eq("istaknuto", true);
  if (params.cijena_min) query = query.gte("cijena", Number(params.cijena_min));
  if (params.cijena_max) query = query.lte("cijena", Number(params.cijena_max));
  if (params.povrsina_min)
    query = query.gte("povrsina", Number(params.povrsina_min));
  if (params.povrsina_max)
    query = query.lte("povrsina", Number(params.povrsina_max));

  const { data: nekretnine } = await query;
  const lista = (nekretnine as Nekretnina[]) ?? [];

  const aktivniFilteri = Object.values(params).filter(Boolean).length;

  const naslov =
    params.namjena === "prodaja"
      ? "Na prodaju"
      : params.namjena === "izdavanje"
      ? "Za iznajmljivanje"
      : params.namjena === "novogradnja"
      ? "Novogradnja"
      : "Sve nekretnine";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="relative py-16 pt-32 overflow-hidden border-b border-border/50">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">
              Pregled oglasa
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-foreground leading-tight">
              {naslov}
              {params.grad && (
                <span className="text-muted-foreground"> — {params.grad}</span>
              )}
            </h1>
          </div>
        </section>

        {/* Sadržaj */}
        <section className="py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex gap-8 items-start">
            {/* ── Filter panel (desktop bočno, mobilno drawer) ── */}
            <NekretninaFilteri activeParams={params} />

            {/* ── Grid oglasa ── */}
            <div className="flex-1 min-w-0">
              {/* Rezultati header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  <span className="text-foreground font-medium">
                    {lista.length}
                  </span>{" "}
                  {lista.length === 1 ? "oglas" : "oglasa"}
                  {aktivniFilteri > 0 && " pronađeno"}
                </p>
                {aktivniFilteri > 0 && (
                  <a
                    href="/nekretnine"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    Ukloni sve filtere ×
                  </a>
                )}
              </div>

              {lista.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center mb-5">
                    <Building2 className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    Nema rezultata
                  </h2>
                  <p className="text-muted-foreground max-w-sm leading-relaxed mb-6">
                    Pokušajte sa drugačijim filterima.
                  </p>
                  <a
                    href="/nekretnine"
                    className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
                  >
                    Prikaži sve oglase
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {lista.map((n) => (
                    <PropertyCard key={n.id} nekretnina={n} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
