"use client";

import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogin = () => {
    setError(null);
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError("Pogrešan email ili lozinka.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    });
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">
            Nekretnine
          </p>
          <h1 className="font-serif text-3xl text-foreground">Admin panel</h1>
          <p className="text-muted-foreground text-sm mt-2">
            Prijavi se da nastaviš
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border/50 p-8 flex flex-col gap-5">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">
              Lozinka
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              placeholder="••••••••"
              className="w-full bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-accent transition-all"
            />
          </div>

          {error && <p className="text-xs text-red-400 text-center">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={pending}
            className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-3 rounded-full font-medium text-sm hover:bg-accent/90 transition-colors disabled:opacity-50 mt-1"
          >
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            Prijavi se
          </button>
        </div>
      </div>
    </main>
  );
}
