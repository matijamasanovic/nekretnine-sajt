"use client";

import { useState } from "react";
import { Search, MapPin, Home, Building2, Key } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const tabs = [
  { id: "prodaja", label: "Kupovina", icon: Home },
  { id: "izdavanje", label: "Izdavanje", icon: Key },
  { id: "novogradnja", label: "Novogradnja", icon: Building2 },
] as const;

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

const CIJENE = [
  { value: "", label: "Bilo koja cijena" },
  { value: "0-100000", label: "Do 100.000 €" },
  { value: "100000-250000", label: "100k – 250k €" },
  { value: "250000-500000", label: "250k – 500k €" },
  { value: "500000-99999999", label: "500k+ €" },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState<string>("prodaja");
  const [grad, setGrad] = useState("");
  const [tip, setTip] = useState("");
  const [cijena, setCijena] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set("namjena", activeTab);
    if (grad) params.set("grad", grad);
    if (tip) params.set("tip", tip);
    if (cijena) {
      const [min, max] = cijena.split("-");
      params.set("cijena_min", min);
      params.set("cijena_max", max);
    }
    router.push(`/nekretnine?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[85vh] flex items-end pb-10 pt-28 sm:pb-16">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-montenegro.jpg"
          alt="Prelijepa jadranska obala u Crnoj Gori"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-primary/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Tekst */}
        <div className="max-w-3xl mb-8">
          <p className="text-accent text-xs sm:text-sm font-medium tracking-wider uppercase mb-3">
            Nekretnine u Crnoj Gori
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-primary-foreground leading-tight text-balance">
            Pronađite svoj dom iz snova na jadranskoj obali
          </h1>
          <p className="mt-3 text-primary-foreground/70 text-base sm:text-lg max-w-xl leading-relaxed hidden sm:block">
            Otkrijte vrhunske stanove, vile i novogradnju na najljepšim
            lokacijama širom Crne Gore.
          </p>
        </div>

        {/* Search box */}
        <div className="bg-card rounded-2xl shadow-2xl shadow-primary/20 p-2 max-w-4xl">
          {/* Tabovi */}
          <div className="flex gap-1 mb-2 px-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex-1 sm:flex-none justify-center sm:justify-start ${
                  activeTab === tab.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Inputi */}
          <div className="flex flex-col sm:flex-row gap-2 p-1">
            {/* Grad */}
            <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-secondary">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <select
                value={grad}
                onChange={(e) => setGrad(e.target.value)}
                className="bg-transparent w-full text-sm text-foreground outline-none cursor-pointer appearance-none"
              >
                <option value="">Svi gradovi</option>
                {GRADOVI.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              {/* Tip */}
              <select
                value={tip}
                onChange={(e) => setTip(e.target.value)}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-3 rounded-xl bg-secondary text-sm text-foreground outline-none appearance-none cursor-pointer sm:min-w-[130px]"
              >
                <option value="">Svi tipovi</option>
                {TIPOVI.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>

              {/* Cijena */}
              <select
                value={cijena}
                onChange={(e) => setCijena(e.target.value)}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-3 rounded-xl bg-secondary text-sm text-foreground outline-none appearance-none cursor-pointer sm:min-w-[140px]"
              >
                {CIJENE.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Dugme */}
            <button
              onClick={handleSearch}
              className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-xl font-medium text-sm hover:bg-accent/90 transition-colors shrink-0 w-full sm:w-auto"
            >
              <Search className="h-4 w-4" />
              <span>Pretraga</span>
            </button>
          </div>
        </div>

        {/* Statistike */}
        <div className="flex items-center gap-4 sm:gap-6 mt-5 sm:mt-6 flex-wrap">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl font-bold text-primary-foreground">
              50+
            </span>
            <span className="text-xs sm:text-sm text-primary-foreground/60">
              Nekretnina
            </span>
          </div>
          <div className="w-px h-5 sm:h-6 bg-primary-foreground/20" />
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl font-bold text-primary-foreground">
              10+
            </span>
            <span className="text-xs sm:text-sm text-primary-foreground/60">
              Gradova
            </span>
          </div>
          <div className="w-px h-5 sm:h-6 bg-primary-foreground/20" />
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-xl sm:text-2xl font-bold text-primary-foreground">
              98%
            </span>
            <span className="text-xs sm:text-sm text-primary-foreground/60">
              Zadovoljnih klijenata
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
