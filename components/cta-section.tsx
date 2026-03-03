import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-accent text-sm font-medium tracking-wider uppercase">
            Počnite
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl text-foreground mt-3 text-balance">
            Vaš vodič za kupovinu nekretnina u Crnoj Gori
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Snalaženje na novom tržištu nekretnina može biti izazovno. Naš
            sveobuhvatni vodič obuhvata sve — od zakonskih procedura do tržišnih
            trendova — pomažući vam da donesete informisane odluke.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-7 py-3.5 rounded-full font-medium text-sm hover:bg-accent/90 transition-colors"
            >
              Preuzmite besplatan vodič
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Zakažite konsultacije
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
