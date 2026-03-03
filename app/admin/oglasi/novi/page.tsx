import { OglasForma } from "../OglasForma";

export default function NoviOglasPage() {
  return (
    <div>
      <div className="mb-10">
        <p className="text-accent text-sm font-medium tracking-wider uppercase mb-2">
          Novi oglas
        </p>
        <h1 className="font-serif text-3xl text-foreground">
          Dodaj nekretninu
        </h1>
      </div>

      <div className="bg-card rounded-2xl border border-border/50 p-8 max-w-2xl">
        <OglasForma />
      </div>
    </div>
  );
}
