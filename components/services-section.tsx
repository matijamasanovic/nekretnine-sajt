import { Search, TrendingUp, Handshake, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Pretraga nekretnina",
    description:
      "Recite nam svoje zahtjeve, a naš tim će pripremiti personalizovanu selekciju nekretnina koje odgovaraju vašim potrebama.",
    cta: "Započnite pretragu",
  },
  {
    icon: TrendingUp,
    title: "Investiciono savjetovanje",
    description:
      "Dobijte stručne smjernice o najboljim prilikama za ulaganje u nekretnine na rastućem tržištu Crne Gore.",
    cta: "Saznajte više",
  },
  {
    icon: Handshake,
    title: "Prodaja ili izdavanje",
    description:
      "Oglasite svoju nekretninu kod nas i iskoristite profesionalni marketing, fotografiju i široku mrežu kupaca.",
    cta: "Oglasite nekretninu",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Naše usluge
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl text-foreground mt-3 text-balance">
            Fokusirani na vas
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Bilo da kupujete, prodajete ili investirate, naš iskusni tim je tu
            da vas vodi kroz svaki korak procesa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <service.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                {service.cta}
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
