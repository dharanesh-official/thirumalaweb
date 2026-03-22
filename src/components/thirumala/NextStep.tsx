"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function NextStep() {
  return (
    <section className="mx-auto max-w-frame px-6 py-20 md:px-[88px] md:py-32">
        <div className="relative overflow-hidden rounded-[56px] bg-[#FAFAFA] border border-neutral-100 p-12 md:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0_40px_100px_rgba(0,0,0,0.05)]">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
                {/* Left: Content */}
                <div className="z-10">
                    <Reveal>
                        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 border border-neutral-200">
                           <span className="h-2 w-2 rounded-full bg-[#FF6B1F]" />
                           <span className="font-montserrat text-[13px] font-bold text-[#8C8C8C]">Next Step</span>
                        </div>
                        <h2 className="mt-8 font-montserrat text-[2.2rem] font-[1000] leading-tight text-[#1A1A1A] md:text-[3.2rem]">
                            You&apos;re Clear on the Process. <br /> Let&apos;s Apply It.
                        </h2>
                        <p className="mt-8 max-w-[480px] font-montserrat text-base font-medium leading-relaxed text-[#666666]">
                            Share your component details with confidence, choose the right manufacturing category, provide inputs, and we&apos;ll handle the rest with precision.
                        </p>
                    </Reveal>
                </div>

                {/* Right: CTA */}
                <div className="z-10 flex flex-col items-center justify-center lg:items-end">
                    <div className="w-full max-w-[340px] space-y-4 text-center lg:text-right">
                        <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-[#B2B2B2]">
                            Takes only a few minutes to submit.
                        </p>
                        <Link
                            href="#quote"
                            className="inline-flex min-h-[92px] min-w-full items-center justify-center rounded-full bg-gradient-to-r from-[#FF9848] via-[#FF6B1F] to-[#E34A00] px-10 text-center font-montserrat text-2xl font-[1000] leading-tight text-white shadow-[0_15px_45px_rgba(255,107,31,0.3)] transition hover:scale-[1.03] hover:shadow-[0_20px_55px_rgba(255,107,31,0.4)]"
                        >
                            Share Your <br /> Requirement
                        </Link>
                    </div>
                </div>
            </div>

            {/* Subtle background glow decorative elements */}
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-orange-100/30 blur-3xl" />
        </div>
    </section>
  );
}
