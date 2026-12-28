"use client";

import { useMemo } from "react";

const LIGHTS = [
  { left: "4%", top: "24px", delay: "0s" },
  { left: "11%", top: "38px", delay: "0.7s" },
  { left: "18%", top: "44px", delay: "1.4s" },
  { left: "26%", top: "36px", delay: "0.3s" },
  { left: "34%", top: "22px", delay: "1.1s" },
  { left: "43%", top: "14px", delay: "0.5s" },
  { left: "57%", top: "14px", delay: "1.2s" },
  { left: "66%", top: "22px", delay: "0.2s" },
  { left: "74%", top: "36px", delay: "1.5s" },
  { left: "82%", top: "44px", delay: "0.8s" },
  { left: "89%", top: "38px", delay: "0.4s" },
  { left: "96%", top: "24px", delay: "1.0s" },
];

const PINE_CLASS =
  "pointer-events-none absolute hidden h-36 w-36 select-none object-contain object-left-top opacity-90 sm:block md:h-48 md:w-48 [filter:drop-shadow(0_0_18px_rgba(212,175,55,0.26))_drop-shadow(0_0_36px_rgba(15,46,31,0.6))]";

export default function NewYearSnow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        size: 2 + (i % 4),
        duration: 11 + (i % 9) * 1.4,
        delay: -(i * 0.9),
        blur: i % 3 === 0 ? "blur(1px)" : "none",
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* 4 ta burchakdagi qorli #0f2e1f archa shoxlari + nozik nur */}
      <img src="/images/pine-corner.png" alt="" className={`${PINE_CLASS} left-0 top-0`} />
      <img src="/images/pine-corner.png" alt="" className={`${PINE_CLASS} right-0 top-0 -scale-x-100`} />
      <img src="/images/pine-corner.png" alt="" className={`${PINE_CLASS} bottom-0 left-0 -scale-y-100`} />
      <img src="/images/pine-corner.png" alt="" className={`${PINE_CLASS} bottom-0 right-0 -scale-x-100 -scale-y-100`} />

      {/* Tepada nozik Dark Ruby girlyanda chiroqlari */}
      <svg
        className="absolute left-0 top-0 h-16 w-full opacity-55"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,14 Q210,72 480,10 Q720,-4 960,46 Q1090,68 1200,14"
          fill="none"
          stroke="rgba(255, 200, 200, 0.28)"
          strokeWidth="1.5"
        />
      </svg>

      {LIGHTS.map((light, idx) => (
        <span
          key={idx}
          className="absolute h-2.5 w-2.5 rounded-full bg-rose-200"
          style={{
            left: light.left,
            top: light.top,
            boxShadow:
              "0 0 12px 4px rgba(251, 113, 133, 0.85), 0 0 26px 8px rgba(225, 29, 72, 0.55)",
            animation: `twinkle ${2.8 + (idx % 3) * 0.6}s ease-in-out ${light.delay} infinite`,
          }}
        />
      ))}

      {/* Mayin qor parchalari */}
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="absolute -top-4 rounded-full bg-rose-50/85"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            filter: flake.blur,
            boxShadow: "0 0 6px rgba(255, 228, 230, 0.65)",
            animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}