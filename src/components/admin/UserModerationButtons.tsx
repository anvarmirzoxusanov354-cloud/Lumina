"use client";

import { useState } from "react";

export default function UserModerationButtons({
  userId,
  initialBlocked,
}: {
  userId: string;
  initialBlocked: boolean;
}) {
  const [isBlocked, setIsBlocked] = useState(initialBlocked);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function toggleBlock() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isBlocked: !isBlocked }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Xatolik yuz berdi");
        return;
      }
      setIsBlocked(data.user.isBlocked);
      setMsg(
        data.user.isBlocked
          ? "Foydalanuvchi bloklandi va sessiyasi bekor qilindi."
          : "Foydalanuvchi blokdan chiqarildi."
      );
    } catch {
      setMsg("Server bilan aloqa uzildi");
    } finally {
      setBusy(false);
    }
  }

  async function forceLogout() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "force_logout" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Xatolik yuz berdi");
        return;
      }
      setMsg("Foydalanuvchi sessiyasi tugatildi (saytdan chiqarildi).");
    } catch {
      setMsg("Server bilan aloqa uzildi");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={toggleBlock}
          className={`rounded-lg border px-4 py-2 text-xs font-semibold transition disabled:opacity-50 ${
            isBlocked
              ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
              : "border-rose-400/50 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30"
          }`}
        >
          {isBlocked ? "Blokdan chiqarish" : "Foydalanuvchini bloklash"}
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={forceLogout}
          className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 disabled:opacity-50"
        >
          Saytdan chiqarib yuborish
        </button>
      </div>
      {msg && <p className="text-xs text-amber-200/90">{msg}</p>}
    </div>
  );
}