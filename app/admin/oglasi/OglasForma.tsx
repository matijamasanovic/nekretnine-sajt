"use client";

import { useRef, useState, useTransition, useEffect } from "react";
import {
  sacuvajOglas,
  uploadSlika,
  obrisiSliku,
  postaviNaslovnu,
} from "./actions";
import { Loader2, Upload, X, Star } from "lucide-react";
import Image from "next/image";

interface Slika {
  id: string;
  url: string;
  storage_path: string;
  je_naslovna: boolean;
  redoslijed: number;
}

interface Nekretnina {
  id: string;
  naslov: string;
  opis?: string | null;
  tip: string;
  namjena: string;
  grad: string;
  kvart?: string | null;
  ulica?: string | null;
  povrsina?: number | null;
  broj_soba?: string | null;
  cijena?: number | null;
  cijena_po_m2?: number | null;
  sprat?: number | null;
  ukupno_spratova?: number | null;
  status_objekta?: string | null;
  istaknuto?: boolean;
  aktivan?: boolean;
}

interface OglasFormaProps {
  oglas?: Nekretnina;
  slike?: Slika[];
}

const TABS = ["Osnovno", "Lokacija", "Detalji", "Cijena", "Slike"];

const inputCls =
  "w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent transition-all";
const labelCls =
  "block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider";

function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function SlikaKartica({ s, oglasId }: { s: Slika; oglasId: string }) {
  return (
    <div className="relative group rounded-xl overflow-hidden aspect-[4/3] bg-secondary">
      <Image src={s.url} alt="" fill className="object-cover" />
      <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <form action={postaviNaslovnu} className="contents">
          <input type="hidden" name="id" value={s.id} />
          <input type="hidden" name="nekretnina_id" value={oglasId} />
          <button
            type="submit"
            title="Postavi kao naslovnu"
            className={`p-2 rounded-lg transition-colors ${
              s.je_naslovna ? "text-accent" : "text-white/70 hover:text-accent"
            }`}
          >
            <Star
              className="h-5 w-5"
              fill={s.je_naslovna ? "currentColor" : "none"}
            />
          </button>
        </form>
        <form action={obrisiSliku} className="contents">
          <input type="hidden" name="id" value={s.id} />
          <input type="hidden" name="storage_path" value={s.storage_path} />
          <input type="hidden" name="nekretnina_id" value={oglasId} />
          <button
            type="submit"
            className="p-2 rounded-lg text-white/70 hover:text-red-400 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </form>
      </div>
      {s.je_naslovna && (
        <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
          Naslovna
        </div>
      )}
    </div>
  );
}

