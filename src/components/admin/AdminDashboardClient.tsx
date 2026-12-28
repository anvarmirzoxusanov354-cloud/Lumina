"use client";

import { useState } from "react";
import { Package, Plus, Trash2, Users } from "lucide-react";

type ProductRow = {
  id: string;
  name: string;
  brand: string;
  category: string;
  basePrice: number;
  fallbackImage: string;
};

type UserOrder = {
  id: string;
  status: string;
  totalAmount: number;
  createdAt: string;
  items: { id: string; quantity: number; productName?: string }[];
};

type UserRow = {
  id: string;
  name: string | null;
  email: string;
  role: string;
  orders: UserOrder[];
};

const CATEGORIES = [
  { value: "SMARTPHONE", label: "Smartfon" },
  { value: "LAPTOP_APPLE", label: "Apple Noutbuk" },
  { value: "LAPTOP_WINDOWS", label: "Windows Noutbuk" },
  { value: "SMARTWATCH", label: "Smartwatch" },
  { value: "EARBUDS", label: "Quloqchin" },
];

export default function AdminDashboardClient({
  initialProducts,
  initialUsers,
}: {
  initialProducts: ProductRow[];
  initialUsers: UserRow[];
}) {
  const [tab, setTab] = useState<"products" | "users">("products");
  const [products, setProducts] = useState<ProductRow[]>(initialProducts);
  const [users, setUsers] = useState<UserRow[]>(initialUsers);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("SMARTPHONE");
  const [basePrice, setBasePrice] = useState("");
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleAddProduct(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (!name.trim() || !brand.trim() || !basePrice) {
      setMessage({ type: "err", text: "Barcha maydonlarni to‘ldiring." });
      return;
    }

    setAdding(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          brand: brand.trim(),
          category,
          basePrice: Number(basePrice),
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
      setMessage({ type: "ok", text: `"${data.product.name}" muvaffaqiyatli qo‘shildi!` });
    } catch {
      setMessage({ type: "err", text: "Server bilan aloqa uzildi." });
    } finally {
      setAdding(false);
    }
  }

  async function handleEditPrice(product: ProductRow) {
    const input = window.prompt(`${product.name} uchun yangi narx ($):`, String(product.basePrice));
    if (!input) return;
    const price = Number(input);
    if (!Number.isFinite(price) || price <= 0) return;

    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ basePrice: Math.round(price) }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, basePrice: Math.round(price) } : p))
      );
    }
  }

  async function handleEditImage(product: ProductRow) {
    const input = window.prompt(
      `${product.name} uchun rasm havolasi (URL):`,
      product.fallbackImage
    );
    if (!input) return;

    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fallbackImage: input.trim() }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, fallbackImage: input.trim() } : p))
      );
    }
  }

  async function handleDeleteProduct(id: string, title: string) {
    if (!window.confirm(`"${title}" mahsulotini o‘chirasizmi?`)) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  }

  async function handleDeleteUser(user: UserRow) {
    if (user.role === "ADMIN") return;
    if (!window.confirm(`${user.email} foydalanuvchisini o‘chirasizmi?`)) return;
    const res = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id }),
    });
    if (res.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
    }
  }

  return (
    <div className="space-y-6">
      {/* Tab tugmalari */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition ${
            tab === "products"
              ? "ruby-btn border-[#d4af37]/60 text-white"
              : "border-[#d4af37]/30 bg-rose-950/35 text-rose-100/80 hover:border-[#fff2a6]/60"
          }`}
        >
          <Package className="h-4 w-4 text-[#fff2a6]" /> Mahsulotlar ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("users")}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold transition ${
            tab === "users"
              ? "ruby-btn border-[#d4af37]/60 text-white"
              : "border-[#d4af37]/30 bg-rose-950/35 text-rose-100/80 hover:border-[#fff2a6]/60"
          }`}
        >
          <Users className="h-4 w-4 text-[#d4af37]" /> Foydalanuvchilar ({users.length})
        </button>
      </div>

      {tab === "products" ? (
        <>
          {/* Yangi mahsulot qo'shish formasi */}
          <form
            onSubmit={handleAddProduct}
            className="ruby-card grid grid-cols-1 gap-3 rounded-2xl p-5 md:grid-cols-5"
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mahsulot nomi"
              className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/80 px-3.5 py-2.5 text-sm text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/70"
            />
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Brend"
              className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/80 px-3.5 py-2.5 text-sm text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/70"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/95 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#fff2a6]/70"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              value={basePrice}
              onChange={(e) => setBasePrice(e.target.value)}
              placeholder="Narxi ($)"
              className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/80 px-3.5 py-2.5 text-sm text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/70"
            />
            <button
              type="submit"
              disabled={adding}
              className="ruby-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d4af37]/60 px-4 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60"
            >
              <Plus className="h-4 w-4 text-[#fff2a6]" />
              {adding ? "Qo‘shilmoqda..." : "Qo‘shish"}
            </button>
          </form>

          {message && (
            <div
              className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                message.type === "ok"
                  ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                  : "border-rose-400/40 bg-rose-500/15 text-rose-200"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Mahsulotlar jadvali */}
          <div className="ruby-card overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#d4af37]/25 text-xs text-[#f5dfa3]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Nomi</th>
                  <th className="px-5 py-3.5 font-semibold">Brend</th>
                  <th className="px-5 py-3.5 font-semibold">Narxi</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-500/15">
                {products.map((p) => (
                  <tr key={p.id} className="transition hover:bg-rose-950/30">
                    <td className="px-5 py-3.5 font-medium text-white">{p.name}</td>
                    <td className="px-5 py-3.5 text-rose-100/70">{p.brand}</td>
                    <td className="px-5 py-3.5 font-bold text-[#f5dfa3]">
                      ${p.basePrice.toLocaleString()}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditImage(p)}
                          className="rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-1 text-xs font-medium text-[#fff2a6] transition hover:bg-[#d4af37]/20"
                        >
                          Rasm
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEditPrice(p)}
                          className="rounded-lg border border-rose-400/35 bg-rose-950/50 px-2.5 py-1 text-xs font-medium text-rose-100 transition hover:border-rose-400/70"
                        >
                          Narx
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="rounded-lg p-1.5 text-rose-400 transition hover:bg-rose-500/20 hover:text-rose-200"
                          title="O‘chirish"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {users.map((u) => (
            <div key={u.id} className="ruby-card rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {u.name || "Foydalanuvchi"}{" "}
                    <span className="ml-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-2 py-0.5 text-[10px] font-bold text-[#fff2a6]">
                      {u.role}
                    </span>
                  </p>
                  <p className="text-xs text-rose-100/65">{u.email}</p>
                </div>
                {u.role !== "ADMIN" && (
                  <button
                    type="button"
                    onClick={() => handleDeleteUser(u)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 px-3 py-1.5 text-xs text-rose-300 transition hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> O‘chirish
                  </button>
                )}
              </div>

              {u.orders.length > 0 && (
                <div className="mt-4 space-y-2 border-t border-[#d4af37]/20 pt-3">
                  {u.orders.map((o) => (
                    <div
                      key={o.id}
                      className="flex flex-wrap items-center justify-between rounded-xl border border-rose-500/15 bg-[#120407]/70 px-3.5 py-2 text-xs"
                    >
                      <span className="text-rose-100/80">
                        Buyurtma · {o.items.length} ta mahsulot ·{" "}
                        <strong className="text-[#f5dfa3]">{o.status}</strong>
                      </span>
                      <span className="font-bold text-white">
                        ${Number(o.totalAmount).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}