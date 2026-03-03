import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PropertySection } from "@/components/property-section";
import { TrustSection } from "@/components/trust-section";
import { ServicesSection } from "@/components/services-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      <PropertySection
        id="properties-sale"
        badge="Nekretnine na Prodaju"
        title="Najnovije Nekretnine na Tržištu"
        subtitle="Istražite naše najnovije oglase širom Crne Gore. Od primorskih stanova do planinskih kuća, pronađite savršenu nekretninu za sebe."
        namjena="prodaja"
        ctaText="Pogledajte Sve Nekretnine na Prodaju"
        limit={8}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-border" />
      </div>

      <PropertySection
        id="new-developments"
        badge="Novogradnja"
        title="Nekretnine u Izgradnji"
        subtitle="Investirajte rano u vrhunske novogradnje. Osigurajte najbolje cijene na nekretnine koje su u izgradnji širom Crne Gore."
        namjena="novogradnja"
        ctaText="Pregledajte Svaku Novogradnju"
        limit={4}
      />

      <TrustSection />

      <PropertySection
        id="properties-rent"
        badge="Nekretnine za Izdavanje"
        title="Stanovi Dostupni za Iznajmljivanje"
        subtitle="Pronađite idealan najam, bilo da tražite kratkoročni ili dugoročni boravak na Jadranskoj obali."
        namjena="izdavanje"
        ctaText="Pogledajte Sve Stanove za Iznajmljivanje"
        limit={8}
      />

      <ServicesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
