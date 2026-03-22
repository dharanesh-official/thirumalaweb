"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import {
  EmberField,
  GearHeadlineIcon,
  IconCertificate,
  IconTrophy,
} from "@/components/thirumala/HeroGraphics";

const heroSlides = [
  { src: "/figma/hero-industrial.png", alt: "Precision industrial component" },
  { src: "/figma/stock-forging.jpg", alt: "Manufacturing process" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const industrialY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[min(100vh,900px)] overflow-hidden bg-black pt-20 md:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-[-8%] h-[116%] w-[116%] max-w-none"
          initial={false}
          animate={reduce ? undefined : { scale: [1, 1.07] }}
          transition={{ duration: 26, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ transformOrigin: "50% 50%" }}
        >
          <Image
            src="/figma/hero-bg.png"
            alt=""
            fill
            className="object-cover opacity-25 mix-blend-screen"
            priority
            sizes="100vw"
          />
        </motion.div>
      </div>

      <EmberField reduced={!!reduce} />

      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-[383px] w-[min(1552px,200vw)] max-w-none -translate-x-1/2 rounded-full bg-brand-accent/50 blur-[200px] animate-hero-glow" />

      <div className="relative mx-auto flex max-w-frame flex-col px-6 pb-56 pt-6 md:px-[88px] md:pb-64 md:pt-10">
        <Stagger className="mx-auto flex w-full max-w-[1044px] flex-col items-center text-center">
          <StaggerItem>
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.02 }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-brand-accent/30 bg-gradient-to-r from-black/70 via-black/50 to-black/70 px-4 py-2 shadow-[0_0_24px_rgba(255,94,0,0.2)] backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-orange opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-br from-brand-accent to-brand-orange" />
              </span>
              <span className="font-inter text-xs font-medium text-white/95">
                #1 on OEM manufacturing
              </span>
            </motion.div>
          </StaggerItem>

          <StaggerItem>
            <h1 className="font-montserrat text-[1.65rem] font-extrabold leading-snug text-white sm:text-3xl md:text-[46px] md:leading-[1.2]">
              <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <span>Complete</span>
                <GearHeadlineIcon />
                <span>OEM Manufacturing Solutions</span>
              </span>{" "}
              <span className="mt-1 block md:mt-0 md:inline">
                for Industrial Engineering Needs
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-8 max-w-[920px] text-sm font-medium leading-relaxed text-white/80 md:text-[15px]">
              Thirumala Engineering Works is a trusted OEM partner, delivering forged and
              precision-machined components with end-to-end engineering solutions for industrial
              brands, all under one roof.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-12 flex justify-center">
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="#capabilities"
                  className="shadow-glow-cta relative z-30 inline-flex min-h-[52px] min-w-[260px] items-center justify-center rounded-full bg-gradient-to-br from-[#ff7a00] via-brand-accent to-[#cc4200] px-10 py-3.5 font-montserrat text-lg font-extrabold text-white transition hover:brightness-110 md:min-w-[280px] md:py-4 md:text-xl"
                >
                  Explore Capabilities
                </Link>
              </motion.div>
            </div>
          </StaggerItem>
        </Stagger>

        <motion.div
          style={{ y: cardsY }}
          className="pointer-events-none absolute left-[2%] top-[48%] z-10 hidden w-[200px] lg:block xl:left-[4%] xl:w-[220px]"
        >
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`shadow-glow-card rounded-2xl border border-brand-accent/50 bg-black/55 p-5 text-center backdrop-blur-md ${reduce ? "" : "animate-float-soft"}`}
            style={reduce ? undefined : { animationDelay: "0.4s" }}
          >
            <IconCertificate className="mx-auto mb-3 h-11 w-11 text-white" />
            <p className="font-montserrat text-sm font-bold leading-tight text-white">
              ISO Certified Manufacturing
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: cardsY }}
          className="pointer-events-none absolute right-[2%] top-[44%] z-10 hidden w-[200px] lg:block xl:right-[4%] xl:w-[220px]"
        >
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={`shadow-glow-card rounded-2xl border border-brand-accent/50 bg-black/55 p-5 text-center backdrop-blur-md ${reduce ? "" : "animate-float-soft"}`}
            style={reduce ? undefined : { animationDelay: "1s" }}
          >
            <IconTrophy className="mx-auto mb-3 h-11 w-11 text-white" />
            <p className="font-montserrat text-sm font-bold leading-tight text-white">
              Recognized Industrial Supplier
            </p>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute -bottom-16 left-0 right-0 flex flex-col items-center px-4 md:-bottom-24">
        <motion.div
          style={{ y: industrialY }}
          initial={{ opacity: 0, y: reduce ? 0 : 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[220px] w-full max-w-[1156px] md:h-[349px]"
        >
          <Image
            src={heroSlides[0].src}
            alt={heroSlides[0].alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 1156px"
            priority
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
