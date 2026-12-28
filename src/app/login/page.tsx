"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, Lock, Mail, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const isForgot = mode === "forgot";
  const isRegister = mode === "register";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isForgot) {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || "Parolni yangilab bo‘lmadi");
          return;
        }
        setSuccess("Parol muvaffaqiyatli yangilandi! Endi tizimga kiring.");
        setNewPassword("");
        setTimeout(() => {
          setMode("login");
          setSuccess("");
        }, 1600);
        return;
      }

      const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
      const payload = isRegister ? { name, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Xatolik yuz berdi");
        return;
      }

      if (!isRegister && data.user?.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/");
      }
      router.refresh();
    } catch {
      setError("Server bilan bog‘lanib bo‘lmadi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent px-4 py-12 text-rose-50">
      <div className="ruby-card grid min-h-[640px] w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl md:grid-cols-2">
        {/* Forma paneli (forgot rejimida o'ngga o'tadi) */}
        <motion.div
          layout
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col justify-center bg-[#140408]/90 p-8 sm:p-12 ${
            isForgot ? "md:order-2" : "md:order-1"
          }`}
        >
          {isForgot ? (
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
                setSuccess("");
              }}
              className="mb-8 inline-flex w-fit items-center gap-1.5 text-xs text-rose-200/70 transition hover:text-[#fff2a6]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#d4af37]" /> Kirishga qaytish
            </button>
          ) : (
            <Link
              href="/"
              className="mb-8 inline-flex w-fit items-center gap-1.5 text-xs text-rose-200/70 transition hover:text-[#fff2a6]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#d4af37]" /> Bosh sahifaga qaytish
            </Link>
          )}

          <h1 className="text-3xl font-bold tracking-tight">
            {isForgot
              ? "Parolni yangilash"
              : isRegister
              ? "Ro‘yxatdan o‘tish"
              : "Tizimga kirish"}
          </h1>
          <p className="mt-1.5 text-xs text-rose-100/65">
            {isForgot ? (
              "Emailingiz va yangi parolingizni kiriting"
            ) : (
              <>
                <span className="gold-text font-semibold">LUMINA</span> shaxsiy kabinetingiz
              </>
            )}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {isRegister && (
              <div className="relative border-b border-[#d4af37]/35 pb-2 focus-within:border-[#fff2a6]">
                <User className="absolute left-0 top-1.5 h-4 w-4 text-[#d4af37]" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ismingiz"
                  className="w-full bg-transparent pl-7 text-sm text-white placeholder-rose-200/40 outline-none"
                />
              </div>
            )}

            <div className="relative border-b border-[#d4af37]/35 pb-2 focus-within:border-[#fff2a6]">
              <Mail className="absolute left-0 top-1.5 h-4 w-4 text-[#d4af37]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email manzil"
                className="w-full bg-transparent pl-7 text-sm text-white placeholder-rose-200/40 outline-none"
              />
            </div>

            {isForgot ? (
              <div className="relative border-b border-[#d4af37]/35 pb-2 focus-within:border-[#fff2a6]">
                <KeyRound className="absolute left-0 top-1.5 h-4 w-4 text-[#d4af37]" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Yangi parol (kamida 8 belgi)"
                  className="w-full bg-transparent pl-7 text-sm text-white placeholder-rose-200/40 outline-none"
                />
              </div>
            ) : (
              <div className="relative border-b border-[#d4af37]/35 pb-2 focus-within:border-[#fff2a6]">
                <Lock className="absolute left-0 top-1.5 h-4 w-4 text-[#d4af37]" />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Parol (kamida 8 belgi)"
                  className="w-full bg-transparent pl-7 text-sm text-white placeholder-rose-200/40 outline-none"
                />
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-rose-500/35 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs text-emerald-200">
                {success}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {mode === "login" ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setError("");
                    setSuccess("");
                  }}
                  className="text-xs text-[#f5dfa3]/85 transition hover:text-[#fff2a6]"
                >
                  Parolni unutdingizmi?
                </button>
              ) : (
                <span />
              )}

              <button
                type="submit"
                disabled={loading}
                className="ruby-btn rounded-full border border-[#d4af37]/60 px-8 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#fff2a6]/90 disabled:opacity-60"
              >
                {loading
                  ? "Kuting..."
                  : isForgot
                  ? "Yangilash"
                  : isRegister
                  ? "Yaratish"
                  : "Kirish"}
              </button>
            </div>
          </form>

          {!isForgot && (
            <button
              type="button"
              onClick={() => {
                setMode(isRegister ? "login" : "register");
                setError("");
                setSuccess("");
              }}
              className="mt-8 text-center text-xs text-rose-100/65 transition hover:text-[#fff2a6]"
            >
              {isRegister
                ? "Akkauntingiz bormi? Tizimga kirish"
                : "Akkauntingiz yo‘qmi? Ro‘yxatdan o‘tish"}
            </button>
          )}
        </motion.div>

        {/* LUMINA brend paneli (forgot rejimida chapga o'tadi) */}
        <motion.div
          layout
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex flex-col items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#3b0a18_0%,#7a1030_50%,#260610_100%)] p-10 text-center ${
            isForgot ? "md:order-1" : "md:order-2"
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d4af37]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-rose-500/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f5dfa3]/90">
              {isForgot ? "Xavfsizlik" : "Xush kelibsiz"}
            </span>

            <img
              src="/images/lumina-logo.png"
              alt="LUMINA"
              className="my-8 h-36 w-36 object-contain drop-shadow-[0_0_30px_rgba(244,63,94,0.5)]"
            />

            <span className="gold-text text-5xl font-extrabold tracking-[0.2em]">
              LUMINA
            </span>

            <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-rose-100/80">
              {isForgot
                ? "Akkauntingiz xavfsizligi uchun kuchli yangi parol o‘rnating."
                : "Kelajak texnikasini 360° da ko‘rib, eng qulay shartlarda xarid qiling."}
            </p>
          </div>

          <div className="relative z-10 mt-10 text-[10px] uppercase tracking-[0.2em] text-[#f5dfa3]/60">
            Dark Ruby Edition · 2027
          </div>
        </motion.div>
      </div>
    </main>
  );
}