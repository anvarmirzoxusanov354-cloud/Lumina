"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export default function AnimatedCard({
  children,
  index = 0,
  className = "",
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.36),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -6,
        scale: 1.015,
        transition: { duration: 0.22, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.99 }}
      className={`ruby-card rounded-2xl transition-shadow duration-300 hover:border-rose-400/50 hover:shadow-[0_14px_40px_-10px_rgba(225,29,72,0.42)] ${className}`}
    >
      {children}
    </motion.div>
  );
}