"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Code2,
  Leaf,
  Map,
  Palette,
  RotateCw,
  Users,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "DEVELOPMENT",
    title: "Custom Software Development",
    description:
      "Reliable software built around how you work, from internal tools to complete digital platforms.",
    tags: ["Business Tools", "Automation", "Web Platforms"],
    icon: Code2,
  },
  {
    number: "02",
    category: "DESIGN",
    title: "UI/UX Design",
    description:
      "Clear, accessible experiences that make your products easy to use on any device.",
    tags: ["Research", "Wireframes", "Visual Design"],
    icon: Palette,
  },
  {
    number: "03",
    category: "FIELD OPERATIONS",
    title: "Survey Management",
    description:
      "Organized surveys from planning to reporting, with careful checks that reduce errors.",
    tags: ["Data Collection", "Validation", "Reports"],
    icon: ClipboardList,
  },
  {
    number: "04",
    category: "MAPPING & DATA",
    title: "GIS Solutions",
    description:
      "Maps and spatial analysis that turn location data into better planning decisions.",
    tags: ["Mapping", "Spatial Analysis", "Custom GIS"],
    icon: Map,
  },
  {
    number: "05",
    category: "DEDICATED TEAMS",
    title: "Outsourcing Services",
    description:
      "Skilled technical and operational support for defined projects or day-to-day work.",
    tags: ["Tech Support", "Operations", "Flexible Teams"],
    icon: Users,
  },
  {
    number: "06",
    category: "COMMUNITY IMPACT",
    title: "Cleanliness & Sanitation Programs",
    description:
      "Organized field work and awareness activities that help keep public spaces cleaner.",
    tags: ["Field Execution", "Awareness", "Progress Tracking"],
    icon: Leaf,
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
        <div
          ref={scrollRef}
          className="mt-14 overflow-x-auto pb-8 pt-6 [scrollbar-color:#D0082B_#f5f5f5] [scrollbar-width:thin]"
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
                  className="group h-[430px] w-[290px] shrink-0 snap-center cursor-pointer [perspective:1200px] sm:w-[310px]"
                >
                  <div
                    className={`relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${isFlipped
                      ? "[transform:rotateY(180deg)]"
                      : "[transform:rotateY(-12deg)] group-hover:[transform:rotateY(180deg)]"
                      }`}
                  >
                    {/* Front Face */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#142E46]/15 bg-white shadow-[0_14px_30px_rgba(11,30,58,0.12)] [backface-visibility:hidden]">
                      <div>
                        {/* Soft Cover Banner */}
                        <div className="h-[115px] w-full bg-gradient-to-br from-[#0B1E3A] via-[#142E46] to-[#D0082B]" />

                        {/* Large Overlapping Circle Badge */}
                        <div className="relative -mt-[54px] flex justify-center">
                          <div className="flex h-[108px] w-[108px] items-center justify-center rounded-full border-4 border-white bg-white shadow-[0_6px_18px_rgba(11,30,58,0.14)]">
                            <Icon
                              className="h-10 w-10 text-[#D0082B]"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        {/* Centered Title, Category & Description */}
                        <div className="px-6 pt-5 text-center">
                          <h3 className="text-[19px] font-bold leading-snug text-[#0B1E3A]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium tracking-[0.1em] text-[#142E46]/70">
                            {service.number} · {service.category}
                          </p>
                          <p className="mt-5 text-[14px] leading-relaxed text-[#142E46]">
                            &ldquo;{service.description}&rdquo;
                          </p>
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

                    {/* Back Face */}
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[6px] border border-[#142E46]/15 bg-white shadow-[0_14px_30px_rgba(11,30,58,0.14)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="px-6 pt-7 text-center">
                        <p className="text-xs italic text-[#142E46]/70">
                          {service.number} · {service.category}
                        </p>
                        <div className="mx-auto my-4 h-px w-full bg-[#142E46]/15" />
                        <h3 className="text-[18px] font-bold text-[#0B1E3A]">
                          Service Overview
                        </h3>
                        <p className="mt-3 text-[13.5px] leading-relaxed text-[#142E46]">
                          {service.description}
                        </p>
                      </div>

                      {/* 3-Column Hairline Stats/Tags Row */}
                      <div className="mx-4 grid grid-cols-3 divide-x divide-[#142E46]/15 py-3 text-center">
                        {service.tags.map((tag, tagIdx) => (
                          <div key={tag} className="px-1.5">
                            <span className="block text-md font-bold text-[#D0082B]">
                              0{tagIdx + 1}
                            </span>
                            <span className="mt-0.5 block text-[12px] font-medium leading-tight text-[#142E46]">
                              {tag}
                            </span>
                          </div>
                        ))}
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
                  </div>
                </div>
              );
            })}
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

