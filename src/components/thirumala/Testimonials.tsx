"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

const quoteData = "Working with Thirumala has simplified our sourcing process. Their ability to handle forging and machining under one roof has reduced lead times and improved production consistency.";

const testimonials = [
  {
    title: "A manufacturing partner we can rely on.",
    body: quoteData,
    author: "Tata Engineering",
    role: "OEM Manufacturing Partner",
    logo: "TATA"
  },
  {
    title: "Exceptional precision and scale.",
    body: "Their forging and machining capabilities are second to none. We've seen a 20% improvement in component quality since switching to TEW.",
    author: "TVS Motor",
    role: "Industrial Partner",
    logo: "TVS"
  },
  {
    title: "Reliability across the board.",
    body: "Scale, consistency, and precision. Thirumala delivers exactly what's promised every single time. A vital part of our supply chain.",
    author: "Bajaj Auto",
    role: "Tier 1 Supplier",
    logo: "BAJAJ"
  },
  {
    title: "True OEM excellence.",
    body: "Working with a team that understands industrial engineering so deeply makes all the difference. Their end-to-end support is invaluable.",
    author: "L&T Engineering",
    role: "Strategic Partner",
    logo: "L&T"
  },
];

const BrandLogo = ({ brand }: { brand: string }) => {
    if (brand === "TATA") return <div className="flex items-center gap-2"><span className="font-montserrat text-xs font-black tracking-tighter">TATA</span><div className="h-3 w-3 border-t-2 border-r-2 border-[#1A1A1A] rotate-45" /></div>;
    if (brand === "TVS") return <span className="font-montserrat text-xs font-[1000] italic">TVS</span>;
    if (brand === "L&T") return <span className="font-montserrat text-[10px] font-black">L&T</span>;
    if (brand === "BAJAJ") return <span className="font-montserrat text-xs font-black">BAJAJ</span>;
    return null;
};

const TestimonialCard = ({ item }: { item: typeof testimonials[0] }) => (
    <div className="w-full shrink-0 rounded-[32px] border border-neutral-100 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.03)] transition duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] md:p-10">
        <div className="mb-6 flex">
            <svg className="h-8 w-8 text-[#FF6B1F]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
        </div>
        <blockquote>
            <p className="font-montserrat text-[1.35rem] font-black leading-tight text-[#1A1A1A] md:text-2xl">
                {item.title}
            </p>
            <p className="mt-5 font-montserrat text-sm font-medium leading-[1.6] text-[#666666]">
                {item.body}
            </p>
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <BrandLogo brand={item.logo} />
            </div>
            <div>
                <p className="font-montserrat text-sm font-bold text-[#1A1A1A]">{item.author}</p>
                <p className="font-montserrat text-[11px] font-semibold text-[#B2B2B2]">{item.role}</p>
            </div>
        </div>
    </div>
);

export function Testimonials() {
  return (
    <section id="testimonials" className="relative mx-auto max-w-frame overflow-hidden px-6 py-24 md:px-[88px] md:py-32">
      <div className="flex flex-col items-center text-center">
        <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5ED] px-4 py-1.5 border border-orange-100">
                <span className="h-2 w-2 rounded-full bg-[#FF6B1F]" />
                <span className="font-montserrat text-[13px] font-bold text-[#8C8C8C]">TESTIMONIALS</span>
            </div>
            <h2 className="mt-8 font-montserrat text-[2.8rem] font-[1000] leading-tight text-[#1A1A1A] md:text-[3.5rem] lg:text-[4rem]">
                Trusted by Leading <br className="hidden md:block" /> Industrial Brands
            </h2>
        </Reveal>
      </div>

      <div className="mt-20 relative grid h-[600px] grid-cols-1 gap-8 md:h-[750px] md:grid-cols-2 lg:h-[850px] max-w-[1100px] mx-auto">
        {/* Column 1 Scrolling Up */}
        <div className="relative flex flex-col gap-8 overflow-hidden">
            <motion.div 
                animate={{ y: [0, -1200] }} 
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="flex flex-col gap-8"
            >
                {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
                    <TestimonialCard key={idx} item={t} />
                ))}
            </motion.div>
            {/* Fade Overlays */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent z-10" />
        </div>

        {/* Column 2 Scrolling Up (with offset) */}
        <div className="relative hidden flex-col gap-8 overflow-hidden md:flex">
            <motion.div 
                animate={{ y: [-1200, 0] }} 
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                className="flex flex-col gap-8 pt-32"
            >
                {[...testimonials, ...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
                    <TestimonialCard key={idx} item={t} />
                ))}
            </motion.div>
            {/* Fade Overlays */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent z-10" />
        </div>
      </div>
    </section>
  );
}
