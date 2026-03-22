"use client";

import Link from "next/link";
import { LayoutGroup, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { href: "#", id: "HOME", label: "HOME" },
  { href: "#capabilities", id: "CAPABILITIES", label: "CAPABILITIES" },
  { href: "#about", id: "ABOUT", label: "ABOUT US" },
  { href: "#facilities", id: "FACILITIES", label: "FACILITIES" },
] as const;

function getActiveFromHash(): string {
  if (typeof window === "undefined") return "HOME";
  const h = window.location.hash;
  if (!h || h === "#") return "HOME";
  const match = navItems.find((n) => n.href === h);
  return match?.id ?? "HOME";
}

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("HOME");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 28);
  });

  useEffect(() => {
    setActiveId(getActiveFromHash());
    const onHash = () => setActiveId(getActiveFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-black/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-frame items-center justify-between gap-3 px-4 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:px-[88px] md:py-5">
        <Link
          href="#"
          className="shadow-glow-logo relative rounded-xl border border-brand-accent/40 bg-black/50 px-4 py-2 backdrop-blur-sm transition hover:border-brand-accent/70 md:justify-self-start"
        >
          <span className="font-inter text-2xl font-black tracking-tight text-brand-orange md:text-3xl">
            TEW
          </span>
        </Link>

        <LayoutGroup>
          <nav className="hidden items-center rounded-full border border-white/12 bg-black/45 px-2 py-1.5 backdrop-blur-md md:flex md:justify-self-center md:px-3 md:py-2">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative px-4 py-2 font-montserrat text-xs font-bold uppercase tracking-[0.12em] transition md:px-5 md:text-[13px] ${
                    active ? "text-white" : "text-white/45 hover:text-white/75"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute bottom-1.5 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-brand-accent to-brand-orange md:left-5 md:right-5"
                      style={{
                        boxShadow: "0 0 12px rgba(255, 94, 0, 0.9)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex justify-end gap-2 md:justify-self-end">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="hidden md:block">
            <Link
              href="#quote"
              className="shadow-glow-cta inline-flex rounded-full bg-gradient-to-br from-[#ff7a00] via-brand-accent to-[#cc4200] px-8 py-2.5 font-montserrat text-sm font-extrabold text-white transition hover:brightness-110 md:px-9 md:py-3 md:text-base"
            >
              Contact Us
            </Link>
          </motion.div>
          <button
            type="button"
            className="flex flex-col justify-center gap-1.5 md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="h-0.5 w-7 bg-white" />
            <span className="h-0.5 w-7 bg-white" />
            <span className="h-0.5 w-7 bg-white" />
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <div className="mb-4 rounded-2xl border border-white/12 bg-black/50 p-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setOpen(false);
                }}
                className={`block rounded-xl px-4 py-3 font-montserrat text-sm font-bold uppercase tracking-wider ${
                  activeId === item.id ? "bg-white/10 text-white" : "text-white/50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="#quote"
            className="shadow-glow-cta block rounded-full bg-gradient-to-br from-[#ff7a00] via-brand-accent to-[#cc4200] py-3 text-center font-montserrat font-extrabold text-white"
            onClick={() => setOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      ) : null}
    </header>
  );
}
