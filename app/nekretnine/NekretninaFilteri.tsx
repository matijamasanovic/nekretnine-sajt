"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  Check,
} from "lucide-react";

// ── Konstante ──────────────────────────────────────────────────────────────
const GRADOVI = [
  "Podgorica",
  "Budva",
  "Kotor",
  "Bar",
  "Herceg Novi",
  "Tivat",
  "Ulcinj",
  "Cetinje",
  "Nikšić",
  "Žabljak",
  "Kolašin",
];

const TIPOVI = [
  { value: "stan", label: "Stan" },
  { value: "kuca", label: "Kuća" },
  { value: "vila", label: "Vila" },
  { value: "vikendica", label: "Vikendica" },
  { value: "poslovni_prostor", label: "Poslovni prostor" },
  { value: "zemljiste", label: "Zemljište" },
];

const NAMJENE = [
  { value: "prodaja", label: "Prodaja" },
  { value: "izdavanje", label: "Izdavanje" },
  { value: "novogradnja", label: "Novogradnja" },
];

const SOBE = [
  { value: "garsonjera", label: "Garsonjera" },
  { value: "jednosoban", label: "1" },
  { value: "dvosoban", label: "2" },
  { value: "trosoban", label: "3" },
  { value: "cetvorosoban", label: "4" },
  { value: "petosoban+", label: "5+" },
];

const STATUS = [
  { value: "novogradnja", label: "Novogradnja" },
  { value: "starogradnja", label: "Starogradnja" },
  { value: "renovirano", label: "Renovirano" },
];

const CIJENA_MIN_OPTIONS = [0, 50000, 100000, 150000, 200000, 300000, 500000];
const CIJENA_MAX_OPTIONS = [
  50000, 100000, 150000, 200000, 300000, 500000, 1000000, 2000000,
];
const POVRSINA_MIN_OPTIONS = [0, 20, 30, 50, 75, 100, 150];
const POVRSINA_MAX_OPTIONS = [30, 50, 75, 100, 150, 200, 300, 500];

function formatBroj(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
  return n.toString();
}

// ── Props ──────────────────────────────────────────────────────────────────
interface ActiveParams {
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

interface Props {
  activeParams: ActiveParams;
}

// ── FilterSekcija (collapsible) ────────────────────────────────────────────
function FilterSekcija({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border/50 pb-5 mb-5 last:border-0 last:mb-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full mb-3 group"
      >
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest group-hover:text-foreground transition-colors">
          {title}
        </span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        )}
      </button>
      {open && children}
    </div>
  );
}

