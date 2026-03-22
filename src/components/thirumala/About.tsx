"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-frame px-6 py-20 md:px-[88px] md:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left Content Column */}
        <div className="space-y-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5ED] px-4 py-1.5 border border-orange-100">
               <span className="h-2 w-2 rounded-full bg-[#FF6B1F]" />
               <span className="font-montserrat text-[13px] font-bold text-[#8C8C8C]">About Thirumala</span>
            </div>
            <h2 className="mt-8 font-montserrat text-[2.5rem] font-[900] leading-[1.2] text-[#1A1A1A] md:text-[3.2rem]">
              Your Reliable OEM <br /> Manufacturing Partner
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 font-montserrat text-base font-medium leading-[1.7] text-[#555555]">
            <p>
              Thirumala Engineering Works is a complete OEM manufacturing company built to serve
              industries that require precision, scale, and consistency. We specialize in delivering
              high-quality forged and machined components for engineering brands, manufacturers, and
              industrial enterprises.
            </p>
            <p>
              With a fully equipped in-house infrastructure of forging units, machining facilities,
              and quality control systems, we offer end-to-end manufacturing under one roof reducing
              dependency, lead time, and operational risk for our clients.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="flex pt-4">
            <Link
              href="#quote"
              className="inline-flex min-h-[60px] items-center justify-center rounded-[20px] bg-gradient-to-r from-[#FF9848] to-[#FF6B1F] px-10 font-montserrat text-lg font-bold text-white shadow-[0_10px_30px_rgba(255,107,31,0.25)] transition hover:scale-[1.03] hover:shadow-[0_15px_40px_rgba(255,107,31,0.35)]"
            >
              Know Us More...
            </Link>
          </Reveal>
        </div>

        {/* Right Visual Column */}
        <div className="relative">
          <Reveal delay={0.3}>
            <div className="relative aspect-[16/14] w-full overflow-hidden rounded-[48px] shadow-2xl">
              <Image
                src="/figma/forging-about.png"
                alt="Thirumala Manufacturing Video"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Play Button Overlay (Optional since user mentioned video) */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                 <div className="h-20 w-20 rounded-full bg-[#FF6B1F]/90 flex items-center justify-center text-white backdrop-blur-sm cursor-pointer hover:scale-110 transition shadow-xl">
                    <svg className="ml-1 h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                 </div>
              </div>
            </div>
          </Reveal>

          {/* Floating Badges */}
          
          {/* Employee Badge */}
          <motion.div 
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute left-[-30px] top-[15%] hidden flex-row items-center gap-4 rounded-3xl border border-white/40 bg-white/90 p-5 shadow-2xl backdrop-blur-md lg:flex"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B1F]">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100-8 4 4 0 000 8z" />
                </svg>
            </div>
            <div>
                <p className="font-montserrat text-lg font-black text-[#1A1A1A]">25,000+</p>
                <p className="font-montserrat text-[11px] font-bold text-[#8C8C8C]">Employees</p>
            </div>
          </motion.div>

          {/* Location Badge */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute bottom-[-32px] right-2 flex flex-row items-center gap-4 rounded-3xl border border-white/40 bg-white/90 p-5 shadow-2xl backdrop-blur-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-[#FF6B1F]">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            </div>
            <div>
                <p className="font-montserrat text-lg font-black text-[#1A1A1A]">15+</p>
                <p className="font-montserrat text-[11px] font-bold text-[#8C8C8C]">Locations</p>
            </div>
          </motion.div>

          {/* Experience Badge (The Gold Medallion) */}
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="absolute right-[-48px] top-[-10px] hidden h-40 w-40 drop-shadow-2xl lg:block xl:right-[-64px]"
          >
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#FFD700] to-[#FEE101] border-4 border-[#B8860B] shadow-inner">
                <div className="flex flex-col items-center text-center text-[#5C4033]">
                    <span className="font-montserrat text-[10px] font-black uppercase tracking-tighter">Experience</span>
                    <span className="font-montserrat text-5xl font-[1000] leading-none">16</span>
                    <span className="font-montserrat text-[10px] font-black uppercase tracking-widest">YEARS</span>
                    <span className="mt-1 font-montserrat text-[9px] font-bold">EXPERIENCE</span>
                </div>
                {/* Ribbon details could be added with SVG or simple divs */}
                <div className="absolute -bottom-6 flex gap-1">
                    <div className="h-10 w-4 bg-[#8B0000] rounded-b-sm" />
                    <div className="h-10 w-4 bg-[#8B0000] rounded-b-sm" />
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
