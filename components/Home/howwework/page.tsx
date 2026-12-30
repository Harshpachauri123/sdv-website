"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discovery and Consultation",
    description:
      "We begin by understanding your organization, objectives and day-to-day challenges. Through focused discussions, we review your current workflows, identify gaps and capture the requirements that matter most to your team.",
    image: "/work/work-flow1.jpg",
    rotate: "rotate-2",
  },
  {
    number: "02",
    title: "Planning and Strategy",
    description:
      "We turn those requirements into a clear project plan. This defines the scope, priorities, timeline, deliverables and responsibilities, giving everyone a shared understanding before work begins.",
    image: "/work/work-flow2.jpg",
    rotate: "-rotate-2",
  },
  {
    number: "03",
    title: "Development and Execution",
    description:
      "Our team delivers the work in manageable stages with regular progress updates. This keeps you involved, makes issues visible early and allows priorities to be adjusted in a controlled way.",
    image: "/work/work-flow4.jpg",
    rotate: "-rotate-2",
  },
  {
    number: "04",
    title: "Delivery and Ongoing Support",
    description:
      "We hand over the completed work with the necessary guidance and documentation. Our team remains available to resolve issues, make improvements and support your needs as they grow.",
    image: "/work/work-flow6.jpg",
    rotate: "-rotate-2",
  },
];

// Flowing looping SVG ribbon matching the reference timeline curve
const RIBBON_PATH =
  "M 300 0 C 300 95, 220 155, 290 190 C 370 230, 440 165, 360 120 C 295 85, 235 190, 300 280 C 370 375, 420 420, 310 470 C 200 520, 175 610, 290 650 C 405 690, 415 790, 300 840 C 185 890, 175 980, 290 1030 C 405 1080, 415 1170, 300 1220 C 225 1255, 260 1320, 300 1380";

export default function HowWeWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [progress, setProgress] = useState(0);
  const [headingInView, setHeadingInView] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeadingInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.72;
      const total = Math.max(rect.height - windowHeight * 0.25, 1);
      const current = start - rect.top;
      setProgress(Math.min(Math.max(current / total, 0), 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white py-8 text-[#0B1E3A] sm:py-16"
      aria-labelledby="how-we-work-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Bold Heading */}
        <div
          ref={headingRef}
          className="mx-auto max-w-3xl text-center"
          style={{
            opacity: headingInView ? 1 : 0,
            transform: headingInView ? "translate3d(0, 0, 0)" : "translate3d(0, 38px, 0)",
            transition:
              "opacity 0.75s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <h2
            id="how-we-work-heading"
            className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B1E3A] sm:text-5xl lg:text-[3.25rem]"
          >
            How We <span className="text-[#D0082B]">Work</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#142E46] sm:text-[17px]">
            A structured and transparent process that keeps you informed at every
            stage, from the first conversation to ongoing support.
          </p>
        </div>

        {/* Flowing Red Loop Timeline */}
        <div className="relative mt-20 sm:mt-24">
          {/* Desktop Looping SVG Curve */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[600px] -translate-x-1/2 md:block"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 600 1380"
              preserveAspectRatio="none"
              className="h-full w-full"
              fill="none"
            >
              {/* Subtle Base Curve */}
              <path
                d={RIBBON_PATH}
                stroke="rgba(20, 46, 70, 0.2)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Animated Red Curve */}
              <path
                ref={pathRef}
                d={RIBBON_PATH}
                stroke="#D0082B"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: pathLength || 1,
                  strokeDashoffset: pathLength
                    ? pathLength * (1 - progress)
                    : 0,
                  filter: "drop-shadow(0 0 6px rgba(208, 8, 43, 0.35))",
                  transition: "stroke-dashoffset 140ms linear",
                }}
              />
            </svg>
          </div>

          {/* Mobile Vertical Track */}
          <div
            className="pointer-events-none absolute bottom-0 left-5 top-0 w-[2px] bg-[#142E46]/20 md:hidden"
            aria-hidden="true"
          >
            <div
              className="w-full bg-[#D0082B] shadow-[0_0_8px_rgba(208,8,43,0.4)] transition-[height] duration-200"
              style={{ height: `${progress * 100}%` }}
            />
          </div>

          {/* Alternating Milestones */}
          <div className="relative space-y-16 md:space-y-24">
            {steps.map((step, index) => {
              const isRight = index % 2 === 0;
              const threshold = (index + 0.2) / steps.length;
              const isReached = progress >= threshold;

              return (
                <div
                  key={step.number}
                  className={`relative flex items-start md:items-center ${isRight ? "md:flex-row-reverse" : "md:flex-row"
                    }`}
                >
                  {/* Milestone Content (No Heavy Box — Clean Editorial + Polaroid Frame) */}
                  <div
                    className={`w-full pl-14 md:w-[42%] md:pl-0 transition-all duration-700 ease-out ${isReached
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-50"
                      } ${isRight ? "md:text-left" : "md:text-right"}`}
                  >
                    <div
                      className={`inline-block max-w-sm ${isRight ? "text-left" : "md:text-right text-left"
                        }`}
                    >
                      {/* Tilted White-Bordered Photo Frame */}
                      <div
                        className={`mb-5 inline-block overflow-hidden rounded-[6px] border-[4px] border-white bg-white shadow-[0_14px_30px_rgba(0,0,0,0.14)] ring-1 ring-neutral-200 transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] ${step.rotate}`}
                      >
                        <img
                          src={step.image}
                          alt={step.title}
                          className="h-32 w-52 object-cover grayscale transition-all duration-300 hover:grayscale-0 sm:h-36 sm:w-60"
                        />
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-[#0B1E3A] sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#142E46] sm:text-[15px]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Red Dot + Italic Number */}
                  <div className="absolute left-5 top-6 -translate-x-1/2 md:static md:flex md:w-[16%] md:translate-x-0 md:flex-col md:items-center md:justify-center">
                    <span
                      className={`block h-4 w-4 rounded-full transition-all duration-300 ${isReached
                        ? "scale-110 bg-[#D0082B] shadow-[0_0_14px_rgba(208,8,43,0.45)]"
                        : "bg-neutral-300"
                        }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`mt-2 block text-xs font-bold italic tracking-wider transition-colors duration-300 ${isReached ? "text-[#D0082B]" : "text-neutral-400"
                        }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-[42%]" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
