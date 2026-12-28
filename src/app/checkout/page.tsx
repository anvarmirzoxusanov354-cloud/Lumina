"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, MapPin, Truck } from "lucide-react";

const MapPicker = dynamic(() => import("@/components/checkout/MapPicker"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] items-center justify-center bg-[#140408] text-xs text-rose-200/70 lg:h-[520px]">
      Xarita yuklanmoqda...
    </div>
  ),
});

const REGIONS: Record<string, { districts: string[]; eta: string }> = {
  "Toshkent shahri": {
    districts: ["Chilonzor", "Yunusobod", "Mirzo Ulug‘bek", "Shayxontohur", "Mirobod", "Yakkasaroy", "Sergeli", "Uchtepa", "Olmazor", "Yashnobod", "Bektemir", "Yangihayot"],
    eta: "24 soat (1 kun)",
  },
  "Toshkent viloyati": {
    districts: ["Nurafshon", "Chirchiq", "Olmaliq", "Angren", "Bekobod", "Qibray", "Zangiota", "Parkent", "Bo‘stonliq", "Yangiyo‘l", "Ohangaron", "O‘rta Chirchiq"],
    eta: "1–2 ish kuni",
  },
  "Namangan viloyati": {
    districts: ["Chust tumani", "Namangan shahri", "Pop", "Kosonsoy", "To‘raqo‘rg‘on", "Uychi", "Chortoq", "Mingbuloq", "Norin", "Uchqo‘rg‘on", "Yangiqo‘rg‘on"],
    eta: "1–2 ish kuni",
  },
  "Farg‘ona viloyati": {
    districts: ["Farg‘ona shahri", "Qo‘qon", "Marg‘ilon", "Quva", "Rishton", "Oltiariq", "Bag‘dod", "Buvayda", "Beshariq", "Dang‘ara", "Uchko‘prik", "Toshloq"],
    eta: "1–2 ish kuni",
  },
  "Andijon viloyati": {
    districts: ["Andijon shahri", "Asaka", "Shahrixon", "Xonobod", "Baliqchi", "Bo‘ston", "Izboskan", "Jalaquduq", "Marhamat", "Oltinko‘l", "Paxtaobod", "Xo‘jaobod"],
    eta: "1–2 ish kuni",
  },
  "Sirdaryo viloyati": {
    districts: ["Guliston shahri", "Yangiyer", "Shirin", "Boyovut", "Mirzaobod", "Oqoltin", "Sardoba", "Sayxunobod", "Xovos"],
    eta: "1–2 ish kuni",
  },
  "Jizzax viloyati": {
    districts: ["Jizzax shahri", "Zomin", "G‘allaorol", "Baxmal", "Do‘stlik", "Forish", "Mirzacho‘l", "Paxtakor", "Sharof Rashidov", "Yangiobod"],
    eta: "1–3 ish kuni",
  },
  "Samarqand viloyati": {
    districts: ["Samarqand shahri", "Kattaqo‘rg‘on", "Urgut", "Bulung‘ur", "Ishtixon", "Jomboy", "Narpay", "Nurobod", "Oqdaryo", "Pastdarg‘om", "Payariq", "Toyloq"],
    eta: "2–3 ish kuni",
  },
  "Qashqadaryo viloyati": {
    districts: ["Qarshi shahri", "Shahrisabz", "Kitob", "Chiroqchi", "Dehqonobod", "G‘uzor", "Kasbi", "Koson", "Mirishkor", "Muborak", "Nishon", "Yakkabog‘"],
    eta: "2–3 ish kuni",
  },
  "Surxondaryo viloyati": {
    districts: ["Termiz shahri", "Denov", "Sherobod", "Boysun", "Jarqo‘rg‘on", "Muzrabot", "Oltinsoy", "Qiziriq", "Qumqo‘rg‘on", "Sariosiyo", "Sho‘rchi", "Uzun"],
    eta: "2–3 ish kuni",
  },
  "Buxoro viloyati": {
    districts: ["Buxoro shahri", "Kogon", "G‘ijduvon", "Jondor", "Olot", "Peshku", "Qorako‘l", "Qorovulbozor", "Romitan", "Shofirkon", "Vobkent"],
    eta: "2–3 ish kuni",
  },
  "Navoiy viloyati": {
    districts: ["Navoiy shahri", "Zarafshon", "Karmana", "Konimex", "Navbahor", "Nurota", "Qiziltepa", "Tomdi", "Uchquduq", "Xatirchi"],
    eta: "2–3 ish kuni",
  },
  "Xorazm viloyati": {
    districts: ["Urganch shahri", "Xiva", "Bog‘ot", "Gurlan", "Hazorasp", "Qo‘shko‘pir", "Shovot", "Xonqa", "Yangiariq", "Yangibozor"],
    eta: "2–4 ish kuni",
  },
  "Qoraqalpog‘iston Respublikasi": {
    districts: ["Nukus shahri", "Amudaryo", "Beruniy", "Chimboy", "Ellikqal‘a", "Kegeyli", "Mo‘ynoq", "Qonliko‘l", "Qo‘ng‘irot", "Shumanay", "Taxiatosh", "To‘rtko‘l", "Xo‘jayli"],
    eta: "2–4 ish kuni",
  },
};

const UZ_MONTHS = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr",
];

