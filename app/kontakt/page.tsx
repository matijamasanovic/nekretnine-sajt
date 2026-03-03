"use client";

import { useState, useTransition } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Phone, Mail, MapPin, Clock, Send, Loader2, Check } from "lucide-react";

const KONTAKT_INFO = [
  {
    icon: Phone,
    label: "Telefon",
    value: "+382 69 123 456",
    href: "tel:+38269123456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@adriaticestates.me",
    href: "mailto:info@adriaticestates.me",
  },
  {
    icon: MapPin,
    label: "Adresa",
    value: "Bulevar Sv. Petra Cetinjskog 1, Podgorica",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    label: "Radno vrijeme",
    value: "Pon–Pet: 09:00–17:00\nSub: 09:00–13:00",
    href: null,
  },
];

const TEME = [
  "Kupovina nekretnine",
  "Izdavanje nekretnine",
  "Procjena vrijednosti",
  "Novogradnja",
  "Poslovni prostori",
  "Ostalo",
];

const inputCls =
  "w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent transition-all border border-border/50 focus:border-accent";
const labelCls =
  "block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider";

export default function KontaktPage() {
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  const [fields, setFields] = useState({
    ime: "",
    email: "",
    telefon: "",
    tema: "",
    poruka: "",
  });

  const set =
    (key: keyof typeof fields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setFields((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 1200));
      setSent(true);
    });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="relative py-20 pt-32 overflow-hidden border-b border-border/50">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-4">
              Kontakt
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-foreground leading-tight mb-4 text-balance">
              Javite nam se
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
              Naš tim je dostupan za sva pitanja — od pretrage nekretnine do
              pravnih i finansijskih savjeta.
            </p>
          </div>
        </section>

        {/* Sadržaj */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Lijeva kolona */}
            <div className="flex flex-col gap-5">
              {KONTAKT_INFO.map((item) => (
                <div
                  key={item.label}
                  className="bg-card rounded-2xl border border-border/50 p-5 flex gap-4"
                >
                  <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
                    <item.icon className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noreferrer"
                        className="text-sm text-foreground hover:text-accent transition-colors leading-relaxed whitespace-pre-line"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Mapa */}
              <div className="bg-card rounded-2xl border border-border/50 overflow-hidden aspect-[4/3] relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47228.0!2d19.2335!3d42.4415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x134defe33dbf2935%3A0xa0c48e2ef4a7ca87!2sPodgorica%2C%20Montenegro!5e0!3m2!1sen!2s!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>

            {/* Forma */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border/50 p-8">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5">
                      <Check className="h-7 w-7 text-emerald-400" />
                    </div>
                    <h2 className="font-serif text-2xl text-foreground mb-2">
                      Poruka poslana!
                    </h2>
                    <p className="text-muted-foreground max-w-sm leading-relaxed mb-8">
                      Hvala na interesovanju. Javićemo vam se u najkraćem roku,
                      obično u roku od 24 sata.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false);
                        setFields({
                          ime: "",
                          email: "",
                          telefon: "",
                          tema: "",
                          poruka: "",
                        });
                      }}
                      className="text-sm text-accent hover:text-accent/80 transition-colors"
                    >
                      Pošalji novu poruku →
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    <div>
                      <label className={labelCls}>Ime i prezime *</label>
                      <input
                        required
                        placeholder="Marko Marković"
                        className={inputCls}
                        value={fields.ime}
                        onChange={set("ime")}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="marko@example.com"
                        className={inputCls}
                        value={fields.email}
                        onChange={set("email")}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Telefon</label>
                      <input
                        type="tel"
                        placeholder="+382 69 ..."
                        className={inputCls}
                        value={fields.telefon}
                        onChange={set("telefon")}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Tema upita</label>
                      <select
                        className={inputCls}
                        value={fields.tema}
                        onChange={set("tema")}
                      >
                        <option value="">Odaberi temu</option>
                        {TEME.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelCls}>Poruka *</label>
                      <textarea
                        required
                        rows={6}
                        placeholder="Opišite šta vas zanima — vrsta nekretnine, lokacija, budžet..."
                        className={inputCls + " resize-none"}
                        value={fields.poruka}
                        onChange={set("poruka")}
                      />
                    </div>

                    <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                        Slanjem forme prihvatate našu{" "}
                        <a
                          href="/politika-privatnosti"
                          className="text-accent hover:underline"
                        >
                          politiku privatnosti
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={pending}
                        className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-full text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 shrink-0"
                      >
                        {pending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Send className="h-4 w-4" />
                        )}
                        {pending ? "Slanje..." : "Pošalji poruku"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
