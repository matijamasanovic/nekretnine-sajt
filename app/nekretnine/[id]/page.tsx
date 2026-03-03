import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ArrowLeft,
  MapPin,
  Bed,
  Maximize,
  Building,
  Layers,
  Tag,
  Phone,
  Mail,
  Star,
} from "lucide-react";

export const revalidate = 60;

export default async function OglasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: n } = await supabase
    .from("nekretnine")
    .select(
      `
      *,
      nekretnine_slike (
        id, url, je_naslovna, redoslijed
      )
    `
    )
    .eq("id", id)
    .eq("aktivan", true)
    .single();

  if (!n) notFound();

  // Sortiraj slike — naslovna prva
  const slike = (n.nekretnine_slike ?? []).sort((a: any, b: any) => {
    if (a.je_naslovna) return -1;
    if (b.je_naslovna) return 1;
    return a.redoslijed - b.redoslijed;
  });

  const naslovnaSlika = slike[0]?.url ?? "/images/property-placeholder.jpg";

  const formatCijena = () => {
    if (!n.cijena) return "Cijena na upit";
    const f = new Intl.NumberFormat("de-DE", {
      maximumFractionDigits: 0,
    }).format(n.cijena);
    return n.namjena === "izdavanje" ? `${f} €/mj` : `${f} €`;
  };

  const TIP_LABEL: Record<string, string> = {
    stan: "Stan",
    kuca: "Kuća",
    vikendica: "Vikendica",
    poslovni_prostor: "Poslovni prostor",
    zemljiste: "Zemljište",
    vila: "Vila",
  };

  const NAMJENA_LABEL: Record<string, string> = {
    prodaja: "Prodaja",
    izdavanje: "Izdavanje",
    novogradnja: "Novogradnja",
  };

  const STATUS_LABEL: Record<string, string> = {
    novogradnja: "Novogradnja",
    starogradnja: "Starogradnja",
    renovirano: "Renovirano",
  };

  const SOBE_BROJ: Record<string, string> = {
    garsonjera: "Garsonjera",
    jednosoban: "1",
    dvosoban: "2",
    trosoban: "3",
    cetvorosoban: "4",
    "petosoban+": "5+",
  };

  const lokacija = [n.grad, n.kvart, n.ulica].filter(Boolean).join(", ");

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* ── Navigacija nazad ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-4">
          <Link
            href="/nekretnine"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Nazad na oglase
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* ── Lijeva kolona: slike + info ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Glavna slika */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border/50">
                <Image
                  src={naslovnaSlika}
                  alt={n.naslov}
                  fill
                  className="object-cover"
                  priority
                />
                {n.istaknuto && (
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                      <Star className="h-3 w-3" />
                      Istaknuto
                    </span>
                  </div>
                )}
              </div>

              {/* Galerija thumbnailova */}
              {slike.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {slike.slice(1, 5).map((s: any, i: number) => (
                    <div
                      key={s.id}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border/50"
                    >
                      <Image
                        src={s.url}
                        alt={`${n.naslov} - slika ${i + 2}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                      {/* Overlay za "+N slika" na zadnjoj */}
                      {i === 3 && slike.length > 5 && (
                        <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
                          <span className="text-primary-foreground font-semibold text-sm">
                            +{slike.length - 5}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Naslov i lokacija */}
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-secondary text-foreground text-xs font-medium border border-border">
                    {TIP_LABEL[n.tip] ?? n.tip}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                    {NAMJENA_LABEL[n.namjena] ?? n.namjena}
                  </span>
                  {n.status_objekta && (
                    <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs border border-border">
                      {STATUS_LABEL[n.status_objekta] ?? n.status_objekta}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl text-foreground leading-tight mb-3">
                  {n.naslov}
                </h1>

                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="text-sm">{lokacija}</span>
                </div>
              </div>

              {/* Ključne karakteristike */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {n.povrsina && (
                  <div className="bg-secondary rounded-xl p-4 flex flex-col gap-1.5">
                    <Maximize className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">
                      Površina
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {n.povrsina} m²
                    </span>
                  </div>
                )}
                {n.broj_soba && (
                  <div className="bg-secondary rounded-xl p-4 flex flex-col gap-1.5">
                    <Bed className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Sobe</span>
                    <span className="text-sm font-semibold text-foreground">
                      {SOBE_BROJ[n.broj_soba] ?? n.broj_soba}
                    </span>
                  </div>
                )}
                {n.sprat !== null && n.sprat !== undefined && (
                  <div className="bg-secondary rounded-xl p-4 flex flex-col gap-1.5">
                    <Layers className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Sprat</span>
                    <span className="text-sm font-semibold text-foreground">
                      {n.sprat}
                      {n.ukupno_spratova ? ` / ${n.ukupno_spratova}` : ""}
                    </span>
                  </div>
                )}
                {n.status_objekta && (
                  <div className="bg-secondary rounded-xl p-4 flex flex-col gap-1.5">
                    <Building className="h-4 w-4 text-accent" />
                    <span className="text-xs text-muted-foreground">
                      Status
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {STATUS_LABEL[n.status_objekta] ?? n.status_objekta}
                    </span>
                  </div>
                )}
              </div>

              {/* Opis */}
              {n.opis && (
                <div>
                  <h2 className="font-serif text-xl text-foreground mb-3">
                    Opis nekretnine
                  </h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {n.opis}
                  </p>
                </div>
              )}
            </div>

            {/* ── Desna kolona: cijena + kontakt ── */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 flex flex-col gap-4">
                {/* Cijena kartica */}
                <div className="bg-card rounded-2xl border border-border/50 p-6">
                  <p className="text-sm text-muted-foreground mb-1">Cijena</p>
                  <p className="font-serif text-3xl text-foreground font-bold mb-1">
                    {formatCijena()}
                  </p>
                  {n.cijena_po_m2 && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Tag className="h-3.5 w-3.5" />
                      {new Intl.NumberFormat("de-DE", {
                        maximumFractionDigits: 0,
                      }).format(n.cijena_po_m2)}{" "}
                      €/m²
                    </p>
                  )}
                </div>

                {/* Kontakt kartica */}
                <div className="bg-card rounded-2xl border border-border/50 p-6 flex flex-col gap-4">
                  <h3 className="font-serif text-lg text-foreground">
                    Zainteresovani ste?
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Kontaktirajte nas za više informacija ili zakazivanje
                    razgledanja.
                  </p>

                  <a
                    href="tel:+38269000000"
                    className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-full font-medium text-sm hover:bg-accent/90 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Pozovite nas
                  </a>

                  <a
                    href="/kontakt"
                    className="flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Pošaljite upit
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
