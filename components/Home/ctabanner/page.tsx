"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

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
      className="relative w-full overflow-hidden bg-[#0B1E3A] py-20 text-white sm:py-28"
      aria-labelledby="cta-banner-heading"
    >
      {/* Background Banner Image */}
      <img
        src="/cta-banner.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-right"
      />
      {/* Left Readability Gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1E3A]/95 via-[#0B1E3A]/75 to-transparent"
        aria-hidden="true"
      />

      {/* Left Side Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-xl">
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
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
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
            className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg"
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

          <div
            className="mt-8 flex flex-wrap items-center gap-4"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.3s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.3s",
            }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D0082B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-white hover:text-[#0B1E3A] sm:text-base"
            >
              Start Your Project
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#142E46]/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#0B1E3A] sm:text-base"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

