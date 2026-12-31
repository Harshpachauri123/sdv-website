"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BsArrowRightShort } from "react-icons/bs";

export default function CtaBanner() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-[#142E46]/10 bg-white py-20 text-[#0B1E3A] sm:py-24"
      aria-labelledby="cta-banner-heading"
    >
      {/* Subtle Light Grid Accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(20,46,70,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,46,70,0.06)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,#000_60%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-[#142E46]/15 bg-[#0B1E3A]/[0.03] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p
              className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 30px, 0)",
                transition:
                  "opacity 0.65s ease-out 0.05s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
              }}
            >
              <span className="h-[2px] w-7 bg-[#D0082B]" aria-hidden="true" />
              Ready To Build
            </p>

            <h2
              id="cta-banner-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
                transition:
                  "opacity 0.7s ease-out 0.14s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.14s",
              }}
            >
              Let&apos;s Turn Your Idea Into{" "}
              <span className="text-[#D0082B]">Smart Reality.</span>
            </h2>

            <p
              className="mt-4 text-base leading-relaxed text-[#142E46] sm:text-lg"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
                transition:
                  "opacity 0.7s ease-out 0.22s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.22s",
              }}
            >
              Partner with SDV Edutech for custom software, GIS platforms,
              responsive websites, and reliable digital solutions built for real
              impact.
            </p>
          </div>

          <div
            className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.3s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s",
            }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D0082B] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#0B1E3A] sm:text-base"
            >
              Start Your Project
              <BsArrowRightShort
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-[#0B1E3A]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#0B1E3A] transition-colors duration-200 hover:border-[#0B1E3A] hover:bg-[#0B1E3A] hover:text-white sm:text-base"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
