"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    brand: string;
    basePrice: number;
    slug: string;
    fallbackImage?: string;
  };
};

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMsg, setPromoMsg] = useState("");

  async function loadCart() {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        setItems(Array.isArray(data.items) ? data.items : []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function updateQuantity(itemId: string, newQty: number) {
    if (newQty < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity: newQty } : i))
    );
    await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity: newQty }),
    });
  }

  async function removeItem(itemId: string) {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
    await fetch("/api/cart", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId }),
    });
  }

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (code === "OBSIDIAN10") {
      setPromoApplied(true);
      setPromoMsg("OBSIDIAN10 qo‘llandi — 1 ta mahsulotga 10% chegirma!");
    } else {
      setPromoApplied(false);
      setPromoMsg("Noto‘g‘ri promo-kod.");
    }
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.basePrice * item.quantity,
    0
  );
  const discount =
    promoApplied && items.length > 0
      ? Math.round(items[0].product.basePrice * 0.1)
      : 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <main className="min-h-screen bg-transparent px-6 py-12 text-rose-50">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/catalog"
          className="mb-6 inline-flex items-center gap-2 text-sm text-rose-200/80 transition hover:text-[#fff2a6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#d4af37]" /> Katalogga qaytish
        </Link>

        <h1 className="mb-8 flex items-center gap-3 text-3xl font-bold">
          <ShoppingCart className="h-7 w-7 text-[#d4af37]" /> Savat
        </h1>

        {loading ? (
          <div className="ruby-card rounded-2xl p-10 text-center text-sm text-rose-200/70">
            Yuklanmoqda...
          </div>
        ) : items.length === 0 ? (
          <div className="ruby-card space-y-4 rounded-2xl p-12 text-center">
            <p className="text-rose-100/75">Savatingiz hozircha bo‘sh.</p>
            <Link
              href="/catalog"
              className="ruby-btn inline-flex items-center gap-2 rounded-full border border-[#d4af37]/60 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Katalogga o‘tish
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
            {/* Mahsulotlar */}
            <div className="space-y-4 lg:col-span-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="ruby-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#d4af37]">
                      {item.product.brand}
                    </span>
                    <h2 className="mt-0.5 text-base font-semibold">
                      {item.product.name}
                    </h2>
                    <p className="mt-1 text-sm font-bold text-white">
                      ${item.product.basePrice.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#140408]/80 px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded-full p-1 text-rose-100 transition hover:bg-rose-900/50 hover:text-[#fff2a6]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-sm font-semibold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded-full p-1 text-rose-100 transition hover:bg-rose-900/50 hover:text-[#fff2a6]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg p-2 text-rose-400 transition hover:bg-rose-500/20 hover:text-rose-200"
                      title="O‘chirish"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Buyurtma xulosasi */}
            <div className="ruby-card space-y-5 rounded-2xl p-6">
              <h2 className="text-lg font-semibold">Buyurtma xulosasi</h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo-kod"
                  className="flex-1 rounded-xl border border-[#d4af37]/35 bg-[#140408]/85 px-3 py-2 text-xs text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/80"
                />
                <button
                  type="button"
                  onClick={applyPromo}
                  className="rounded-xl border border-[#d4af37]/50 bg-[#d4af37]/15 px-3.5 py-2 text-xs font-semibold text-[#fff2a6] transition hover:bg-[#d4af37]/25"
                >
                  Qo‘llash
                </button>
              </div>

              {promoMsg && (
                <p
                  className={`text-xs ${
                    promoApplied ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {promoMsg}
                </p>
              )}

              <div className="space-y-2.5 border-t border-[#d4af37]/20 pt-4 text-sm">
                <div className="flex justify-between text-rose-100/75">
                  <span>Jami</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-300">
                    <span>Chegirma (1 ta mahsulot)</span>
                    <span>-${discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 text-base font-bold">
                  <span className="text-white">To‘lov</span>
                  <span className="text-[#f5dfa3]">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="ruby-btn inline-flex w-full items-center justify-center rounded-xl border border-[#d4af37]/60 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#fff2a6]/90"
              >
                Rasmiylashtirish →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}