"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { useState } from "react";

const cards = [
  {
    title: "Hot Forged Components",
    shortDesc: "We manufacture steel, brass, aluminum, and copper forged components engineered for superior strength...",
    longDesc: "We manufacture steel, brass, aluminum, and copper forged components engineered for superior strength, durability, and long service life. Our controlled hot forging process enhances grain structure, improves load-bearing capacity, and minimizes material waste.\n\nWith in-house tooling, process control, and quality inspection, we deliver consistent, high-volume forged parts that meet demanding industrial and OEM standards—ideal for applications requiring reliability under extreme conditions.",
    image: "/figma/cap-forge.png",
  },
  {
    title: "Machined Components",
    shortDesc: "Our advanced CNC machining capabilities deliver complex precision parts to exact specifications with tight tolerances...",
    longDesc: "Our advanced CNC machining capabilities deliver complex precision parts tailored to your exact specifications. We utilize multi-axis milling and turning centers to achieve extreme accuracy and surface finish quality.\n\nFrom high-performance engineering alloys to specialized industrial polymers, our team ensures every machined component meets rigorous quality control benchmarks, providing parts that are ready for immediate assembly in your production line.",
    image: "/figma/cap-cnc.png",
  },
  {
    title: "Custom Manufacturing",
    shortDesc: "We provide end-to-end custom manufacturing solutions based on your drawings, technical specifications, and OEM needs...",
    longDesc: "We provide comprehensive custom manufacturing solutions built around your unique project requirements. Our engineering team works directly with your drawings and specifications to develop optimized production workflows.\n\nWhether it's creating specialized tooling or executing complex assembly tasks, we offer the flexibility and expertise needed to manage diverse manufacturing projects—delivering high-quality, made-to-order industrial parts with precision and scale.",
    image: "/figma/cap-milling.png",
  },
];

export function Capabilities() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="capabilities" className="mx-auto max-w-frame px-6 py-20 md:px-[88px] md:py-32">
      <div className="flex flex-col items-center text-center">
        <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5ED] px-4 py-1.5 border border-orange-100">
               <span className="h-2 w-2 rounded-full bg-[#FF6B1F]" />
               <span className="font-montserrat text-[13px] font-bold text-[#8C8C8C]">Manufacturing Capabilities</span>
            </div>
            <h2 className="mt-8 font-montserrat text-[2.5rem] font-[1000] leading-tight text-[#1A1A1A] md:text-[4rem]">
              Built for Industrial Scale
            </h2>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-3">
        {cards.map((c, i) => {
          const isHovered = hoveredIndex === i;
          
          return (
            <Reveal key={c.title} delay={i * 0.1}>
              <motion.div
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative h-[520px] overflow-hidden rounded-[56px] bg-black shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition duration-500 md:h-[620px]"
              >
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover transition duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                
                {/* Dynamic Overlay Gradient */}
                <motion.div 
                    initial={false}
                    animate={{ 
                        background: isHovered 
                            ? "linear-gradient(0deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.4) 75%, transparent 100%)" 
                            : "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 100%)"
                    }}
                    className="absolute inset-0 z-10"
                />
                
                <div className="absolute inset-x-0 bottom-0 z-20 p-8 md:p-10 flex flex-col justify-end min-h-[50%]">
                    <div className="space-y-4">
                        <h3 className="font-montserrat text-3xl font-[1000] leading-tight text-white md:text-[34px]">
                            {c.title}
                        </h3>
                        
                        <div className="relative overflow-hidden">
                            <AnimatePresence mode="wait">
                                {!isHovered ? (
                                    <motion.p
                                        key="short"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="font-montserrat text-sm font-medium leading-[1.6] text-white/70"
                                    >
                                        {c.shortDesc} <span className="font-bold underline decoration-[#FF6B1F]">Read more...</span>
                                    </motion.p>
                                ) : (
                                    <motion.div
                                        key="long"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="font-montserrat text-[13px] font-medium leading-[1.6] text-white/90"
                                    >
                                        {c.longDesc.split('\n\n').map((para, idx) => (
                                            <p key={idx} className={idx > 0 ? "mt-4" : ""}>{para}</p>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    
                    <motion.div 
                        initial={false}
                        animate={{ marginTop: isHovered ? 28 : 20 }}
                        className="w-full"
                    >
                        <Link
                            href="#quote"
                            className="inline-flex min-h-[56px] w-full items-center justify-center rounded-[20px] bg-gradient-to-r from-[#B44B1D] to-[#E34A00] p-4 font-montserrat text-lg font-[1000] text-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-all hover:brightness-110"
                        >
                            View Details
                        </Link>
                    </motion.div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
