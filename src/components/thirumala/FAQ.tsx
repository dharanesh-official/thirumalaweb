"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

const faqs = [
  {
    q: "What materials do you forge?",
    a: "We forge a wide range of materials including carbon steel, alloy steel, stainless steel, brass, aluminum, and copper based on your specific application needs.",
  },
  {
    q: "What is your production capacity?",
    a: "Our facilities are equipped for both high-volume OEM production and specialized small-batch runs, ensuring scalability for growing industrial businesses.",
  },
  {
    q: "Do you follow quality standards?",
    a: "Absolutely. Our manufacturing processes are ISO 9001:2015 certified, and we maintain strict in-house inspection protocols for every component.",
  },
  {
    q: "How can I request a quote?",
    a: "Simply click on the 'Share Your Requirement' button below or select a specific capability from our services to submit your technical drawings.",
  },
  {
    q: "Do you support prototype runs?",
    a: "Yes. We offer pre-production prototyping and pilot runs to help you validate designs before moving into full-scale mass manufacturing.",
  },
  {
    q: "How do you ensure manufacturing quality?",
    a: "We utilize advanced metrology, metallurgical testing, and multi-stage inspection checks to guarantee precision and consistency across all batches.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-frame px-6 py-24 md:px-[88px] md:py-32">
      <div className="grid gap-16 lg:grid-cols-2 lg:items-start lg:gap-24">
        {/* Left Column: Accordion */}
        <div className="order-2 space-y-4 lg:order-1">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.q}
                initial={false}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen ? "border-orange-100 bg-white shadow-xl" : "border-neutral-100 bg-white hover:border-neutral-200 shadow-sm"
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={`font-montserrat text-base font-bold transition-colors md:text-lg ${isOpen ? "text-[#1A1A1A]" : "text-[#1A1A1A]"}`}>
                    {item.q}
                  </span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${isOpen ? "rotate-45 bg-[#FF6B1F] text-white" : "bg-neutral-50 text-[#1A1A1A]"}`}>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 md:px-8 md:pb-8">
                        <p className="border-t border-neutral-50 pt-5 font-montserrat text-sm font-medium leading-[1.7] text-[#666666]">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Header */}
        <div className="order-1 lg:order-2 lg:pt-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF5ED] px-4 py-1.5 border border-orange-100">
               <span className="h-2 w-2 rounded-full bg-[#FF6B1F]" />
               <span className="font-montserrat text-[13px] font-bold text-[#8C8C8C]">FAQ&apos;s</span>
            </div>
            <h2 className="mt-8 font-montserrat text-[2.5rem] font-[1000] leading-tight text-[#1A1A1A] md:text-[3.2rem]">
              Answers You <br className="hidden md:block" /> Can Trust
            </h2>
            <p className="mt-8 max-w-[480px] font-montserrat text-base font-medium leading-relaxed text-[#666666]">
              Clear answers to common questions about our OEM manufacturing capabilities, end-to-end processes, quality assurance practices, and how we work as a reliable manufacturing partner for industrial businesses.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
