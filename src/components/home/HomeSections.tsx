"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Clock,
  CreditCard,
  Gift,
  Laptop,
  ShieldCheck,
  Smartphone,
  Truck,
  Watch,
} from "lucide-react";

/* Ikki chetdan sekin va silliq suzib chiqish animatsiyasi */
export function SlideIn({
  children,
  from = "left",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  from?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const initialX = from === "left" ? -64 : from === "right" ? 64 : 0;
  const initialY = from === "up" ? 36 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 1.15,
        delay: delay * 1.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Yangi yil 2027 teskari sanog'i */
export function NewYearCountdown() {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00+05:00").getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const items = [
    { label: "Kun", value: timeLeft.d },
    { label: "Soat", value: timeLeft.h },
    { label: "Daqiqa", value: timeLeft.m },
    { label: "Soniya", value: timeLeft.s },
  ];

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <div
          key={item.label}
          className="ruby-card flex min-w-[64px] flex-col items-center rounded-xl px-3 py-2"
        >
          <span className="text-lg font-bold tabular-nums text-white">
            {String(item.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-wider text-rose-200/70">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

const BRANDS = [
  "APPLE",
  "SAMSUNG",
  "ASUS",
  "LENOVO",
  "XIAOMI",
  "SONY",
  "DELL",
  "NOTHING",
  "JBL",
  "HP",
];

const BENEFITS = [
  {
    icon: Truck,
    title: "14 ta viloyatga yetkazish",
    desc: "Xaritada belgilagan manzilingizgacha tezkor kuryer xizmati.",
  },
  {
    icon: CreditCard,
    title: "3 / 6 / 12 oy bo‘lib to‘lash",
    desc: "Hujjatlarsiz, qulay oylik to‘lov rejalari.",
  },
  {
    icon: Clock,
    title: "2 soat ichida bekor qilish",
    desc: "Buyurtmani 2 soat ichida kabinetdan darhol bekor qilish mumkin.",
  },
  {
    icon: ShieldCheck,
    title: "Rasmiy kafolat",
    desc: "Barcha texnikalar original va tekshirilgan kafolat bilan.",
  },
];

const GIFTS = [
  {
    icon: Smartphone,
    title: "Flagman smartfonlar",
    desc: "Eng yangi kamerali va quvvatli 2027 flagmanlari.",
    href: "/catalog?category=SMARTPHONE",
  },
  {
    icon: Laptop,
    title: "Ish va o‘qish uchun",
    desc: "Yengil Apple va kuchli Windows noutbuk to‘plamlari.",
    href: "/catalog?category=LAPTOP_APPLE",
  },
  {
    icon: Watch,
    title: "Sport va musiqa",
    desc: "Smartwatch va simsiz quloqchinlar sovg‘abop narxda.",
    href: "/catalog?category=SMARTWATCH",
  },
];

const FAQS = [
  {
    q: "Yetkazib berish qancha vaqt oladi?",
    a: "O‘zbekistonning barcha 14 ta viloyati va tumanlariga buyurtma berilgan kundan boshlab hududga qarab 1–3 kun ichida yetkazib beriladi.",
  },
  {
    q: "Buyurtmani bekor qilsa bo‘ladimi?",
    a: "Ha! Buyurtma berilganidan so‘ng 2 soat ichida shaxsiy kabinetdan bir tugma bilan bekor qilishingiz mumkin.",
  },
  {
    q: "OBSIDIAN10 promo-kodi qanday ishlaydi?",
    a: "Savatda OBSIDIAN10 kodini kiritsangiz, 1 dona mahsulot narxidan 10% chegirma avtomatik hisoblanadi.",
  },
];

export default function HomeSections() {
  const [price, setPrice] = useState(1200);
  const [months, setMonths] = useState<3 | 6 | 12>(12);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const monthly = Math.round(price / months);

  return (
    <div className="space-y-20 py-14">
   {/* 1. Brendlar lenti (metallik tillarang, 100% uzluksiz) */}
      <section className="overflow-hidden border-y border-[#d4af37]/40 bg-[#1a050a]/70 py-5 shadow-[0_0_24px_rgba(212,175,55,0.12)]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="gold-text flex shrink-0 items-center gap-12 pr-12 whitespace-nowrap text-sm font-bold tracking-[0.28em]"
            >
              {[...BRANDS, ...BRANDS].map((brand, i) => (
                <span key={`${copy}-${i}`}>{brand}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 2. Afzalliklar qatori */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SlideIn
                key={item.title}
                from={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 0.06}
              >
                <div className="ruby-card h-full rounded-2xl p-5 transition hover:border-rose-400/50">
                  <Icon className="mb-3 h-6 w-6 text-rose-400" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-rose-100/65">
                    {item.desc}
                  </p>
                </div>
              </SlideIn>
            );
          })}
        </div>
      </section>

      {/* 3. Tezkor bo'lib to'lash kalkulyatori */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="ruby-card grid grid-cols-1 gap-8 rounded-3xl p-8 md:grid-cols-2 md:items-center">
          <SlideIn from="left">
            <span className="inline-block rounded-full border border-rose-400/30 bg-rose-500/15 px-3 py-1 text-xs font-medium text-rose-300">
              Qulay to‘lov
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Bo‘lib to‘lash kalkulyatori
            </h2>
            <p className="mt-2 text-sm text-rose-100/70">
              O‘zingizga mos narx va muddatni tanlang — oylik to‘lovni darhol hisoblab beramiz.
            </p>
          </SlideIn>

          <SlideIn from="right" className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-rose-100/70">Mahsulot narxi</span>
                <span className="font-bold text-white">${price.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={200}
                max={4000}
                step={50}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="flex gap-2">
              {([3, 6, 12] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
                    months === m
                      ? "ruby-btn border-rose-400/60 text-white"
                      : "border-rose-500/20 bg-rose-950/40 text-rose-100/80 hover:border-rose-400/40"
                  }`}
                >
                  {m} oy
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-rose-500/25 bg-[#120407]/70 px-5 py-4">
              <span className="text-xs text-rose-200/70">Oylik to‘lov:</span>
              <span className="text-2xl font-bold text-[#f5dfa3]">
                ${monthly.toLocaleString()} / oy
              </span>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* 4. 2027 Sovg'a g'oyalari */}
      <section className="mx-auto max-w-7xl px-6">
        <SlideIn from="left" className="mb-8 flex items-center gap-2">
          <Gift className="h-6 w-6 text-rose-400" />
          <h2 className="text-2xl font-bold">2027 Sovg‘a g‘oyalari</h2>
        </SlideIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {GIFTS.map((gift, idx) => {
            const Icon = gift.icon;
            return (
              <SlideIn
                key={gift.title}
                from={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                delay={idx * 0.08}
              >
                <Link
                  href={gift.href}
                  className="ruby-card group flex h-full flex-col justify-between rounded-2xl p-6 transition hover:border-rose-400/50 hover:shadow-[0_14px_40px_-10px_rgba(225,29,72,0.45)]"
                >
                  <div>
                    <Icon className="mb-4 h-7 w-7 text-rose-400 transition group-hover:scale-110" />
                    <h3 className="text-lg font-semibold">{gift.title}</h3>
                    <p className="mt-2 text-xs text-rose-100/65">{gift.desc}</p>
                  </div>
                  <span className="mt-5 inline-block text-xs font-semibold text-rose-300 group-hover:text-rose-200">
                    Ko‘rish →
                  </span>
                </Link>
              </SlideIn>
            );
          })}
        </div>
      </section>

      {/* 5. Qisqa FAQ */}
      <section className="mx-auto max-w-3xl px-6">
        <SlideIn from="up" className="mb-6 text-center">
          <h2 className="text-2xl font-bold">Ko‘p beriladigan savollar</h2>
        </SlideIn>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <SlideIn key={faq.q} from={idx % 2 === 0 ? "left" : "right"}>
                <div className="ruby-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-rose-300 transition ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-rose-500/15 px-5 py-3 text-xs leading-relaxed text-rose-100/75">
                      {faq.a}
                    </div>
                  )}
                </div>
              </SlideIn>
            );
          })}
        </div>
      </section>
    </div>
  );
}