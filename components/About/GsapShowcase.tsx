"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BsArrowRightShort, BsLightningChargeFill } from "react-icons/bs";

const metrics = [
  { target: 100, suffix: "+", label: "Projects Delivered" },
  { target: 50, suffix: "+", label: "Active Clients" },
  { target: 150, suffix: "+", label: "Team Experts" },
];

export default function GsapShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Staggered text entrance
      gsap.from(".gsap-copy", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Primary image scale + unblur entrance
      gsap.from(".gsap-main-img", {
        scale: 1.12,
        y: 40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      // Continuous scroll-linked parallax on floating cards
      gsap.to(".gsap-float-top", {
        y: -42,
        rotate: -4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".gsap-float-bottom", {
        y: 38,
        rotate: 4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Slow rotating accent ring
      gsap.to(".gsap-orbit", {
        rotate: 360,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      // Smooth metric counters
      gsap.utils.toArray<HTMLElement>(".gsap-counter").forEach((el) => {
        const endVal = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: endVal,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-white py-24 text-[#0B1E3A] sm:py-32"
      aria-labelledby="gsap-showcase-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left: Kinetic Text & Animated Counters */}
          <div className="lg:col-span-6">
            <p className="gsap-copy inline-flex items-center gap-2 rounded-full border border-[#D0082B]/25 bg-[#D0082B]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              <BsLightningChargeFill className="h-3.5 w-3.5" aria-hidden="true" />
              Powered by Craft &amp; Motion
            </p>

            <h2
              id="gsap-showcase-heading"
              className="gsap-copy mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1E3A] sm:text-5xl"
            >
              Where Strategy Meets{" "}
              <span className="text-[#D0082B]">Living Technology</span>
            </h2>

            <p className="gsap-copy mt-5 max-w-xl text-sm leading-relaxed text-[#142E46] sm:text-base">
              From smart interactive classrooms and GIS intelligence to custom
              software built for scale — every SDV Edutech solution is designed
              with precision, clarity, and lasting impact.
            </p>

            {/* Animated Counters */}
            <div className="gsap-copy mt-9 grid grid-cols-3 gap-4 border-y border-[#142E46]/15 py-6">
              {metrics.map((m) => (
                <div key={m.label}>
                  <p
                    className="gsap-counter text-2xl font-extrabold tracking-tight text-[#D0082B] sm:text-4xl"
                    data-target={m.target}
                    data-suffix={m.suffix}
                  >
                    0{m.suffix}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#142E46] sm:text-xs">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="gsap-copy mt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#0B1E3A] px-7 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#D0082B]"
              >
                Start a Conversation
                <BsArrowRightShort
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right: Layered Parallax Image Collage */}
          <div className="relative flex min-h-[400px] items-center justify-center lg:col-span-6 sm:min-h-[460px]">
            {/* Rotating Dashed Accent Ring */}
            <div
              className="gsap-orbit pointer-events-none absolute h-[340px] w-[340px] rounded-full border-2 border-dashed border-[#D0082B]/30 sm:h-[420px] sm:w-[420px]"
              aria-hidden="true"
            />

            {/* Main Center Image */}
            <div className="gsap-main-img relative z-10 h-72 w-72 overflow-hidden rounded-3xl border-4 border-white bg-[#142E46] shadow-[0_24px_60px_rgba(11,30,58,0.18)] sm:h-80 sm:w-80">
              <img
                src="/companypro.png"
                alt="SDV Edutech Innovation"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating Top-Right Parallax Card */}
            <div className="gsap-float-top absolute right-0 top-2 z-20 hidden w-44 overflow-hidden rounded-2xl border-4 border-white bg-[#0B1E3A] shadow-xl sm:block">
              <img
                src="/gispro.png"
                alt="GIS Platform"
                className="h-24 w-full object-cover"
              />
              <p className="px-3 py-2 text-[11px] font-bold text-white">
                GIS Intelligence
              </p>
            </div>

            {/* Floating Bottom-Left Parallax Card */}
            <div className="gsap-float-bottom absolute bottom-2 left-0 z-20 hidden w-48 overflow-hidden rounded-2xl border-4 border-white bg-[#D0082B] shadow-xl sm:block">
              <img
                src="/softwarepro.png"
                alt="Software Engineering"
                className="h-24 w-full object-cover"
              />
              <p className="px-3 py-2 text-[11px] font-bold text-white">
                Custom Software
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

