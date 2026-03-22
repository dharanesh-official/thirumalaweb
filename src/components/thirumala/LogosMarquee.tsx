"use client";

import { motion } from "framer-motion";

const BrandLogos = {
  LarsenToubro: () => (
    <svg viewBox="0 0 300 60" className="h-10 md:h-14">
      <text x="0" y="45" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="32" fill="currentColor">LARSEN & TOUBRO</text>
    </svg>
  ),
  Tata: () => (
    <svg viewBox="0 0 120 40" className="h-8 md:h-12">
      <text x="0" y="32" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="34" letterSpacing="0.05em" fill="currentColor">TATA</text>
      <path d="M100 10 L115 25 L100 40" stroke="currentColor" strokeWidth="4" fill="none" />
    </svg>
  ),
  TVS: () => (
    <svg viewBox="0 0 150 50" className="h-10 md:h-14">
        <path d="M10 35 L30 15 L50 35 M25 15 L25 45 M65 15 L75 45 L85 15" stroke="currentColor" strokeWidth="6" fill="none" />
        <text x="95" y="40" fontFamily="Montserrat, sans-serif" fontWeight="900" fontStyle="italic" fontSize="38" fill="currentColor">TVS</text>
    </svg>
  ),
  Bajaj: () => (
    <svg viewBox="0 0 140 45" className="h-9 md:h-12">
        <path d="M10 10 L30 10 L35 22 L30 35 L10 35 Z" fill="currentColor" />
        <text x="45" y="36" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="36" fill="currentColor">BAJAJ</text>
    </svg>
  ),
  Bosch: () => (
    <svg viewBox="0 0 180 50" className="h-10 md:h-14">
        <circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="5" fill="none" />
        <path d="M25 10 V40 M15 25 H35" stroke="currentColor" strokeWidth="4" />
        <text x="60" y="40" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="40" fill="currentColor">BOSCH</text>
    </svg>
  ),
  AshokLeyland: () => (
    <svg viewBox="0 0 280 50" className="h-9 md:h-12">
        <text x="0" y="40" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="28" fill="currentColor">ASHOK LEYLAND</text>
    </svg>
  ),
};

const marqueeBrands = [
  BrandLogos.LarsenToubro,
  BrandLogos.Tata,
  BrandLogos.TVS,
  BrandLogos.Bajaj,
  BrandLogos.Bosch,
  BrandLogos.AshokLeyland,
];

export function LogosMarquee() {
  const doubledBrands = [...marqueeBrands, ...marqueeBrands, ...marqueeBrands];

  return (
    <div className="w-full bg-white py-14 overflow-hidden border-y border-neutral-100">
      <div className="relative flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-33.33%"],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex flex-row items-center gap-16 md:gap-32 px-16 md:px-32 transition-opacity duration-500"
        >
          {doubledBrands.map((Logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center grayscale opacity-25 hover:opacity-100 transition duration-500 cursor-pointer"
            >
              <Logo />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
