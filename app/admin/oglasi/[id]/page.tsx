import { createClient } from "@/lib/supabase/server";
import { OglasForma } from "../OglasForma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function OglasEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: oglas }, { data: slike }] = await Promise.all([
    supabase.from("nekretnine").select("*").eq("id", id).single(),
    supabase
      .from("nekretnine_slike")
      .select("*")
      .eq("nekretnina_id", id)
      .order("redoslijed"),
  ]);

  if (!oglas) notFound();

  return (
    <div>
      <div className="mb-10">
        <Link
          href="/admin/oglasi"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Nazad na oglase
        </Link>
        <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
          Uređivanje
        </p>
        <h1 className="font-serif text-3xl text-foreground">{oglas.naslov}</h1>
        <p className="text-sm text-muted-foreground mt-1">{oglas.grad}</p>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 p-8 max-w-2xl">
        <OglasForma oglas={oglas} slike={slike ?? []} />
      </div>
    </div>
  );
}
