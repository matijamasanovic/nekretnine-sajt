import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { PlusCircle, Pencil, Star, Eye, EyeOff } from "lucide-react";
import { DeleteButton } from "./DeleteButton";
import { toggleAktivan, toggleIstaknuto } from "./actions";

export default async function AdminOglasiPage() {
  const supabase = await createClient();

  const { data: oglasi } = await supabase
    .from("nekretnine")
    .select(
      "id, naslov, grad, tip, namjena, cijena, aktivan, istaknuto, kreiran_datum, povrsina"
    )
    .order("kreiran_datum", { ascending: false });

  const TIP_LABEL: Record<string, string> = {
    stan: "Stan",
    kuca: "Kuća",
    vikendica: "Vikendica",
    poslovni_prostor: "Poslovni",
    zemljiste: "Zemljište",
    vila: "Vila",
  };

  const NAMJENA_LABEL: Record<string, string> = {
    prodaja: "Prodaja",
    izdavanje: "Izdavanje",
    novogradnja: "Novogradnja",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
            Upravljanje
          </p>
          <h1 className="font-serif text-3xl text-foreground">Oglasi</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {oglasi?.length ?? 0} ukupno
          </p>
        </div>
        <Link
          href="/admin/oglasi/novi"
          className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          Novi oglas
        </Link>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/50">
              {[
                "Oglas",
                "Tip",
                "Namjena",
                "Grad",
                "Cijena",
                "Status",
                "Akcije",
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {oglasi?.map((o) => (
              <tr
                key={o.id}
                className="hover:bg-secondary/40 transition-colors"
              >
                <td className="px-5 py-4">
                  <p className="text-foreground font-medium line-clamp-1 max-w-[180px]">
                    {o.naslov}
                  </p>
                  {o.povrsina && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {o.povrsina} m²
                    </p>
                  )}
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {TIP_LABEL[o.tip] ?? o.tip}
                </td>
                <td className="px-5 py-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
                    {NAMJENA_LABEL[o.namjena] ?? o.namjena}
                  </span>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{o.grad}</td>
                <td className="px-5 py-4 text-foreground font-medium">
                  {o.cijena
                    ? `€${new Intl.NumberFormat("de-DE").format(o.cijena)}`
                    : "—"}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full border ${
                      o.aktivan
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-secondary text-muted-foreground border-border"
                    }`}
                  >
                    {o.aktivan ? "Aktivan" : "Neaktivan"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-1">
                    {/* Istaknuto */}
                    <form action={toggleIstaknuto}>
                      <input type="hidden" name="id" value={o.id} />
                      <input
                        type="hidden"
                        name="istaknuto"
                        value={String(!o.istaknuto)}
                      />
                      <button
                        type="submit"
                        title={o.istaknuto ? "Ukloni isticanje" : "Istakni"}
                        className={`p-2 rounded-lg transition-colors ${
                          o.istaknuto
                            ? "text-accent hover:text-accent/70"
                            : "text-muted-foreground hover:text-accent"
                        }`}
                      >
                        <Star
                          className="h-4 w-4"
                          fill={o.istaknuto ? "currentColor" : "none"}
                        />
                      </button>
                    </form>

                    {/* Aktivan toggle */}
                    <form action={toggleAktivan}>
                      <input type="hidden" name="id" value={o.id} />
                      <input
                        type="hidden"
                        name="aktivan"
                        value={String(!o.aktivan)}
                      />
                      <button
                        type="submit"
                        title={o.aktivan ? "Deaktiviraj" : "Aktiviraj"}
                        className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {o.aktivan ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </form>

                    {/* Uredi */}
                    <Link
                      href={`/admin/oglasi/${o.id}`}
                      className="p-2 rounded-lg text-muted-foreground hover:text-accent transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>

                    {/* Obriši */}
                    <DeleteButton id={o.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {(!oglasi || oglasi.length === 0) && (
          <div className="py-20 text-center">
            <p className="text-muted-foreground text-sm">Nema oglasa.</p>
            <Link
              href="/admin/oglasi/novi"
              className="text-accent text-sm hover:underline mt-1 inline-block"
            >
              Dodaj prvi oglas →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
