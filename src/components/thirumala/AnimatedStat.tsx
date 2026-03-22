"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function parseStat(raw: string): { end: number; display: (n: number) => string } | null {
  const plus = raw.match(/^([\d,]+)\+$/);
  if (plus) {
    const end = parseInt(plus[1].replace(/,/g, ""), 10);
    return { end, display: (n) => `${n.toLocaleString()}+` };
  }
  const pct = raw.match(/^(\d+)%$/);
  if (pct) {
    const end = parseInt(pct[1], 10);
    return { end, display: (n) => `${n}%` };
  }
  return null;
}

export function AnimatedStat({
  value,
  label,
  valueClass,
}: {
  value: string;
  label: string;
  valueClass: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [text, setText] = useState("0");

  useEffect(() => {
    const parsed = parseStat(value);
    if (!inView || !parsed) {
      if (inView && !parsed) setText(value);
      return;
    }
    const { end, display } = parsed;
    const controls = animate(0, end, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setText(display(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className={`font-poppins text-4xl font-bold tabular-nums ${valueClass}`}>{text}</p>
      <p className="mt-2 font-poppins text-base font-medium text-black">{label}</p>
    </div>
  );
}
