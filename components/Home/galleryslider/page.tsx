"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { BsArrowsFullscreen, BsPatchCheckFill, BsXLg } from "react-icons/bs";

const recognitions = [
  {
    title: "MSME Certified",
    category: "Government of India",
    description: "Registered MSME ensuring compliance, trust, and quality delivery.",
    image: "/msme.jpeg",
  },
  {
    title: "Compliance Certified",
    category: "Strategic Partnership",
    description: "Verified operational compliance for institutional and enterprise work.",
    image: "/compilance.jpeg",
  },
  {
    title: "ISO Certified",
    category: "Innovation & Excellence",
    description: "Standardized processes built for reliability and continuous quality.",
    image: "/iso.jpg",
  },
];

export default function GallerySlider() {
  const [selected, setSelected] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0B1E3A] px-4 py-12 text-white sm:px-6 sm:py-14 lg:px-8"
      aria-labelledby="recognition-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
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
            Certifications
          </p>
          <h2
            id="recognition-heading"
            className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.14s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.14s",
            }}
          >
            Our Recognition &amp;{" "}
            <span className="text-[#D0082B]">Certifications</span>
          </h2>
          <p
            className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.22s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.22s",
            }}
          >
            Milestones that reflect the trust, quality, and care behind every
            solution we deliver.
          </p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recognitions.map((item, index) => (
            <article
              key={item.title}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 42px, 0)",
                transition: `opacity 0.7s ease-out ${0.24 + index * 0.1}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.24 + index * 0.1}s`,
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#142E46] shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-[#D0082B]"
            >
              {/* Framed Certificate Preview */}
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`View ${item.title}`}
                className="relative h-44 w-full overflow-hidden bg-white p-2 text-left"
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1E3A] text-white shadow-md transition-colors group-hover:bg-[#D0082B]">
                  <BsArrowsFullscreen className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#D0082B]">
                    <BsPatchCheckFill className="h-3 w-3" aria-hidden="true" />
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelected(index)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B1E3A] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#D0082B] hover:bg-[#D0082B]"
                  >
                    View Certificate
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (Viewport-Centered via Portal) */}
      {selected !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <div
              className="relative flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#142E46] shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="recognition-modal-title"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1E3A] text-white transition-colors hover:bg-[#D0082B]"
              >
                <BsXLg className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="relative h-[58dvh] max-h-[480px] min-h-[220px] w-full bg-white p-3 sm:p-4">
                <Image
                  src={recognitions[selected].image}
                  alt={recognitions[selected].title}
                  fill
                  sizes="(max-width: 700px) 92vw, 700px"
                  className="object-contain p-2 sm:p-3"
                />
              </div>
              <div className="shrink-0 border-t border-white/15 px-5 py-4 sm:px-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#D0082B]">
                  <BsPatchCheckFill className="h-3.5 w-3.5" aria-hidden="true" />
                  {recognitions[selected].category}
                </span>
                <h2
                  id="recognition-modal-title"
                  className="mt-1 text-lg font-bold text-white sm:text-xl"
                >
                  {recognitions[selected].title}
                </h2>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
