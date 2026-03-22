"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const tabs = ["Hot Forging Components", "Machined Components", "Custom OEM Solutions"] as const;

const tabCopy: Record<
  number,
  { title: string; body: string }
> = {
  0: {
    title: "Hot Forging Manufacturing Quote",
    body: "Request high-strength forged components in steel, brass, aluminum, or copper — built for industrial durability and performance.",
  },
  1: {
    title: "Precision Machining Quote",
    body: "Get a quote for CNC-machined components with tight tolerances and repeatable quality for your production runs.",
  },
  2: {
    title: "Custom OEM Solutions",
    body: "Tell us about your drawings, volumes, and timelines — we’ll align forging, machining, and quality to your OEM program.",
  },
};

export function QuoteSection() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="quote" className="relative overflow-hidden bg-neutral-950 py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand-accent/25 blur-[120px]"
          animate={reduce ? undefined : { scale: [1, 1.15], opacity: [0.35, 0.55] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-32 right-0 h-[480px] w-[480px] rounded-full bg-brand-orange/20 blur-[140px]"
          animate={reduce ? undefined : { scale: [1, 1.12], opacity: [0.25, 0.45] }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-frame px-6 md:px-[88px]">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-poppins text-xl font-bold md:text-[20px]"
        >
          Select Manufacturing Requirement
        </motion.h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:gap-4">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(i)}
              className={`relative rounded-full px-6 py-3 font-montserrat text-base font-bold transition md:px-8 ${
                active === i ? "text-white" : "bg-white/10 text-white hover:bg-white/15"
              }`}
            >
              {active === i ? (
                <motion.span
                  layoutId="quote-tab-pill"
                  className="absolute inset-0 rounded-full bg-brand-accent shadow-[0_8px_32px_rgba(255,94,0,0.35)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-14 max-w-4xl rounded-[24px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md md:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: reduce ? 0 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduce ? 0 : -12 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="font-montserrat text-2xl font-bold">{tabCopy[active].title}</h3>
              <p className="mt-3 font-poppins text-sm font-medium text-white/80">
                {tabCopy[active].body}
              </p>
              <p className="mt-4 text-sm text-white/70">
                Have questions before submitting? Talk to our engineering team —{" "}
                <a href="tel:+918825717297" className="text-brand-accent underline">
                  Contact Us
                </a>
              </p>

              <form className="mt-10 grid gap-5 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
                {[
                  { label: "Company Name", ph: "e.g., ABC Engineering Pvt. Ltd." },
                  { label: "Full Name", ph: "e.g., Ramesh Kumar" },
                  { label: "Business Email", ph: "e.g., ramesh@company.com", type: "email" },
                  { label: "Phone Number", ph: "e.g., 9876543210", type: "tel" },
                ].map((f) => (
                  <label key={f.label} className="block md:col-span-1">
                    <span className="font-poppins text-sm font-medium text-white">{f.label}</span>
                    <input
                      type={f.type ?? "text"}
                      placeholder={f.ph}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 font-poppins text-sm text-white placeholder:text-white/40 transition focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
                    />
                  </label>
                ))}
                <label className="block md:col-span-2">
                  <span className="font-poppins text-sm font-medium text-white">
                    Enter City / State / Country
                  </span>
                  <input
                    type="text"
                    placeholder="e.g., Chennai, Tamil Nadu, India"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 font-poppins text-sm text-white placeholder:text-white/40 transition focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
                  />
                </label>
                <div className="md:col-span-2">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-full bg-gradient-to-r from-brand-accent to-brand-orange py-4 font-montserrat text-lg font-extrabold text-white transition hover:brightness-110 md:w-auto md:px-16"
                  >
                    Get Your Quotation Now
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
