import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#d4af37]/35 bg-[linear-gradient(180deg,rgba(28,6,12,0.78)_0%,rgba(12,2,5,0.96)_100%)] text-rose-100/75 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* 1. Brend */}
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <span>
              OBSIDIAN<span className="gold-text">3D</span>
            </span>
          </Link>
          <p className="max-w-xs text-xs leading-relaxed text-rose-100/60">
            Interaktiv 3D elektronika do‘koni — smartfon, noutbuk, smartwatch va simsiz quloqchinlarni 360° da ko‘rib tanlang.
          </p>
        </div>

        {/* 2. Kategoriyalar */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#f5dfa3]">
            Kategoriyalar
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/catalog?category=SMARTPHONE" className="transition hover:text-[#fff2a6]">
                Smartfonlar
              </Link>
            </li>
            <li>
              <Link href="/catalog?category=LAPTOP_APPLE" className="transition hover:text-[#fff2a6]">
                Apple Noutbuklar
              </Link>
            </li>
            <li>
              <Link href="/catalog?category=LAPTOP_WINDOWS" className="transition hover:text-[#fff2a6]">
                Windows Noutbuklar
              </Link>
            </li>
            <li>
              <Link href="/catalog?category=SMARTWATCH" className="transition hover:text-[#fff2a6]">
                Smartwatch
              </Link>
            </li>
            <li>
              <Link href="/catalog?category=EARBUDS" className="transition hover:text-[#fff2a6]">
                Simsiz quloqchinlar
              </Link>
            </li>
          </ul>
        </div>

        {/* 3. Hisob */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#f5dfa3]">Hisob</h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/login" className="transition hover:text-[#fff2a6]">
                Kirish / Ro‘yxatdan o‘tish
              </Link>
            </li>
            <li>
              <Link href="/forgot-password" className="transition hover:text-[#fff2a6]">
                Parolni tiklash
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="transition hover:text-[#fff2a6]">
                To‘liq katalog
              </Link>
            </li>
            <li>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 font-medium text-[#d4af37] transition hover:text-[#fff2a6]"
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Admin panel
              </Link>
            </li>
          </ul>
        </div>

        {/* 4. Aloqa va Kafolat */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-[#f5dfa3]">
            Aloqa va Kafolat
          </h3>
          <ul className="space-y-2 text-xs text-rose-100/65">
            <li>Rasmiy 1 yil kafolat</li>
            <li>O‘zbekiston bo‘ylab yetkazib berish</li>
            <li>
              <a
                href="mailto:support@obsidian3d.uz"
                className="text-[#f5dfa3]/90 transition hover:text-[#fff2a6]"
              >
                support@obsidian3d.uz
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#d4af37]/20 py-5 text-center text-xs text-rose-200/50">
        © 2026 OBSIDIAN 3D Store. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}