function getMonthRange(months: number) {
  const start = new Date();
  start.setMonth(start.getMonth() + 1);
  const end = new Date(start);
  end.setMonth(end.getMonth() + months - 1);
  return `${UZ_MONTHS[start.getMonth()]} ${start.getFullYear()} — ${UZ_MONTHS[end.getMonth()]} ${end.getFullYear()}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const [region, setRegion] = useState("Namangan viloyati");
  const [district, setDistrict] = useState("Chust tumani");
  const [detail, setDetail] = useState("");
  const [mapAddress, setMapAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("CASH");
  const [months, setMonths] = useState(6);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const eta = REGIONS[region].eta;

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const chosenAddress = mapAddress
      ? `Xarita: ${mapAddress}`
      : `${region}, ${district}${detail ? `, ${detail}` : ""}`;

    const fullAddress = `${chosenAddress} | Yetkazish: ${eta} | To‘lov: ${
      payment === "INSTALLMENT"
        ? `Muddatli (${months} oy: ${getMonthRange(months)})`
        : payment
    }`;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: fullAddress, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Xatolik yuz berdi");
      } else {
        setDone(true);
        setTimeout(() => router.push("/account"), 2200);
      }
    } catch {
      setError("Server bilan bog‘lanib bo‘lmadi");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-transparent px-4 py-12 text-rose-50">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-1.5 text-xs text-rose-200/80 transition hover:text-[#fff2a6]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#d4af37]" /> Savatga qaytish
        </Link>

        {done ? (
          <div className="ruby-card rounded-3xl p-14 text-center">
            <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-400" />
            <h1 className="text-2xl font-semibold">Buyurtmangiz qabul qilindi!</h1>
            <p className="mt-2 text-sm text-rose-100/75">
              Taxminiy yetkazib berish: <strong className="text-[#f5dfa3]">{eta}</strong>. Kabinetga o‘tkazilmoqda...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Chap: Forma */}
            <form
              onSubmit={handleOrder}
              className="ruby-card space-y-4 rounded-3xl p-8"
            >
              <h1 className="text-2xl font-semibold">Buyurtmani rasmiylashtirish</h1>

              <input
                type="tel"
                required
                placeholder="+998 90 123 45 67"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#d4af37]/30 bg-[#140408]/85 px-4 py-3 text-sm text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/80"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <select
                  value={region}
                  onChange={(e) => {
                    const r = e.target.value;
                    setRegion(r);
                    setDistrict(REGIONS[r].districts[0]);
                  }}
                  className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/95 px-3 py-3 text-sm text-white outline-none focus:border-[#fff2a6]/80"
                >
                  {Object.keys(REGIONS).map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>

                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="rounded-xl border border-[#d4af37]/30 bg-[#140408]/95 px-3 py-3 text-sm text-white outline-none focus:border-[#fff2a6]/80"
                >
                  {REGIONS[region].districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#d4af37]/35 bg-[#d4af37]/10 px-3.5 py-2.5 text-xs text-[#fff2a6]">
                <Truck className="h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>
                  Taxminiy yetkazib berish: <strong>{eta}</strong>
                </span>
              </div>

              {mapAddress && (
                <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
                  <strong>Xaritadan tanlangan:</strong> {mapAddress}
                </div>
              )}

              <input
                type="text"
                placeholder="Ko‘cha, uy raqami (ixtiyoriy)"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                className="w-full rounded-xl border border-[#d4af37]/30 bg-[#140408]/85 px-4 py-3 text-sm text-white placeholder-rose-200/40 outline-none focus:border-[#fff2a6]/80"
              />

              <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                {[
                  { id: "CASH", label: "Naqd / Kuryer" },
                  { id: "PAYME", label: "Payme" },
                  { id: "CLICK", label: "Click" },
                  { id: "INSTALLMENT", label: "Muddatli to‘lov" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayment(m.id)}
                    className={`rounded-xl border py-2.5 font-medium transition ${
                      payment === m.id
                        ? "ruby-btn border-[#d4af37]/70 text-white"
                        : "border-[#d4af37]/25 bg-[#140408]/60 text-rose-100/75 hover:border-[#d4af37]/50"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {payment === "INSTALLMENT" && (
                <div className="space-y-3 rounded-2xl border border-[#d4af37]/35 bg-[#d4af37]/10 p-4 text-xs">
                  <div className="flex gap-2">
                    {[3, 6, 12].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`flex-1 rounded-lg py-1.5 font-semibold transition ${
                          months === m
                            ? "ruby-btn border border-[#d4af37]/60 text-white"
                            : "bg-[#140408]/60 text-rose-100/80"
                        }`}
                      >
                        {m} oy
                      </button>
                    ))}
                  </div>
                  <p className="flex items-center gap-1.5 text-[#fff2a6]">
                    <Calendar className="h-3.5 w-3.5 text-[#d4af37]" />
                    To‘lov muddati: <strong>{getMonthRange(months)}</strong>
                  </p>
                </div>
              )}

              {error && (
                <p className="rounded-lg bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="ruby-btn w-full rounded-xl border border-[#d4af37]/60 py-3 text-sm font-semibold text-white transition hover:border-[#fff2a6]/90 disabled:opacity-50"
              >
                {loading ? "Yuborilmoqda..." : "Buyurtmani tasdiqlash"}
              </button>
            </form>

            {/* O'ng: Bosiladigan jonli xarita */}
            <div className="ruby-card overflow-hidden rounded-3xl">
              <div className="flex items-center gap-2 border-b border-[#d4af37]/25 px-5 py-3 text-xs text-[#f5dfa3]">
                <MapPin className="h-4 w-4 text-[#d4af37]" />
                Xaritadagi istalgan joyni bosing — avtomatik belgilanadi!
              </div>
              <MapPicker onSelect={(addr) => setMapAddress(addr)} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}