import Link from "next/link";
import { Category, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, Search } from "lucide-react";
import AnimatedCard from "@/components/catalog/AnimatedCard";

export const instant = false;

const TABS: { label: string; value?: Category }[] = [
  { label: "Barchasi" },
  { label: "Smartfonlar", value: "SMARTPHONE" },
  { label: "Apple Noutbuk", value: "LAPTOP_APPLE" },
  { label: "Windows Noutbuk", value: "LAPTOP_WINDOWS" },
  { label: "Smartwatch", value: "SMARTWATCH" },
  { label: "Quloqchinlar", value: "EARBUDS" },
];

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const category = params.category as Category | undefined;
  const q = params.q?.trim() || "";

  const where: Prisma.ProductWhereInput = {};
  if (category && Object.values(Category).includes(category)) {
    where.category = category;
  }
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { brand: { contains: q, mode: "insensitive" } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: { variants: true },
    orderBy: [{ featured: "desc" }, { basePrice: "desc" }],
  });

  return (
    <main className="min-h-screen bg-transparent text-rose-50">
      <header className="sticky top-0 z-50 border-b border-rose-500/20 bg-[#140408]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-rose-200/80 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Bosh sahifa
          </Link>
          <span className="text-lg font-semibold tracking-tight">
            OBSIDIAN<span className="text-rose-400">3D</span> Katalog
          </span>
          <span className="text-xs text-rose-200/60">
            {products.length} ta mahsulot
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Qidiruv va Filtrlar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = category === tab.value || (!category && !tab.value);
              const href = tab.value
                ? `/catalog?category=${tab.value}`
                : "/catalog";
              return (
                <Link
                  key={tab.label}
                  href={href}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                    active
                      ? "ruby-btn border-rose-400/50 text-white"
                      : "border-rose-500/20 bg-rose-950/30 text-rose-100/80 hover:border-rose-400/40 hover:bg-rose-900/40"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>

          <form action="/catalog" className="relative w-full lg:w-72">
            {category && (
              <input type="hidden" name="category" value={category} />
            )}
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-300/60" />
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Model yoki brend qidirish..."
              className="w-full rounded-full border border-rose-500/25 bg-[#1d070c]/80 py-2 pl-10 pr-4 text-sm text-white placeholder-rose-200/40 outline-none backdrop-blur-md transition focus:border-rose-400 focus:shadow-[0_0_20px_rgba(225,29,72,0.28)]"
            />
          </form>
        </div>

        {/* Mahsulotlar ro'yxati */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, index) => (
            <AnimatedCard key={p.id} index={index}>
              <Link
                href={`/catalog/${p.slug}`}
                className="group flex h-full flex-col justify-between p-5"
              >
                <div>
                  <div className="mb-4 h-40 w-full overflow-hidden rounded-xl border border-rose-500/15 bg-[#120407]">
                    <img
                      src={p.fallbackImage}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="rounded-full border border-rose-400/25 bg-rose-500/15 px-2.5 py-0.5 font-medium text-rose-300">
                      {p.brand}
                    </span>
                    {p.os && (
                      <span className="text-rose-200/50">{p.os}</span>
                    )}
                  </div>
                  <h2 className="text-base font-semibold leading-snug text-white transition group-hover:text-rose-300">
                    {p.name}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs text-rose-100/60">
                    {p.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-rose-500/20 pt-4">
                  <span className="text-lg font-bold text-white">
                    ${p.basePrice.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.variants.map((v) => (
                      <span
                        key={v.id}
                        title={v.colorName}
                        className="h-3.5 w-3.5 rounded-full border border-rose-100/40"
                        style={{ backgroundColor: v.colorHex }}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            </AnimatedCard>
          ))}
        </div>

        {products.length === 0 && (
          <div className="ruby-card rounded-2xl py-16 text-center text-rose-200/70">
            Hech qanday mahsulot topilmadi.
          </div>
        )}
      </div>
    </main>
  );
}