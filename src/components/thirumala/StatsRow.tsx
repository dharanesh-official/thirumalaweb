"use client";

import { Reveal } from "@/components/motion/Reveal";
import { AnimatedStat } from "./AnimatedStat";

const stats = [
  { value: "500+", label: "Happy Clients", valueClass: "text-brand-accent" },
  { value: "10,000+", label: "Tons/Year", valueClass: "text-brand-accent" },
  { value: "99%", label: "On-Time", valueClass: "text-black" },
  { value: "100+", label: "Machines", valueClass: "text-brand-accent" },
];

export function StatsRow() {
  return (
    <div className="mx-auto max-w-[1240px] px-6 py-10 md:pt-16">
      <Reveal className="relative overflow-hidden rounded-[40px] bg-gradient-to-b from-[#FFD4B2] to-white p-8 shadow-[0_20px_60px_rgba(255,107,31,0.08)] border border-orange-100">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-orange-100">
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center space-y-3 pb-8 md:pb-0">
            <div className="text-[#FF6B1F]">
                <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 24c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" strokeLinecap="round" />
                    <path d="M42 24c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" strokeLinecap="round" />
                    <path d="M8 48c0-8.837 7.163-16 16-16s16 7.163 16 16v4H8v-4z" strokeLinecap="round" />
                    <path d="M32 44a8 8 0 0116-8 8 8 0 018 8v4" strokeLinecap="round" />
                    <path d="M12 12l2 2-2 2M52 12l-2 2 2 2" strokeLinecap="round" strokeWidth="2"/>
                </svg>
            </div>
            <div className="text-center">
              <span className="block font-montserrat text-4xl font-[900] text-[#FF6B1F] md:text-5xl">500+</span>
              <span className="font-montserrat text-sm font-semibold text-[#8C8C8C]">Happy Clients</span>
            </div>
          </div>
          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center space-y-3 py-8 md:py-0 md:px-8">
            <div className="text-[#FF6B1F]">
                <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 44h40l4 8h-48l4-8z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 28l-4-8h40l-4 8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 28a12 12 0 0012 12h16a12 12 0 0012-12v-4H12v4z" strokeLinecap="round" />
                    <path d="M24 12V8m16 4V8" strokeLinecap="round" />
                </svg>
            </div>
            <div className="text-center">
              <span className="block font-montserrat text-4xl font-[900] text-[#FF6B1F] md:text-5xl">10,000+</span>
              <span className="font-montserrat text-sm font-semibold text-[#8C8C8C]">Tons/Year</span>
            </div>
          </div>
          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center space-y-3 pt-8 md:pt-0">
            <div className="text-[#FF6B1F]">
                <svg className="h-16 w-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M24 8h16a4 4 0 014 4v32a4 4 0 01-4 4H24a4 4 0 01-4-4V12a4 4 0 014-4z" strokeLinecap="round" />
                    <path d="M32 48v8m-4-2h8" strokeLinecap="round" strokeWidth="2" />
                    <path d="M10 24h10m34 0h10" strokeLinecap="round" strokeWidth="2" />
                    <path d="M28 20h8v8h-8v-8z" strokeLinecap="round" />
                </svg>
            </div>
            <div className="text-center">
              <span className="block font-montserrat text-4xl font-[900] text-[#FF6B1F] md:text-5xl">100+</span>
              <span className="font-montserrat text-sm font-semibold text-[#8C8C8C]">Machines</span>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
