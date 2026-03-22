"use client";

import { motion } from "framer-motion";
import { About } from "./About";
import { Capabilities } from "./Capabilities";
import { FAQ } from "./FAQ";
import { Hero } from "./Hero";
import { NavBar } from "./NavBar";
import { NextStep } from "./NextStep";
import { QuoteSection } from "./QuoteSection";
import { SiteFooter } from "./SiteFooter";
import { StatsRow } from "./StatsRow";
import { Testimonials } from "./Testimonials";
import { LogosMarquee } from "./LogosMarquee";

export function ThirumalaLanding() {
  return (
    <>
      <div className="relative bg-black">
        <NavBar />
        <Hero />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-t-[64px] bg-white shadow-[0_-24px_80px_rgba(0,0,0,0.12)]"
      >
        <StatsRow />
        <About />
        <LogosMarquee />
        <Capabilities />
        <Testimonials />
        <QuoteSection />
        <FAQ />
        <NextStep />
        <SiteFooter />
      </motion.div>
    </>
  );
}
