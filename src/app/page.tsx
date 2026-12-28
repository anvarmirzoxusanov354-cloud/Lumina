"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Headphones,
  Laptop,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Watch,
} from "lucide-react";
import RubyNavbar from "@/components/home/RubyNavbar";
import HomeSections, {
  NewYearCountdown,
  SlideIn,
} from "@/components/home/HomeSections";

const HeroShowcase = dynamic(() => import("@/components/three/HeroShowcase"), {
  ssr: false,
  loading: () => (
    <div className="ruby-card flex h-[440px] w-full items-center justify-center rounded-3xl text-sm text-rose-200/70 sm:h-[520px]">
      3D sahna yuklanmoqda...
    </div>
  ),
});

const CATEGORIES = [
  { name: "Smartfonlar", href: "/catalog?category=SMARTPHONE", icon: Smartphone },
  {
    name: "Apple & Windows Noutbuklar",
    href: "/catalog?category=LAPTOP_APPLE",
    icon: Laptop,
  },
  { name: "Smartwatch", href: "/catalog?category=SMARTWATCH", icon: Watch },
  {
    name: "Simsiz quloqchinlar",
    href: "/catalog?category=EARBUDS",
    icon: Headphones,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent pt-16 text-rose-50">
      <RubyNavbar />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-2 lg:py-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/15 px-3.5 py-1 text-xs font-medium text-rose-200 shadow-[0_0_20px_rgba(225,29,72,0.22)]">
            <Sparkles className="h-3.5 w-3.5 text-rose-300" />
            Dark Ruby Edition · Celebrate 2027
          </span>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            Kelajak texnikasini{" "}
            <span className="bg-gradient-to-r from-rose-300 via-rose-400 to-red-400 bg-clip-text text-transparent">
              360° da
            </span>{" "}
            ko‘ring.
          </h1>

          <p className="max-w-lg text-base text-rose-100/70 sm:text-lg">
            Smartfonlar, smartwatch, Windows va Apple noutbuklari hamda simsiz
            quloqchinlarni sotib olishdan oldin aylantirib, rangini real vaqtda
            sinab ko‘ring.
          </p>

          <NewYearCountdown />

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/catalog"
              className="ruby-btn inline-flex items-center gap-2 rounded-full border border-rose-400/50 px-6 py-3 text-sm font-semibold text-white transition"
            >
              Katalogga o‘tish <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-950/40 px-6 py-3 text-sm font-medium text-rose-100 backdrop-blur-md transition hover:border-rose-400/50 hover:bg-rose-900/50"
            >
              <ShoppingCart className="h-4 w-4 text-rose-300" /> Savatga o‘tish
            </Link>
          </div>
        </motion.div>

        {/* 3D model + Dark Ruby glow */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(225,29,72,0.34)_0%,rgba(159,18,57,0.16)_45%,transparent_72%)] blur-2xl"
          />
          <div className="relative z-10">
            <HeroShowcase />
          </div>
        </motion.div>
      </section>

      {/* Kategoriyalar */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => (
            <SlideIn
              key={cat.name}
              from={idx % 2 === 0 ? "left" : "right"}
              delay={idx * 0.06}
            >
              <Link
                href={cat.href}
                className="ruby-card group flex h-full flex-col rounded-2xl p-6 transition hover:border-rose-400/50 hover:shadow-[0_14px_40px_-10px_rgba(225,29,72,0.42)]"
              >
                <cat.icon className="mb-4 h-7 w-7 text-rose-400 transition group-hover:scale-110" />
                <h2 className="text-base font-medium text-white">{cat.name}</h2>
                <p className="mt-1 text-xs text-rose-100/60">
                  3D ko‘rinishda ko‘rish →
                </p>
              </Link>
            </SlideIn>
          ))}
        </div>
      </section>

      {/* Qo'shimcha Dark Ruby bo'limlari */}
      <HomeSections />
    </main>
  );
}