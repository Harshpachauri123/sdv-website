"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BsChevronLeft,
  BsChevronRight,
  BsClipboardCheckFill,
  BsCodeSquare,
  BsMapFill,
  BsPaletteFill,
  BsPeopleFill,
  BsTreeFill,
} from "react-icons/bs";

const services = [
  {
    number: "01",
    category: "DEVELOPMENT",
    title: "Custom Software Development",
    description:
      "Reliable software built around how you work, from internal tools to complete digital platforms.",
    tags: ["Business Tools", "Automation", "Web Platforms"],
    icon: BsCodeSquare,
  },
  {
    number: "02",
    category: "DESIGN",
    title: "UI/UX Design",
    description:
      "Clear, accessible experiences that make your products easy to use on any device.",
    tags: ["Research", "Wireframes", "Visual Design"],
    icon: BsPaletteFill,
  },
  {
    number: "03",
    category: "FIELD OPERATIONS",
    title: "Survey Management",
    description:
      "Organized surveys from planning to reporting, with careful checks that reduce errors.",
    tags: ["Data Collection", "Validation", "Reports"],
    icon: BsClipboardCheckFill,
  },
  {
    number: "04",
    category: "MAPPING & DATA",
    title: "GIS Solutions",
    description:
      "Maps and spatial analysis that turn location data into better planning decisions.",
    tags: ["Mapping", "Spatial Analysis", "Custom GIS"],
    icon: BsMapFill,
  },
  {
    number: "05",
    category: "DEDICATED TEAMS",
    title: "Outsourcing Services",
    description:
      "Skilled technical and operational support for defined projects or day-to-day work.",
    tags: ["Tech Support", "Operations", "Flexible Teams"],
    icon: BsPeopleFill,
  },
  {
    number: "06",
    category: "COMMUNITY IMPACT",
    title: "Cleanliness & Sanitation Programs",
    description:
      "Organized field work and awareness activities that help keep public spaces cleaner.",
    tags: ["Field Execution", "Awareness", "Progress Tracking"],
    icon: BsTreeFill,
  },
];

export default function HomeServices() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollByAmount = (direction: number) => {
    scrollRef.current?.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-4 text-[#0B1E3A] sm:py-4"
      aria-labelledby="home-services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
              transition:
                "opacity 0.65s ease-out 0.05s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
            }}
          >
            <span className="h-2 w-2 rounded-full bg-[#D0082B]" aria-hidden="true" />
            Our Services
          </p>
          <h2
            id="home-services-heading"
            className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.12s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s",
            }}
          >
            Practical services built for{" "}
            <span className="text-[#D0082B]">real-world work.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#142E46]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.2s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
            }}
          >
            Hover or click any card to flip and explore what we deliver across
            development, design, field operations, GIS, and community programs.
          </p>
        </div>

        {/* Continuously Scrolling 3D Rotating Cards (Right to Left) */}
        <div className="relative mt-14">
          {/* Soft Faded Left & Right Edges */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
            aria-hidden="true"
          />
          <div
            ref={scrollRef}
            className="overflow-x-auto pb-8 pt-6 [scrollbar-color:#D0082B_#f5f5f5] [scrollbar-width:thin]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
              transition:
                "opacity 0.75s ease-out 0.28s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.28s",
            }}
          >
          <div className="services-track-marquee flex w-max gap-8 px-4">
            {[...services, ...services].map((service, index) => {
              const Icon = service.icon;
              const isFlipped = flippedIndex === index;

              return (
                <div
                  key={`${service.number}-${index}`}
                  onClick={() => setFlippedIndex(isFlipped ? null : index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setFlippedIndex(isFlipped ? null : index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${service.title} — click to flip card`}
                  aria-pressed={isFlipped}
                  className="group h-[380px] w-[290px] shrink-0 snap-center cursor-pointer [perspective:1200px] sm:w-[310px]"
                >
                  <div
                    className={`relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${isFlipped
                      ? "[transform:rotateY(180deg)]"
                      : "[transform:rotateY(-12deg)] group-hover:[transform:rotateY(180deg)]"
                      }`}
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#142E46]/15 bg-white shadow-[0_14px_30px_rgba(11,30,58,0.12)] [backface-visibility:hidden]">
                      <div>
                        {/* Solid Brand Header Banner */}
                        <div className="h-[88px] w-full border-b-4 border-[#D0082B] bg-[#0B1E3A]" />

                        {/* Large Overlapping Circle Badge */}
                        <div className="relative -mt-[41px] flex justify-center">
                          <div className="flex h-[82px] w-[82px] items-center justify-center rounded-full border-4 border-white bg-white shadow-[0_6px_18px_rgba(11,30,58,0.14)]">
                            <Icon
                              className="h-8 w-8 text-[#D0082B]"
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        {/* Centered Title, Category, Description & Tags */}
                        <div className="px-6 pt-4 text-center">
                          <h3 className="text-[19px] font-bold leading-snug text-[#0B1E3A]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-[11px] font-bold tracking-[0.12em] text-[#D0082B]">
                            {service.number} · {service.category}
                          </p>
                          <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#142E46]">
                            {service.description}
                          </p>

                          {/* Capability Pills filling empty card space */}
                          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                            {service.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#142E46]/15 bg-[#0B1E3A]/[0.04] px-2.5 py-1 text-[11px] font-semibold text-[#0B1E3A]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer Divider + Explore Link */}
                      <div className="mx-5 flex items-center justify-center border-t border-[#142E46]/15 py-3.5">
                        <Link
                          href="/services"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-[#D0082B] transition-colors hover:text-[#0B1E3A]"
                        >
                          Explore Service →
                        </Link>
                      </div>
                    </div>

                    {/* Back Face (Rich Dark Contrast) */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D0082B]/40 bg-[#0B1E3A] text-white shadow-[0_18px_36px_rgba(11,30,58,0.28)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="px-6 pt-7 text-center">
                        <span className="inline-block rounded-full bg-[#D0082B] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                          {service.number} · {service.category}
                        </span>
                        <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-white/80">
                          {service.description}
                        </p>
                      </div>

                      {/* Structured Deliverables List */}
                      <ul className="mx-6 space-y-2.5 rounded-xl border border-white/10 bg-[#142E46]/70 p-4 text-left">
                        {service.tags.map((tag, tagIdx) => (
                          <li
                            key={tag}
                            className="flex items-center gap-2.5 text-xs font-semibold text-white"
                          >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D0082B] text-[10px] font-bold text-white">
                              {tagIdx + 1}
                            </span>
                            <span>{tag}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Footer Divider + Explore Link */}
                      <div className="mx-5 flex items-center justify-center border-t border-[#142E46]/15 py-3.5">
                        <Link
                          href="/services"
                          onClick={(e) => e.stopPropagation()}
                          className="text-xs font-semibold text-[#D0082B] transition-colors hover:text-[#0B1E3A]"
                        >
                          Explore Service →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex justify-end">
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-[#0B1E3A] bg-white px-7 py-2.5 text-sm font-semibold text-[#0B1E3A] transition-colors hover:bg-[#0B1E3A] hover:text-white"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

