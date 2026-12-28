"use client";

import Link from "next/link";
import { useState } from "react";

type Category =
  | "SMARTPHONE"
  | "LAPTOP_APPLE"
  | "LAPTOP_WINDOWS"
  | "SMARTWATCH"
  | "EARBUDS";

export interface AdminProduct {
  id: string;
  name: string;
  brand: string;
  category: Category;
  basePrice: number;
  fallbackImage: string;
}

export interface AdminUserOrder {
  id: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  items: { id?: string; quantity: number; product?: { name: string } }[];
}

export interface AdminUser {
  id: string;
  name: string | null;
  email: string;
  role: string;
  orders: AdminUserOrder[];
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "SMARTPHONE", label: "Smartfon" },
  { value: "LAPTOP_APPLE", label: "Apple Noutbuk" },
  { value: "LAPTOP_WINDOWS", label: "Windows Noutbuk" },
  { value: "SMARTWATCH", label: "Smart-soat" },
  { value: "EARBUDS", label: "Quloqchin" },
];

export default function AdminDashboardClient({
  initialProducts,
  initialUsers = [],
}: {
  initialProducts: AdminProduct[];
  initialUsers?: AdminUser[];
}) {
  const [tab, setTab] = useState<"products" | "users">("products");
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<Category>("SMARTPHONE");
  const [basePrice, setBasePrice] = useState("");
  const [fallbackImage, setFallbackImage] = useState("");
  const [imageDrafts, setImageDrafts] = useState<Record<string, string>>({});

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          category,
          basePrice: Number(basePrice),
          fallbackImage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Xatolik yuz berdi" });
        return;
      }
      setProducts((prev) => [data.product, ...prev]);
      setName("");
      setBrand("");
      setBasePrice("");
      setFallbackImage("");
      setMessage({ type: "ok", text: "Mahsulot muvaffaqiyatli qo‘shildi!" });
    } catch {
      setMessage({ type: "err", text: "Server bilan aloqa uzildi" });
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateImage(id: string, url: string) {
    setMessage(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fallbackImage: url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "Rasmni yangilab bo‘lmadi" });
        return;
      }
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, fallbackImage: data.product.fallbackImage } : p))
      );
      setImageDrafts((prev) => ({ ...prev, [id]: data.product.fallbackImage }));
      setMessage({
        type: "ok",
        text: url ? "Rasm yangilandi!" : "Rasm o‘chirildi!",
      });
    } catch {
      setMessage({ type: "err", text: "Server xatosi yuz berdi" });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm("Rostdan ham bu mahsulotni o‘chirmoqchimisiz?")) return;
    setMessage(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "err", text: data.error || "O‘chirishda xatolik" });
        return;
      }
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setMessage({ type: "ok", text: "Mahsulot o‘chirildi!" });
    } catch {
      setMessage({ type: "err", text: "Server xatosi yuz berdi" });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "products"
              ? "ruby-btn text-white"
              : "border border-amber-500/30 bg-[#1a0509]/80 text-[#f5dfa3]"
          }`}
        >
          Mahsulotlar ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("users")}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            tab === "users"
              ? "ruby-btn text-white"
              : "border border-amber-500/30 bg-[#1a0509]/80 text-[#f5dfa3]"
          }`}
        >
          Foydalanuvchilar ({initialUsers.length})
        </button>
      </div>

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            message.type === "ok"
              ? "border-emerald-500/40 bg-emerald-950/50 text-emerald-200"
              : "border-rose-500/40 bg-rose-950/50 text-rose-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {tab === "products" ? (
        <>
          <form onSubmit={handleAddProduct} className="ruby-card rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#f5dfa3]">Yangi mahsulot qo‘shish</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <input
                required
                placeholder="Mahsulot nomi"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-2 text-sm text-[#fdf2f4]"
              />
              <input
                required
                placeholder="Brend (masalan: Apple)"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-2 text-sm text-[#fdf2f4]"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-2 text-sm text-[#fdf2f4]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                required
                type="number"
                min="1"
                placeholder="Narxi (so‘m)"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                className="rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-2 text-sm text-[#fdf2f4]"
              />
              <input
                placeholder="Rasm URL (ixtiyoriy)"
                value={fallbackImage}
                onChange={(e) => setFallbackImage(e.target.value)}
                className="rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-2 text-sm text-[#fdf2f4] md:col-span-2"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="ruby-btn rounded-lg px-5 py-2 text-sm font-semibold disabled:opacity-50"
            >
              {loading ? "Qo‘shilmoqda..." : "+ Mahsulot qo‘shish"}
            </button>
          </form>

          <div className="ruby-card rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#f5dfa3]">
              Mahsulotlar ({products.length})
            </h2>
            <div className="space-y-4">
              {products.map((p) => {
                const draft = imageDrafts[p.id] ?? p.fallbackImage;
                const isBusy = busyId === p.id;
                return (
                  <div
                    key={p.id}
                    className="flex flex-col gap-4 rounded-xl border border-amber-500/20 bg-[#160408]/80 p-4 md:flex-row md:items-center"
                  >
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-amber-500/20 bg-black/40">
                      {p.fallbackImage ? (
                        <img
                          src={p.fallbackImage}
                          alt={p.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[10px] text-amber-200/50">
                          Rasm yo‘q
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div>
                        <div className="truncate font-semibold text-[#f5dfa3]">
                          {p.brand} {p.name}
                        </div>
                        <div className="text-xs text-[#fdf2f4]/70">
                          {p.category} · {p.basePrice.toLocaleString("ru-RU")} so‘m
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <input
                          placeholder="Yangi rasm URL..."
                          value={draft}
                          onChange={(e) =>
                            setImageDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          className="min-w-[220px] flex-1 rounded-lg border border-amber-500/30 bg-[#1a0509] px-3 py-1.5 text-xs text-[#fdf2f4]"
                        />
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleUpdateImage(p.id, draft)}
                          className="rounded-lg border border-amber-400/50 bg-amber-500/20 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/30 disabled:opacity-50"
                        >
                          Rasmni saqlash
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || !p.fallbackImage}
                          onClick={() => handleUpdateImage(p.id, "")}
                          className="rounded-lg border border-rose-400/40 bg-rose-500/15 px-3 py-1.5 text-xs text-rose-200 hover:bg-rose-500/25 disabled:opacity-40"
                        >
                          Rasmni o‘chirish
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDeleteProduct(p.id)}
                      className="rounded-lg border border-red-500/50 bg-red-900/40 px-3 py-2 text-xs font-semibold text-red-200 hover:bg-red-800/60 disabled:opacity-50"
                    >
                      O‘chirish
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="ruby-card rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-[#f5dfa3]">
            Foydalanuvchilar ({initialUsers.length})
          </h2>
          <div className="space-y-3">
            {initialUsers.map((u) => (
              <Link
                key={u.id}
                href={`/admin/users/${u.id}`}
                className="block rounded-xl border border-amber-500/20 bg-[#160408]/80 p-4 transition hover:border-amber-400/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#f5dfa3]">
                      {u.name || "Ismsiz foydalanuvchi"}
                    </div>
                    <div className="text-xs text-[#fdf2f4]/70">{u.email}</div>
                  </div>
                  <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs text-amber-200">
                    {u.role} · {u.orders.length} ta buyurtma →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}