export function OglasForma({
  oglas,
  slike: initialSlike = [],
}: OglasFormaProps) {
  const [tab, setTab] = useState(0);
  const [pending, startTransition] = useTransition();
  const [uploadPending, startUpload] = useTransition();
  const [slike, setSlike] = useState<Slika[]>(initialSlike);
  const [oglasId, setOglasId] = useState<string>(oglas?.id ?? "");
  const fileRef = useRef<HTMLInputElement>(null);

  // Generiši privremeni UUID za novi oglas
  useEffect(() => {
    if (!oglas?.id) setOglasId(generateUUID());
  }, [oglas?.id]);

  // Kontrolisani state za sva polja forme
  const [fields, setFields] = useState({
    naslov: oglas?.naslov ?? "",
    opis: oglas?.opis ?? "",
    tip: oglas?.tip ?? "",
    namjena: oglas?.namjena ?? "",
    grad: oglas?.grad ?? "",
    kvart: oglas?.kvart ?? "",
    ulica: oglas?.ulica ?? "",
    povrsina: oglas?.povrsina?.toString() ?? "",
    broj_soba: oglas?.broj_soba ?? "",
    cijena: oglas?.cijena?.toString() ?? "",
    cijena_po_m2: oglas?.cijena_po_m2?.toString() ?? "",
    sprat: oglas?.sprat?.toString() ?? "",
    ukupno_spratova: oglas?.ukupno_spratova?.toString() ?? "",
    status_objekta: oglas?.status_objekta ?? "",
    aktivan: oglas?.aktivan ?? true,
    istaknuto: oglas?.istaknuto ?? false,
  });

  const set =
    (key: keyof typeof fields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const setCheck =
    (key: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setFields((prev) => ({ ...prev, [key]: e.target.checked }));

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !oglasId) return;

    startUpload(async () => {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("slika", file);
        fd.append("nekretnina_id", oglasId);
        fd.append("je_naslovna", String(slike.length === 0));
        const novaSlika = await uploadSlika(fd);
        if (novaSlika) setSlike((prev) => [...prev, novaSlika]);
      }
    });

    e.target.value = "";
  };

  const handleSubmit = (fd: FormData) => {
    // Dodaj sve vrijednosti iz state-a u FormData
    fd.append("id", oglasId);
    fd.append("is_new", oglas?.id ? "false" : "true");
    fd.append("naslov", fields.naslov);
    fd.append("opis", fields.opis);
    fd.append("tip", fields.tip);
    fd.append("namjena", fields.namjena);
    fd.append("grad", fields.grad);
    fd.append("kvart", fields.kvart);
    fd.append("ulica", fields.ulica);
    fd.append("povrsina", fields.povrsina);
    fd.append("broj_soba", fields.broj_soba);
    fd.append("cijena", fields.cijena);
    fd.append("cijena_po_m2", fields.cijena_po_m2);
    fd.append("sprat", fields.sprat);
    fd.append("ukupno_spratova", fields.ukupno_spratova);
    fd.append("status_objekta", fields.status_objekta);
    if (fields.aktivan) fd.append("aktivan", "on");
    if (fields.istaknuto) fd.append("istaknuto", "on");
    startTransition(() => sacuvajOglas(fd));
  };

  return (
    <div>
      {/* Tabovi */}
      <div className="flex gap-1 mb-8 border-b border-border/50">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            className={`px-5 py-2.5 text-sm font-medium transition-colors relative ${
              tab === i
                ? "text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t}
            {tab === i && (
              <span className="absolute bottom-0 left-0 right-0 h-px bg-accent" />
            )}
            {i === 4 && slike.length > 0 && (
              <span className="ml-1.5 text-xs bg-accent text-accent-foreground rounded-full px-1.5 py-0.5">
                {slike.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Slike tab ── */}
      {tab === 4 && (
        <div>
          <div
            className="border-2 border-dashed border-border rounded-2xl p-10 text-center mb-6 hover:border-accent/40 transition-colors cursor-pointer"
            onClick={() => fileRef.current?.click()}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleUpload}
            />
            {uploadPending ? (
              <Loader2 className="h-8 w-8 mx-auto mb-3 text-accent animate-spin" />
            ) : (
              <Upload className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
            )}
            <p className="text-sm text-muted-foreground">
              {uploadPending
                ? "Uploading..."
                : "Klikni ili prevuci slike ovdje"}
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              PNG, JPG, WEBP
            </p>
          </div>

          {slike.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {slike.map((s) => (
                <SlikaKartica key={s.id} s={s} oglasId={oglasId} />
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground py-4">
              Nema uploadovanih slika.
            </p>
          )}
        </div>
      )}

      {/* ── Glavna forma ── */}
      {tab !== 4 && (
        <form action={handleSubmit}>
          {/* ── Osnovno ── */}
          <div className={tab === 0 ? "block" : "hidden"}>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Naslov oglasa *</label>
                <input
                  name="naslov"
                  required
                  placeholder="npr. Dvosoban stan u centru Podgorice"
                  className={inputCls}
                  value={fields.naslov}
                  onChange={set("naslov")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Tip nekretnine *</label>
                  <select
                    name="tip"
                    required
                    className={inputCls}
                    value={fields.tip}
                    onChange={set("tip")}
                  >
                    <option value="">Odaberi tip</option>
                    <option value="stan">Stan</option>
                    <option value="kuca">Kuća</option>
                    <option value="vikendica">Vikendica</option>
                    <option value="poslovni_prostor">Poslovni prostor</option>
                    <option value="zemljiste">Zemljište</option>
                    <option value="vila">Vila</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Namjena *</label>
                  <select
                    name="namjena"
                    required
                    className={inputCls}
                    value={fields.namjena}
                    onChange={set("namjena")}
                  >
                    <option value="">Odaberi namjenu</option>
                    <option value="prodaja">Prodaja</option>
                    <option value="izdavanje">Izdavanje</option>
                    <option value="novogradnja">Novogradnja</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelCls}>Opis nekretnine</label>
                <textarea
                  name="opis"
                  rows={6}
                  placeholder="Detaljniji opis nekretnine..."
                  className={inputCls + " resize-none"}
                  value={fields.opis}
                  onChange={set("opis")}
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="aktivan"
                    className="w-4 h-4 accent-accent"
                    checked={fields.aktivan}
                    onChange={setCheck("aktivan")}
                  />
                  <span className="text-sm text-foreground">Aktivan oglas</span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    name="istaknuto"
                    className="w-4 h-4 accent-accent"
                    checked={fields.istaknuto}
                    onChange={setCheck("istaknuto")}
                  />
                  <span className="text-sm text-foreground">
                    Istaknuti oglas
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* ── Lokacija ── */}
          <div className={tab === 1 ? "block" : "hidden"}>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Grad *</label>
                <input
                  name="grad"
                  required
                  placeholder="npr. Podgorica"
                  className={inputCls}
                  value={fields.grad}
                  onChange={set("grad")}
                />
              </div>
              <div>
                <label className={labelCls}>Kvart / Naselje</label>
                <input
                  name="kvart"
                  placeholder="npr. Stari grad"
                  className={inputCls}
                  value={fields.kvart}
                  onChange={set("kvart")}
                />
              </div>
              <div>
                <label className={labelCls}>Ulica</label>
                <input
                  name="ulica"
                  placeholder="npr. Bulevar Sv. Petra Cetinjskog"
                  className={inputCls}
                  value={fields.ulica}
                  onChange={set("ulica")}
                />
              </div>
            </div>
          </div>

          {/* ── Detalji ── */}
          <div className={tab === 2 ? "block" : "hidden"}>
            <div className="grid gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Površina (m²)</label>
                  <input
                    type="number"
                    name="povrsina"
                    placeholder="npr. 65"
                    step="0.01"
                    className={inputCls}
                    value={fields.povrsina}
                    onChange={set("povrsina")}
                  />
                </div>
                <div>
                  <label className={labelCls}>Broj soba</label>
                  <select
                    name="broj_soba"
                    className={inputCls}
                    value={fields.broj_soba}
                    onChange={set("broj_soba")}
                  >
                    <option value="">Odaberi</option>
                    <option value="garsonjera">Garsonjera</option>
                    <option value="jednosoban">Jednosoban</option>
                    <option value="dvosoban">Dvosoban</option>
                    <option value="trosoban">Trosoban</option>
                    <option value="cetvorosoban">Četvorosoban</option>
                    <option value="petosoban+">Petosoban i više</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Sprat</label>
                  <input
                    type="number"
                    name="sprat"
                    placeholder="npr. 3"
                    className={inputCls}
                    value={fields.sprat}
                    onChange={set("sprat")}
                  />
                </div>
                <div>
                  <label className={labelCls}>Ukupno spratova</label>
                  <input
                    type="number"
                    name="ukupno_spratova"
                    placeholder="npr. 5"
                    className={inputCls}
                    value={fields.ukupno_spratova}
                    onChange={set("ukupno_spratova")}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Status objekta</label>
                <select
                  name="status_objekta"
                  className={inputCls}
                  value={fields.status_objekta}
                  onChange={set("status_objekta")}
                >
                  <option value="">Odaberi status</option>
                  <option value="novogradnja">Novogradnja</option>
                  <option value="starogradnja">Starogradnja</option>
                  <option value="renovirano">Renovirano</option>
                </select>
              </div>
            </div>
          </div>

          {/* ── Cijena ── */}
          <div className={tab === 3 ? "block" : "hidden"}>
            <div className="grid gap-5">
              <div>
                <label className={labelCls}>Ukupna cijena (€)</label>
                <input
                  type="number"
                  name="cijena"
                  placeholder="npr. 150000"
                  step="0.01"
                  className={inputCls}
                  value={fields.cijena}
                  onChange={set("cijena")}
                />
              </div>
              <div>
                <label className={labelCls}>Cijena po m² (€)</label>
                <input
                  type="number"
                  name="cijena_po_m2"
                  placeholder="npr. 2300"
                  step="0.01"
                  className={inputCls}
                  value={fields.cijena_po_m2}
                  onChange={set("cijena_po_m2")}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-50"
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {oglas?.id ? "Sačuvaj izmjene" : "Kreiraj oglas"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
