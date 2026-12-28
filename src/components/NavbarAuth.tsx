"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";

type AuthUser = { id: string; name: string | null; email: string; role: string } | null;

export default function NavbarAuth() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user ?? null))
      .catch(() => setUser(null));
  }, []);

  async function logout() {
    await fetch("/api/auth/me", { method: "DELETE" });
    setUser(null);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3">
      {user ? (
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 sm:inline-flex">
            <User className="h-3.5 w-3.5" /> {user.name || user.email.split("@")[0]}
          </span>
          <button
            onClick={logout}
            title="Chiqish"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-red-500/40 hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <Link
          href="/login"
          className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium transition hover:bg-white/20"
        >
          Kirish
        </Link>
      )}
    </div>
  );
}