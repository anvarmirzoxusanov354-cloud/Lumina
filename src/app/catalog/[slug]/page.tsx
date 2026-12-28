import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/components/catalog/AddToCartButton";

export const instant = false;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { variants: true },
  });

  if (!product) notFound();

  const monthly12 = Math.round(product.basePrice / 12);

  return (
    <main className="min-h-screen bg-transparent px-6 py-12 text-rose-50">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/catalog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-rose-200/80 transition hover:text-[#fff2a6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#d4af37]" /> Katalogga qaytish
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
          {/* Mahsulot rasmi */}
          <div className="ruby-card overflow-hidden rounded-3xl p-2">
            <img
              src={product.fallbackImage}
              alt={product.name}
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>

          {/* Mahsulot ma'lumotlari */}
          <div className="space-y-6">
            <div>
              <span className="inline-block rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 px-3 py-1 text-xs font-semibold text-[#fff2a6]">
                {product.brand}
                {product.os ? ` · ${product.os}` : ""}
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-rose-100/75">
                {product.description}
              </p>
            </div>

            {/* Narx */}
            <div className="ruby-card rounded-2xl p-6">
              <div className="text-3xl font-bold text-[#f5dfa3]">
                ${product.basePrice.toLocaleString()}
              </div>
              <p className="mt-1.5 text-xs text-rose-200/75">
                Muddatli to‘lov:{" "}
                <span className="font-semibold text-[#fff2a6]">
                  12 oyga oyiga ${monthly12.toLocaleString()} dan
                </span>
              </p>
            </div>

            {/* Ranglar */}
            {product.variants.length > 0 && (
              <div>
                <p className="mb-2.5 text-xs font-medium text-rose-200/75">
                  Mavjud ranglar:
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <span
                      key={v.id}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-rose-950/40 px-3.5 py-1.5 text-xs text-rose-50"
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/40"
                        style={{ backgroundColor: v.colorHex }}
                      />
                      {v.colorName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Savatga qo'shish */}
            <AddToCartButton productId={product.id} />

            {/* Texnik ma'lumot */}
            <div className="ruby-card divide-y divide-[#d4af37]/20 rounded-2xl text-xs">
              {product.os && (
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-rose-200/65">OS</span>
                  <span className="font-semibold text-white">{product.os}</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                <span className="text-rose-200/65">Konfiguratsiya</span>
                <span className="text-right font-semibold text-white">
                  {product.description}
                </span>
              </div>
            </div>

            {/* Kafolat va yetkazish */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-rose-100/75">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#d4af37]" /> 1 yil rasmiy kafolat
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#d4af37]" /> O‘zbekiston bo‘ylab yetkazib berish
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}