// ── Chip (toggle dugme) ────────────────────────────────────────────────────
function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
        active
          ? "bg-accent text-accent-foreground border-accent"
          : "bg-secondary text-muted-foreground border-border/50 hover:border-accent/40 hover:text-foreground"
      }`}
    >
      {active && <Check className="h-3 w-3" />}
      {label}
    </button>
  );
}

// ── Range select ───────────────────────────────────────────────────────────
function RangeSelect({
  labelMin,
  labelMax,
  valueMin,
  valueMax,
  optionsMin,
  optionsMax,
  onChangeMin,
  onChangeMax,
  suffix,
  format,
}: {
  labelMin: string;
  labelMax: string;
  valueMin: string;
  valueMax: string;
  optionsMin: number[];
  optionsMax: number[];
  onChangeMin: (v: string) => void;
  onChangeMax: (v: string) => void;
  suffix?: string;
  format?: (n: number) => string;
}) {
  const fmt = format ?? formatBroj;
  const selectCls =
    "w-full bg-secondary rounded-lg px-3 py-2 text-xs text-foreground outline-none appearance-none cursor-pointer border border-border/50 focus:border-accent transition-colors";

  return (
    <div className="grid grid-cols-2 gap-2">
      <div>
        <label className="block text-[10px] text-muted-foreground mb-1">
          {labelMin}
        </label>
        <select
          className={selectCls}
          value={valueMin}
          onChange={(e) => onChangeMin(e.target.value)}
        >
          <option value="">Min</option>
          {optionsMin.map((o) => (
            <option key={o} value={o.toString()}>
              {fmt(o)}
              {suffix}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-[10px] text-muted-foreground mb-1">
          {labelMax}
        </label>
        <select
          className={selectCls}
          value={valueMax}
          onChange={(e) => onChangeMax(e.target.value)}
        >
          <option value="">Max</option>
          {optionsMax.map((o) => (
            <option key={o} value={o.toString()}>
              {fmt(o)}
              {suffix}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ── Glavni komponenta ──────────────────────────────────────────────────────
export function NekretninaFilteri({ activeParams }: Props) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [filters, setFilters] = useState({
    namjena: activeParams.namjena ?? "",
    grad: activeParams.grad ?? "",
    tip: activeParams.tip ?? "",
    cijena_min: activeParams.cijena_min ?? "",
    cijena_max: activeParams.cijena_max ?? "",
    sobe: activeParams.sobe ?? "",
    status: activeParams.status ?? "",
    povrsina_min: activeParams.povrsina_min ?? "",
    povrsina_max: activeParams.povrsina_max ?? "",
    istaknuto: activeParams.istaknuto ?? "",
  });

  const aktivniFilteri = Object.values(filters).filter(Boolean).length;

  const applyFilters = useCallback(
    (f: typeof filters) => {
      const params = new URLSearchParams();
      Object.entries(f).forEach(([k, v]) => {
        if (v) params.set(k, v);
      });
      router.push(
        `/nekretnine${params.toString() ? `?${params.toString()}` : ""}`
      );
    },
    [router]
  );

  const set = (key: keyof typeof filters, value: string) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    applyFilters(updated);
  };

  const toggleChip = (key: keyof typeof filters, value: string) => {
    set(key, filters[key] === value ? "" : value);
  };

  const reset = () => {
    const empty = Object.fromEntries(
      Object.keys(filters).map((k) => [k, ""])
    ) as typeof filters;
    setFilters(empty);
    router.push("/nekretnine");
  };

  // Zatvori mobile drawer na resize
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Lock scroll kad je drawer otvoren
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const FilterSadrzaj = () => (
    <div className="flex flex-col gap-0">
      {/* Namjena */}
      <FilterSekcija title="Namjena">
        <div className="flex flex-wrap gap-2">
          {NAMJENE.map((n) => (
            <Chip
              key={n.value}
              label={n.label}
              active={filters.namjena === n.value}
              onClick={() => toggleChip("namjena", n.value)}
            />
          ))}
        </div>
      </FilterSekcija>

      {/* Grad */}
      <FilterSekcija title="Grad">
        <div className="grid grid-cols-2 gap-1.5">
          {GRADOVI.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => toggleChip("grad", g)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all text-left border ${
                filters.grad === g
                  ? "bg-accent text-accent-foreground border-accent"
                  : "text-muted-foreground border-transparent hover:border-border/50 hover:text-foreground"
              }`}
            >
              {filters.grad === g && <Check className="h-3 w-3 shrink-0" />}
              {g}
            </button>
          ))}
        </div>
      </FilterSekcija>

      {/* Tip */}
      <FilterSekcija title="Tip nekretnine">
        <div className="flex flex-wrap gap-2">
          {TIPOVI.map((t) => (
            <Chip
              key={t.value}
              label={t.label}
              active={filters.tip === t.value}
              onClick={() => toggleChip("tip", t.value)}
            />
          ))}
        </div>
      </FilterSekcija>

      {/* Cijena */}
      <FilterSekcija title="Cijena (€)">
        <RangeSelect
          labelMin="Od"
          labelMax="Do"
          valueMin={filters.cijena_min}
          valueMax={filters.cijena_max}
          optionsMin={CIJENA_MIN_OPTIONS}
          optionsMax={CIJENA_MAX_OPTIONS}
          onChangeMin={(v) => set("cijena_min", v)}
          onChangeMax={(v) => set("cijena_max", v)}
          suffix=" €"
        />
      </FilterSekcija>

      {/* Površina */}
      <FilterSekcija title="Površina (m²)" defaultOpen={false}>
        <RangeSelect
          labelMin="Od"
          labelMax="Do"
          valueMin={filters.povrsina_min}
          valueMax={filters.povrsina_max}
          optionsMin={POVRSINA_MIN_OPTIONS}
          optionsMax={POVRSINA_MAX_OPTIONS}
          onChangeMin={(v) => set("povrsina_min", v)}
          onChangeMax={(v) => set("povrsina_max", v)}
          suffix=" m²"
          format={(n) => n.toString()}
        />
      </FilterSekcija>

      {/* Broj soba */}
      <FilterSekcija title="Broj soba" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {SOBE.map((s) => (
            <Chip
              key={s.value}
              label={s.label}
              active={filters.sobe === s.value}
              onClick={() => toggleChip("sobe", s.value)}
            />
          ))}
        </div>
      </FilterSekcija>

      {/* Status */}
      <FilterSekcija title="Status objekta" defaultOpen={false}>
        <div className="flex flex-wrap gap-2">
          {STATUS.map((s) => (
            <Chip
              key={s.value}
              label={s.label}
              active={filters.status === s.value}
              onClick={() => toggleChip("status", s.value)}
            />
          ))}
        </div>
      </FilterSekcija>

      {/* Istaknuto */}
      <FilterSekcija title="Posebno" defaultOpen={false}>
        <button
          type="button"
          onClick={() => toggleChip("istaknuto", "true")}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all w-full ${
            filters.istaknuto
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-secondary text-muted-foreground border-border/50 hover:border-accent/40"
          }`}
        >
          {filters.istaknuto && <Check className="h-3 w-3" />}⭐ Samo istaknuti
          oglasi
        </button>
      </FilterSekcija>
    </div>
  );

  return (
    <>
      {/* ── Desktop: bočni panel ── */}
      <div className="hidden lg:block w-64 shrink-0">
        <div className="bg-card rounded-2xl border border-border/50 p-5 sticky top-28">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              <span className="font-serif text-base text-foreground">
                Filteri
              </span>
              {aktivniFilteri > 0 && (
                <span className="bg-accent text-accent-foreground text-[10px] font-bold rounded-full px-1.5 py-0.5">
                  {aktivniFilteri}
                </span>
              )}
            </div>
            {aktivniFilteri > 0 && (
              <button
                onClick={reset}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
              >
                <X className="h-3 w-3" />
                Resetuj
              </button>
            )}
          </div>
          <FilterSadrzaj />
        </div>
      </div>

      {/* ── Mobilni: dugme + drawer odozdo ── */}
      <div className="lg:hidden mt-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border/50 text-sm text-foreground hover:border-accent/40 transition-colors"
        >
          <SlidersHorizontal className="h-4 w-4 text-accent" />
          Filteri
          {aktivniFilteri > 0 && (
            <span className="bg-accent text-accent-foreground text-xs font-bold rounded-full px-1.5 py-0.5">
              {aktivniFilteri}
            </span>
          )}
        </button>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-primary/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 lg:hidden transition-transform duration-300 ease-out ${
          mobileOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-card rounded-t-3xl border-t border-border/50 max-h-[85vh] flex flex-col">
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-1 shrink-0">
            <div className="w-10 h-1 rounded-full bg-border" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border/50 shrink-0">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-accent" />
              <span className="font-serif text-lg text-foreground">
                Filteri
              </span>
              {aktivniFilteri > 0 && (
                <span className="bg-accent text-accent-foreground text-xs font-bold rounded-full px-1.5 py-0.5">
                  {aktivniFilteri}
                </span>
              )}
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto flex-1 px-5 py-4">
            <FilterSadrzaj />
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-border/50 flex gap-3 shrink-0">
            {aktivniFilteri > 0 && (
              <button
                onClick={reset}
                className="flex-1 py-3 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
              >
                Resetuj
              </button>
            )}
            <button
              onClick={() => setMobileOpen(false)}
              className="flex-1 py-3 rounded-full bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              Prikaži rezultate
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
