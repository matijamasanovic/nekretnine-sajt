import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LayoutDashboard, Building2, PlusCircle, LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin | Nekretnine",
};

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/oglasi", label: "Oglasi", icon: Building2 },
  { href: "/admin/oglasi/novi", label: "Novi oglas", icon: PlusCircle },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="fixed top-0 left-0 h-full w-56 border-r border-border/50 bg-card flex flex-col z-40">
        <div className="px-6 py-6 border-b border-border/50">
          <p className="text-accent text-xs font-medium tracking-wider uppercase mb-1">
            Nekretnine
          </p>
          <p className="font-serif text-lg text-foreground">Admin panel</p>
          <p className="text-xs text-muted-foreground mt-1 truncate">
            {user.email}
          </p>
        </div>

        <nav className="flex-1 px-3 py-5 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="px-3 pb-5 border-t border-border/50 pt-4">
          <form action="/api/admin/logout" method="POST">
            <button
              type="submit"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-red-400 hover:bg-secondary transition-all w-full text-left"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              Odjava
            </button>
          </form>
        </div>
      </aside>

      <main className="ml-56 flex-1 p-8 min-h-screen">{children}</main>
    </div>
  );
}
