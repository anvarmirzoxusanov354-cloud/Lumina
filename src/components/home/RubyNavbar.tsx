"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShieldCheck, ShoppingCart, X } from "lucide-react";
import NavbarAuth from "@/components/NavbarAuth";

export default function RubyNavbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const role = data?.user?.role ?? data?.role;
        setIsAdmin(role === "ADMIN");
      })
      .catch(() => setIsAdmin(false));
  }, []);

  useEffect(() => {
    const loadCount = () => {
      fetch("/api/cart", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.items && Array.isArray(data.items)) {
            const total = data.items.reduce(
              (sum: number, item: { quantity?: number }) => sum + (item.quantity ?? 1),
              0
            );
            setCartCount(total);
          }
        })
        .catch(() => {});
    };

    loadCount();
    window.addEventListener("cart-updated", loadCount);
    return () => window.removeEventListener("cart-updated", loadCount);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMenuOpen(false);
    router.push(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : "/catalog");
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full border-b border-[#d4af37]/30 bg-[#140408]/90 shadow-[0_8px_30px_rgba(212,175,55,0.08)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/images/lumina-logo.png"
            alt="LUMINA"
            className="h-8 w-8 object-contain"
          />
          <span className="text-base font-bold tracking-wider text-white sm:text-lg">
            LUMINA
          </span>
          <span className="rounded-full border border-[#d4af37]/70 bg-[#d4af37]/15 px-2 py-0.5 text-[10px] font-bold text-[#fff2a6] shadow-[0_0_14px_rgba(212,175,55,0.35)]">
            2027
          </span>
        </Link>

        {/* Desktop: Katalog / Kabinet / Admin (faqat ADMIN ga) */}
        <div className="hidden items-center gap-6 text-xs font-semibold md:flex">
          <Link href="/catalog" className="text-rose-100/85 transition hover:text-[#fff2a6]">
            Katalog
          </Link>
          <Link href="/account" className="text-rose-100/85 transition hover:text-[#fff2a6]">
            Kabinet
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/45 bg-[#d4af37]/10 px-3 py-1 text-[#fff2a6] transition hover:border-[#fff2a6]/80 hover:bg-[#d4af37]/20"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#d4af37]" /> Admin
            </Link>
          )}
        </div>

        {/* Desktop: Mini qidiruv */}
        <form onSubmit={handleSearch} className="relative hidden w-56 lg:block">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#d4af37]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Model qidirish..."
            className="w-full rounded-full border border-[#d4af37]/35 bg-[#1d070c]/90 py-1.5 pl-8 pr-3 text-xs text-white placeholder-rose-200/40 outline-none transition focus:border-[#fff2a6]/80 focus:shadow-[0_0_16px_rgba(212,175,55,0.28)]"
          />
        </form>

        {/* Savat + Auth + Mobile Menu tugmasi */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-rose-950/45 px-2.5 py-1.5 text-xs font-semibold text-[#fff2a6] transition hover:border-[#fff2a6]/80 hover:bg-[#d4af37]/15 sm:px-3"
          >
            <ShoppingCart className="h-3.5 w-3.5 text-[#d4af37]" />
            <span className="hidden sm:inline">Savat</span>
            {cartCount > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-[0_0_10px_rgba(244,63,94,0.8)]">
                {cartCount}
              </span>
            )}
          </Link>

          <NavbarAuth />

          <button
            type="button"
            aria-label="Menyuni ochish"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#1d070c]/90 text-[#fff2a6] transition hover:border-[#fff2a6]/80 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile ochiladigan menyu */}
      {menuOpen && (
        <div className="space-y-3 border-t border-[#d4af37]/25 bg-[#140408]/95 px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#d4af37]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Model qidirish..."
              className="w-full rounded-full border border-[#d4af37]/35 bg-[#1d070c] py-2 pl-9 pr-3 text-xs text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/80"
            />
          </form>

          <div className="flex flex-col gap-2 text-sm font-semibold">
            <Link
              href="/catalog"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-rose-500/20 bg-rose-950/35 px-4 py-2.5 text-rose-50 transition hover:border-[#d4af37]/50 hover:text-[#fff2a6]"
            >
              Katalog
            </Link>
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-rose-500/20 bg-rose-950/35 px-4 py-2.5 text-rose-50 transition hover:border-[#d4af37]/50 hover:text-[#fff2a6]"
            >
              Kabinet
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#d4af37]/45 bg-[#d4af37]/10 px-4 py-2.5 text-[#fff2a6] transition hover:bg-[#d4af37]/20"
              >
                <ShieldCheck className="h-4 w-4 text-[#d4af37]" /> Admin panel
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}