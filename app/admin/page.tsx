import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Building2, Eye, Star } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: ukupno },
    { count: aktivnih },
    { count: istaknutih },
    { data: najnoviji },
  ] = await Promise.all([
    supabase.from("nekretnine").select("*", { count: "exact", head: true }),
    supabase
      .from("nekretnine")
      .select("*", { count: "exact", head: true })
      .eq("aktivan", true),
    supabase
      .from("nekretnine")
      .select("*", { count: "exact", head: true })
      .eq("istaknuto", true),
    supabase
      .from("nekretnine")
      .select("id, naslov, grad, namjena, cijena, kreiran_datum")
      .order("kreiran_datum", { ascending: false })
      .limit(6),
  ]);

  const stats = [
    { label: "Ukupno oglasa", value: ukupno ?? 0, icon: Building2 },
    { label: "Aktivnih", value: aktivnih ?? 0, icon: Eye },
    { label: "Istaknutih", value: istaknutih ?? 0, icon: Star },
  ];

  const NAMJENA_LABEL: Record<string, string> = {
    prodaja: "Prodaja",
    izdavanje: "Izdavanje",
    novogradnja: "Novogradnja",
  };

  return (
    <div>
      <div className="mb-10">
        <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
          Pregled
        </p>
        <h1 className="font-serif text-3xl text-foreground">Dashboard</h1>
      </div>

      {/* Statistike */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-card rounded-2xl border border-border/50 p-6 flex items-center gap-5"
          >
            <div className="h-11 w-11 rounded-xl bg-secondary flex items-center justify-center shrink-0">
              <s.icon className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-serif text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Najnoviji oglasi */}
      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-border/50 flex items-center justify-between">
          <h2 className="text-sm font-medium text-foreground">
            Najnoviji oglasi
          </h2>
          <Link
            href="/admin/oglasi"
            className="text-xs text-accent hover:text-accent/80 transition-colors"
          >
            Vidi sve →
          </Link>
        </div>

        <div className="divide-y divide-border/50">
          {najnoviji?.map((n) => (
            <Link
              key={n.id}
              href={`/admin/oglasi/${n.id}`}
              className="flex items-center justify-between px-6 py-4 hover:bg-secondary/50 transition-colors"
            >
              <div>
                <p className="text-sm text-foreground font-medium">
                  {n.naslov}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.grad}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
                  {NAMJENA_LABEL[n.namjena]}
                </span>
                {n.cijena && (
                  <span className="text-sm font-medium text-foreground">
                    €{new Intl.NumberFormat("de-DE").format(n.cijena)}
                  </span>
                )}
              </div>
            </Link>
          ))}

          {(!najnoviji || najnoviji.length === 0) && (
            <div className="px-6 py-12 text-center text-muted-foreground text-sm">
              Nema oglasa.{" "}
              <Link
                href="/admin/oglasi/novi"
                className="text-accent hover:underline"
              >
                Dodaj prvi →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
