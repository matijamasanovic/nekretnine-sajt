import { Shield, FileCheck, Scale, Eye } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verifikovane nekretnine",
    description:
      "Svaka nekretnina je lično provjerena od strane našeg tima kako bi se osigurala tačnost i legalnost.",
  },
  {
    icon: FileCheck,
    title: "Pravna podrška",
    description:
      "Potpuna pravna podrška kroz svaki korak procesa kupovine ili izdavanja.",
  },
  {
    icon: Scale,
    title: "Fer cijene",
    description:
      "Transparentne cijene bez skrivenih troškova. Realne tržišne procjene za sve nekretnine.",
  },
  {
    icon: Eye,
    title: "Potpuna transparentnost",
    description:
      "Dostupna kompletna istorija nekretnine, dokumentacija i izvještaji o inspekciji.",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Zašto odabrati nas
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl text-primary-foreground mt-3 text-balance">
            Sigurno, transparentno i profesionalno
          </h2>
          <p className="mt-4 text-primary-foreground/60 leading-relaxed">
            Vjerujemo u izgradnju dugoročnih odnosa zasnovanih na povjerenju.
            Naša posvećenost transparentnosti izdvaja nas na tržištu nekretnina
            u Crnoj Gori.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-medium text-primary-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-primary-foreground/50 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
