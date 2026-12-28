"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingCart } from "lucide-react";

export default function AddToCartButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  async function handleAdd() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Savatga qo‘shib bo‘lmadi");
        return;
      }

      window.dispatchEvent(new Event("cart-updated"));
      setAdded(true);
      router.refresh();
      setTimeout(() => setAdded(false), 2000);
    } catch {
      setError("Server bilan aloqa uzildi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleAdd}
        disabled={loading}
        className="ruby-btn inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#d4af37]/60 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#fff2a6]/90 disabled:opacity-60"
      >
        {added ? (
          <>
            <Check className="h-4 w-4 text-[#fff2a6]" /> Savatga qo‘shildi!
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4 text-[#fff2a6]" />
            {loading ? "Qo‘shilmoqda..." : "Savatga qo‘shish"}
          </>
        )}
      </button>
      {error && <p className="text-center text-xs text-rose-300">{error}</p>}
    </div>
  );
}