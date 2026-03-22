"use client";

export function GearHeadlineIcon({ className }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center md:h-[58px] md:w-[58px] ${className ?? ""}`}
      aria-hidden
    >
      <span
        className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-accent/40 to-brand-orange/20 blur-md"
        style={{ boxShadow: "0 0 28px rgba(255, 94, 0, 0.55)" }}
      />
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-brand-accent/60 bg-black/60 shadow-[0_0_20px_rgba(255,94,0,0.45)] backdrop-blur-sm md:h-12 md:w-12">
        <svg
          viewBox="0 0 48 48"
          className="h-7 w-7 text-brand-accent md:h-8 md:w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="24" cy="24" r="8" fill="currentColor" fillOpacity="0.25" />
          <circle cx="24" cy="24" r="4" fill="currentColor" />
          <path
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            d="M24 6v4M24 38v4M6 24h4M38 24h4M11.5 11.5l2.8 2.8M33.7 33.7l2.8 2.8M11.5 36.5l2.8-2.8M33.7 14.3l2.8-2.8"
          />
        </svg>
      </span>
    </span>
  );
}

export function IconCertificate({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="8"
        y="6"
        width="32"
        height="36"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M14 16h20M14 22h14M14 28h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="30" cy="34" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconTrophy({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M14 10h20v6a10 10 0 01-20 0v-6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 12H8a2 2 0 00-2 2v2a6 6 0 006 6M38 12h2a2 2 0 012 2v2a6 6 0 01-6 6" stroke="currentColor" strokeWidth="2" />
      <path d="M18 38h12v4H18v-4z" stroke="currentColor" strokeWidth="2" />
      <path d="M16 32h16v6H16v-6z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function EmberField({ reduced }: { reduced?: boolean }) {
  if (reduced) return null;
  const spots = [
    { l: "8%", t: "18%", d: 4, delay: 0 },
    { l: "22%", t: "42%", d: 3, delay: 0.4 },
    { l: "78%", t: "28%", d: 5, delay: 0.2 },
    { l: "88%", t: "55%", d: 3, delay: 0.8 },
    { l: "15%", t: "68%", d: 4, delay: 1.1 },
    { l: "45%", t: "12%", d: 3, delay: 0.6 },
    { l: "62%", t: "72%", d: 4, delay: 1.4 },
    { l: "92%", t: "22%", d: 3, delay: 0.3 },
    { l: "35%", t: "58%", d: 5, delay: 1.8 },
    { l: "55%", t: "38%", d: 3, delay: 1.2 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {spots.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-brand-accent/80 blur-[2px] animate-ember"
          style={{
            left: s.l,
            top: s.t,
            width: s.d,
            height: s.d,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
