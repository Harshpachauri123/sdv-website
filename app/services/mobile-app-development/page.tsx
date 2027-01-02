"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BsAndroid2,
  BsApple,
  BsArrowRightShort,
  BsBellFill,
  BsCalendarEventFill,
  BsChatDotsFill,
  BsCheckCircleFill,
  BsChevronRight,
  BsCloudFill,
  BsCodeSquare,
  BsCpuFill,
  BsCreditCard2FrontFill,
  BsDashLg,
  BsDatabaseFill,
  BsGeoAltFill,
  BsGlobe,
  BsGraphUpArrow,
  BsLayersFill,
  BsLockFill,
  BsPhoneFill,
  BsPlusLg,
  BsShieldFillCheck,
  BsSpeedometer2,
} from "react-icons/bs";

const offerings = [
  {
    icon: BsAndroid2,
    title: "Android App Development",
    desc: "Fast, reliable Android apps built for phones, tablets, and field data collection teams across India.",
  },
  {
    icon: BsApple,
    title: "iOS App Development",
    desc: "Clean, responsive iOS experiences tailored for modern Apple devices with smooth navigation.",
  },
  {
    icon: BsLayersFill,
    title: "Cross-Platform Apps",
    desc: "Single codebase apps for both Android and iOS that cut delivery time and simplify maintenance.",
  },
  {
    icon: BsSpeedometer2,
    title: "Maintenance & Optimization",
    desc: "Performance tuning, bug fixes, OS updates, and feature upgrades after your app goes live.",
  },
];

const steps = [
  {
    num: "01",
    title: "Discovery (Week 1)",
    desc: "Platform choice, feature prioritization, requirements, and user journey mapping. We don't start wireframing until we fully understand your business and users.",
  },
  {
    num: "02",
    title: "Wireframes (Week 2 - 3)",
    desc: "Screen-by-screen user flows, navigation structure, and interactive prototypes before visual design begins. You approve the architecture early.",
  },
  {
    num: "03",
    title: "Development (Week 3 - 6)",
    desc: "Native or cross-platform coding, API integrations, authentication, and dashboards. You get access to a live staging build throughout development.",
  },
  {
    num: "04",
    title: "App Store Prep (Week 5 - 6)",
    desc: "Store screenshots, privacy policy documentation, metadata, and pre-submission compliance review for both Google Play and Apple App Store.",
  },
  {
    num: "05",
    title: "Testing and QA (Week 6 - 7)",
    desc: "Cross-device testing on real hardware, user acceptance checks, and performance benchmarking so every critical flow works cleanly before launch.",
  },
  {
    num: "06",
    title: "Launch and Handover (Week 7 - 8)",
    desc: "End-to-end store submission plus a full walkthrough of your admin panel and documentation so your team stays in complete control.",
  },
];

const faqs = [
  {
    q: "How long does it take to build a mobile app?",
    a: "A focused MVP or business app usually takes 4 to 8 weeks. Larger multi-role or GIS-enabled apps typically take 8 to 12 weeks.",
  },
  {
    q: "Do you build apps for both Android and iOS?",
    a: "Yes. We build native and cross-platform apps so your users get a smooth experience on both Android and iOS devices.",
  },
  {
    q: "Can the app connect with our existing website or dashboard?",
    a: "Yes. We integrate REST APIs, admin panels, databases, and payment gateways seamlessly with your existing systems.",
  },
  {
    q: "Will we get full source code ownership?",
    a: "Yes. Upon completion and handover, you receive full source code ownership and deployment documentation.",
  },
];

export default function MobileAppDevelopmentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="w-full overflow-x-hidden bg-white font-sans text-[#0B1E3A]">
      {/* 1. HERO — Exact Reference Dual Smartphone Mockup (Light Theme) */}
      <section className="relative w-full overflow-hidden bg-[#0B1E3A]/[0.04] pb-20 pt-28 text-[#0B1E3A] sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-[#142E46]/70" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B1E3A]">Home</Link>
            <BsChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/services" className="hover:text-[#0B1E3A]">Services</Link>
            <BsChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="font-semibold text-[#D0082B]">Mobile App Development</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
                <BsPhoneFill className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile App Development
              </p>
              <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1E3A] sm:text-5xl">
                Build Smart Mobile
                <br />
                Apps <span className="text-[#D0082B]">On-the-Go</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#142E46] sm:text-base">
                Stay ahead with fast, reliable Android and iOS apps built by SDV
                Edutech. From business portals to offline-ready GIS and field
                survey apps — designed for simplicity and performance.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0B1E3A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#D0082B]"
                >
                  Start Your App Project
                  <BsArrowRightShort className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center rounded-full border border-[#142E46]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1E3A] transition-colors hover:border-[#0B1E3A] hover:bg-[#0B1E3A] hover:text-white"
                >
                  All Services
                </Link>
              </div>
            </div>

            {/* Right: Dual Overlapping Tilted Smartphone Mockups */}
            <div className="relative flex items-center justify-center py-6 lg:col-span-6">
              {/* Left Tilted Phone (Splash Screen) */}
              <div className="relative z-10 h-[370px] w-[195px] -rotate-6 rounded-[34px] border-[7px] border-[#0B1E3A] bg-white p-3 shadow-[0_24px_50px_rgba(11,30,58,0.2)] sm:h-[420px] sm:w-[220px]">
                {/* Notch */}
                <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-[#0B1E3A]" />
                <div className="flex h-[calc(100%-32px)] flex-col items-center justify-center rounded-2xl bg-[#0B1E3A]/[0.04] px-4 text-center">
                  <img
                    src="/logo.png"
                    alt="SDV Edutech"
                    className="h-12 w-auto object-contain"
                  />
                  <p className="mt-4 text-xs font-extrabold text-[#0B1E3A]">
                    SDV Edutech App
                  </p>
                  <p className="mt-1 text-[10px] leading-relaxed text-[#142E46]">
                    Android · iOS · GIS &amp; Field Tools
                  </p>
                </div>
              </div>

              {/* Right Tilted Phone (App Dashboard UI) */}
              <div className="relative z-20 -ml-10 -mt-12 h-[390px] w-[205px] rotate-6 rounded-[34px] border-[7px] border-[#0B1E3A] bg-white p-3 shadow-[0_28px_60px_rgba(11,30,58,0.28)] sm:-ml-8 sm:h-[440px] sm:w-[230px]">
                {/* Notch */}
                <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-[#0B1E3A]" />
                <div className="space-y-3">
                  <div className="rounded-xl bg-[#0B1E3A] p-3.5 text-center text-white">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-white/70">
                      Projects Delivered
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-white">
                      100<span className="text-[#D0082B]">+</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#142E46]/15 bg-[#0B1E3A]/[0.03] px-3 py-2">
                    <span className="text-[10px] font-semibold text-[#142E46]">Active Clients</span>
                    <span className="rounded-full bg-[#D0082B] px-2 py-0.5 text-[10px] font-bold text-white">50+</span>
                  </div>

                  <div className="space-y-2 pt-1">
                    {[
                      { label: "Field Survey App", tag: "Live" },
                      { label: "GIS Mapping Portal", tag: "Active" },
                      { label: "Client Dashboard", tag: "iOS" },
                      { label: "Sanitation Tracker", tag: "Android" },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-lg border border-[#142E46]/10 bg-white px-2.5 py-2 shadow-sm"
                      >
                        <div className="flex items-center gap-2">
                          <span className="h-5 w-5 rounded-full bg-[#D0082B]/15 text-center text-[9px] font-bold leading-5 text-[#D0082B]">
                            •
                          </span>
                          <span className="text-[10px] font-semibold text-[#0B1E3A]">
                            {row.label}
                          </span>
                        </div>
                        <span className="text-[9px] font-bold text-[#142E46]/60">
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SPLIT — Exact Reference (Sticky Left Image + Right Stacked Cards) */}
      <section className="w-full bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-[#0B1E3A] sm:text-4xl">
              Our Mobile App <span className="text-[#D0082B]">Capabilities</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#142E46] sm:text-base">
              Clean interfaces, secure backends, and dependable performance built
              around your business goals.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Sticky Showcase Image */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#142E46]/15 bg-[#0B1E3A] shadow-[0_20px_50px_rgba(11,30,58,0.16)]">
                <img
                  src="/mobile/capabilities.png"
                  alt="Mobile App Showcase"
                  className="h-[340px] w-full object-cover sm:h-[440px]"
                />
              </div>
            </div>

            {/* Right Stacked Cards — Exact Icon+Dot Design with Solid #D0082B Hover */}
            <div className="divide-y divide-[#142E46]/15 overflow-hidden rounded-2xl border border-[#142E46]/15 bg-white lg:col-span-6">
              {offerings.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="group bg-white p-7 transition-colors duration-300 hover:bg-[#D0082B]"
                  >
                    <div className="relative inline-flex w-fit items-center">
                      <Icon
                        className="h-8 w-8 text-[#0B1E3A] transition-colors duration-300 group-hover:text-white"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute -right-1.5 -top-1 h-2.5 w-2.5 rounded-full bg-[#D0082B] transition-colors duration-300 group-hover:bg-white"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0B1E3A] transition-colors duration-300 group-hover:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#142E46] transition-colors duration-300 group-hover:text-white/95">
                      {item.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS — Exact Reference Horizontal-Ruled 01–06 Stacking Rows */}
      <section className="w-full bg-[#0B1E3A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              How We Work
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Mobile App Development Process —{" "}
              <span className="text-[#D0082B]">Clear at Every Stage</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Transparent timelines, live staging access throughout, and zero
              hidden surprises from discovery to handover.
            </p>
          </div>

          <div className="mt-14 border-b border-white/15">
            {steps.map((s, idx) => (
              <div
                key={s.num}
                className="group sticky border-t border-white/15 bg-[#0B1E3A] py-7 shadow-[0_-10px_28px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:bg-[#142E46] sm:py-8"
                style={{ top: `${96 + idx * 52}px`, zIndex: idx + 1 }}
              >
                <div className="grid grid-cols-12 items-start gap-4 sm:gap-8">
                  {/* Step Number */}
                  <div className="col-span-2 sm:col-span-2">
                    <span className="text-base font-extrabold tracking-wider text-white transition-colors duration-300 group-hover:text-[#D0082B] sm:text-lg">
                      {s.num}
                    </span>
                  </div>

                  {/* Vertical Divider + Title & Description */}
                  <div className="col-span-10 border-l border-white/25 pl-5 transition-colors duration-300 group-hover:border-[#D0082B] sm:col-span-10 sm:pl-8">
                    <h3 className="text-lg font-extrabold text-white transition-colors duration-300 group-hover:text-[#D0082B] sm:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: BsLockFill, text: "NDA Protected & Secure Codebase" },
              { icon: BsShieldFillCheck, text: "Tested Across Real Devices" },
              { icon: BsCheckCircleFill, text: "Full Source Code Ownership" },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.text} className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#142E46] px-5 py-4 text-sm font-semibold text-white">
                  <Icon className="h-5 w-5 shrink-0 text-[#D0082B]" aria-hidden="true" />
                  <span>{b.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5 THE SOLUTION — Exact Reference 3+2 Grid with Tilting Red Glow Hover */}
      <section className="w-full overflow-hidden bg-[#0B1E3A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              The Solution
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Mobile Apps Built to{" "}
              <span className="text-[#D0082B]">Convert,</span>
              <br />
              Not Just to Look Good
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
              A great-looking app that fails to generate inquiries or repeat
              usage is just an expensive prototype. We plan structure, speed,
              trust, and clear actions right from day one.
            </p>
          </div>

          {/* 3-Card Top Row */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: BsPhoneFill,
                title: "Clear primary action on every screen",
                desc: "Every screen highlights one obvious action users can take without scrolling, hunting, or guessing.",
              },
              {
                icon: BsLayersFill,
                title: "Short, focused signup flows convert better",
                desc: "Simple 3-to-4 step onboarding sequences reduce drop-offs and improve user activation rates.",
              },
              {
                icon: BsShieldFillCheck,
                title: "Trust signals placed near key decisions",
                desc: "Ratings, reviews, certifications, and security badges sit right where users decide to continue.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group rounded-2xl border border-white/10 bg-[#142E46] p-7 transition-all duration-300 ease-out hover:z-10 hover:rotate-3 hover:scale-[1.04] hover:border-[#D0082B] hover:bg-[#D0082B] hover:shadow-[0_22px_50px_rgba(208,8,43,0.45)]"
                >
                  <Icon
                    className="h-7 w-7 text-white/90 transition-transform duration-300 group-hover:scale-110 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-white/75 group-hover:text-white/95 sm:text-[13px]">
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* 2-Card Centered Bottom Row */}
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                icon: BsSpeedometer2,
                title: "Load speed treated as a conversion driver",
                desc: "Performance is engineered into every build — not added as a last-minute checkbox before launch.",
              },
              {
                icon: BsCpuFill,
                title: "Mobile experience designed before desktop",
                desc: "We design for smaller screens first so every tap target, form, and button feels effortless.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group rounded-2xl border border-white/10 bg-[#142E46] p-7 transition-all duration-300 ease-out hover:z-10 hover:-rotate-3 hover:scale-[1.04] hover:border-[#D0082B] hover:bg-[#D0082B] hover:shadow-[0_22px_50px_rgba(208,8,43,0.45)]"
                >
                  <Icon
                    className="h-7 w-7 text-white/90 transition-transform duration-300 group-hover:scale-110 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-lg font-extrabold leading-snug text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-white/75 group-hover:text-white/95 sm:text-[13px]">
                    {card.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.8 ONE CLEAR PLAN — Exact Reference Light Theme + Dual Phone Mockup */}
      <section className="relative w-full overflow-hidden bg-[#0B1E3A]/[0.03] pt-20 text-[#0B1E3A] sm:pt-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#142E46]/15 bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D0082B] shadow-sm">
            Start Your App Today
          </p>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B1E3A] sm:text-5xl">
            One clear plan.
            <br />
            <span className="text-[#D0082B]">No hassle.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#142E46]">
            Fixed pricing, live staging previews, and reliable Android &amp; iOS
            delivery — with zero hidden surprises.
          </p>

          {/* Centered Email Capture Pill Bar */}
          <form
            action="/contact"
            className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-[#142E46]/15 bg-white p-1.5 shadow-[0_12px_30px_rgba(11,30,58,0.08)]"
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              aria-label="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[#0B1E3A] placeholder:text-[#142E46]/50 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#0B1E3A] px-6 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#D0082B]"
            >
              Get Quote
            </button>
          </form>

          {/* Dual Overlapping Tilted Phones with Soft Glow */}
          <div className="relative mx-auto mt-14 flex items-end justify-center">
            <div
              className="pointer-events-none absolute -top-6 h-56 w-56 rounded-full bg-[#D0082B]/15 blur-3xl sm:h-72 sm:w-72"
              aria-hidden="true"
            />

            {/* Left Phone */}
            <div className="relative z-20 -mb-6 h-[300px] w-[170px] -rotate-6 rounded-t-[32px] border-[7px] border-b-0 border-[#0B1E3A] bg-white p-3 text-left shadow-2xl sm:h-[340px] sm:w-[195px]">
              <div className="mx-auto mb-3 h-3.5 w-14 rounded-full bg-[#0B1E3A]" />
              <div className="rounded-xl bg-[#0B1E3A] p-3 text-white">
                <p className="text-[9px] uppercase tracking-wider text-white/65">App Plan</p>
                <p className="mt-1 text-base font-extrabold">Fixed Scope</p>
              </div>
              <div className="mt-3 space-y-2">
                {["UI/UX Wireframes", "Android & iOS", "API & Admin Panel", "Live Staging"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-lg bg-[#0B1E3A]/[0.04] px-2.5 py-2">
                    <BsCheckCircleFill className="h-3 w-3 shrink-0 text-[#D0082B]" aria-hidden="true" />
                    <span className="text-[10px] font-semibold text-[#0B1E3A]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Phone */}
            <div className="relative z-10 -mb-6 -ml-8 h-[285px] w-[165px] rotate-6 rounded-t-[32px] border-[7px] border-b-0 border-[#0B1E3A] bg-white p-3 text-left shadow-2xl sm:h-[325px] sm:w-[190px]">
              <div className="mx-auto mb-3 h-3.5 w-14 rounded-full bg-[#0B1E3A]" />
              <div className="flex h-[200px] flex-col items-center justify-center rounded-2xl bg-[#D0082B]/[0.06] px-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D0082B] text-white shadow-md">
                  <BsPhoneFill className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-extrabold text-[#0B1E3A]">
                  Ready to Launch
                </p>
                <p className="mt-1 text-[10px] text-[#142E46]">
                  Google Play &amp; App Store support included
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 UNIQUE EDITORIAL BENTO SHOWCASE — Architecture & Experience */}
      <section className="relative w-full overflow-hidden bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
                <BsCpuFill className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile Architecture &amp; Craft
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-4xl">
                Built for Speed, Reliability &amp;{" "}
                <span className="text-[#D0082B]">Everyday Scale</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#142E46] sm:text-base">
              Beyond clean screens, we engineer resilient mobile ecosystems with offline sync, real-time analytics, and secure backend integration.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Showcase Image Card */}
            <div className="group relative overflow-hidden rounded-[2rem] border border-[#142E46]/12 bg-[#0B1E3A]/[0.03] lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/mobile/architecture.png"
                  alt="Isometric mobile app screens showing e-learning and analytics dashboards"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1E3A]/80 via-[#0B1E3A]/30 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#0B1E3A]/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-[#D0082B]" />
                  iOS &amp; Android Ready
                </div>
                <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-4 text-white">
                  <div>
                    <p className="text-xl font-extrabold leading-none">60 FPS</p>
                    <p className="mt-1 text-[11px] font-medium text-white/80">Smooth Native Feel</p>
                  </div>
                  <div className="h-8 w-px bg-white/25" />
                  <div>
                    <p className="text-xl font-extrabold leading-none">99.9%</p>
                    <p className="mt-1 text-[11px] font-medium text-white/80">Crash-Free Sessions</p>
                  </div>
                  <div className="h-8 w-px bg-white/25" />
                  <div>
                    <p className="text-xl font-extrabold leading-none">100%</p>
                    <p className="mt-1 text-[11px] font-medium text-white/80">Source Code Ownership</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Detailed Feature Stack */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  icon: BsCodeSquare,
                  title: "Offline-First Architecture",
                  desc: "Smart local caching and background sync keep field teams and learners productive even on low-connectivity networks.",
                },
                {
                  icon: BsSpeedometer2,
                  title: "Real-Time Dashboards & Alerts",
                  desc: "Live push notifications, activity feeds, and instant telemetry synced directly with your web admin panel.",
                },
                {
                  icon: BsShieldFillCheck,
                  title: "Enterprise-Grade Security",
                  desc: "Encrypted local storage, token-based auth, biometric login, and strict API protection built from day one.",
                },
                {
                  icon: BsLockFill,
                  title: "Store-Ready Releases",
                  desc: "Automated CI/CD pipelines, versioned rollouts, and ongoing OS compatibility updates for Play Store & App Store.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 rounded-2xl border border-[#142E46]/12 bg-white p-5 transition-all duration-300 hover:border-[#D0082B] hover:bg-[#0B1E3A] hover:shadow-xl"
                  >
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1E3A]/[0.06] text-[#0B1E3A] transition-colors duration-300 group-hover:bg-[#D0082B] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-[#0B1E3A] transition-colors duration-300 group-hover:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#142E46] transition-colors duration-300 group-hover:text-white/80 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hairline Bottom Technical Strip */}
          <div className="mt-8 grid grid-cols-2 divide-y divide-[#142E46]/12 overflow-hidden rounded-2xl border border-[#142E46]/12 bg-[#0B1E3A]/[0.02] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { label: "Cross-Platform", value: "Flutter & React Native" },
              { label: "Native Stack", value: "Kotlin & Swift" },
              { label: "Backend Sync", value: "REST & GraphQL APIs" },
              { label: "Post-Launch", value: "SLA & Updates" },
            ].map((spec) => (
              <div key={spec.label} className="px-5 py-4 text-center sm:text-left">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D0082B]">
                  {spec.label}
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#0B1E3A]">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.8 EDITORIAL ORBIT SHOWCASE — Reference Exact Layout */}
      <section className="relative w-full overflow-hidden bg-[#F8FAFC] py-20 sm:py-28">
        {/* Top-Right Circular Badge */}
        <div className="pointer-events-none absolute right-6 top-8 hidden h-24 w-24 items-center justify-center rounded-full border border-[#142E46]/15 bg-white/80 shadow-sm backdrop-blur-sm lg:flex">
          <div className="relative flex h-full w-full items-center justify-center">
            <span className="h-2.5 w-2.5 rotate-45 bg-[#D0082B]" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]">
              <defs>
                <path
                  id="orbitBadgePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-[#0B1E3A] text-[8.5px] font-bold uppercase tracking-[0.22em]">
                <textPath href="#orbitBadgePath" startOffset="0%">
                  • SDV EDUTECH • MOBILE APPS
                </textPath>
              </text>
            </svg>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered Heading + Subtext + Dual Pill CTAs */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0B1E3A] sm:text-6xl">
              A smarter app
              <span className="mt-1 block italic font-serif font-semibold text-[#D0082B]">
                for a faster future.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#142E46] sm:text-base">
              SDV Edutech helps institutions and businesses turn ideas into fast, intuitive mobile apps — built for real users and lasting growth.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1E3A] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#D0082B]"
              >
                Start your app
                <BsArrowRightShort className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="#process"
                className="inline-flex items-center gap-2 rounded-full border border-[#142E46]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B1E3A] transition-colors hover:border-[#D0082B] hover:text-[#D0082B]"
              >
                <BsSpeedometer2 className="h-4 w-4 text-[#D0082B]" aria-hidden="true" />
                See our process
              </Link>
            </div>
          </div>

          {/* Center Orbit Visual Stage */}
          <div className="relative mx-auto mt-14 min-h-[380px] max-w-5xl sm:mt-16 sm:min-h-[440px]">
            {/* Subtle Curved Connector Lines */}
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              viewBox="0 0 1000 440"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 140 120 Q 170 280 350 300"
                stroke="#142E46"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
              <path
                d="M 860 120 Q 830 280 650 300"
                stroke="#142E46"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
            </svg>

            {/* Left Floating Card */}
            <div className="z-20 mx-auto mb-6 w-full max-w-[230px] rounded-3xl border border-[#142E46]/10 bg-white p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 lg:absolute lg:-left-4 lg:top-2 lg:mx-0 lg:mb-0 lg:-rotate-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E3A] text-white">
                <BsPhoneFill className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0B1E3A]">
                Turn ideas into progress.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#142E46]">
                Plan, prototype, and launch with zero guesswork.
              </p>
            </div>

            {/* Right Floating Card */}
            <div className="z-20 mx-auto mb-6 w-full max-w-[230px] rounded-3xl border border-[#142E46]/10 bg-white p-5 shadow-xl transition-transform duration-300 hover:-translate-y-1 lg:absolute lg:-right-4 lg:top-6 lg:mx-0 lg:mb-0 lg:rotate-3">
              <div className="flex -space-x-2">
                {["A", "S", "R"].map((letter, idx) => (
                  <span
                    key={letter}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${
                      idx === 0 ? "bg-[#0B1E3A]" : idx === 1 ? "bg-[#D0082B]" : "bg-[#142E46]"
                    }`}
                  >
                    {letter}
                  </span>
                ))}
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#0B1E3A]/[0.08] text-xs font-bold text-[#0B1E3A]">
                  +
                </span>
              </div>
              <h3 className="mt-4 text-base font-extrabold leading-snug text-[#0B1E3A]">
                Synced, anytime, anywhere.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#142E46]">
                Seamless experience across Android, iOS &amp; web.
              </p>
            </div>

            {/* Central Mobile Showcase with Floating Glass Orbit Pills */}
            <div className="relative mx-auto flex max-w-xl items-center justify-center">
              <div className="relative w-full overflow-hidden rounded-[2.25rem] border border-[#142E46]/12 bg-white p-2 shadow-2xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.75rem]">
                  <img
                    src="/mobile/ecosystem.png"
                    alt="Orbiting mobile application interfaces by SDV Edutech"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1E3A]/45 via-transparent to-transparent" />
                </div>
              </div>

              {/* Orbiting Glass Chip 1 */}
              <div className="absolute -left-3 bottom-14 hidden rounded-2xl border border-white/70 bg-white/85 px-4 py-2.5 shadow-lg backdrop-blur-md sm:flex sm:items-center sm:gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D0082B] text-white">
                  <BsSpeedometer2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#0B1E3A]">Speed</p>
                  <p className="text-[10px] text-[#142E46]">60 FPS native feel</p>
                </div>
              </div>

              {/* Orbiting Glass Chip 2 */}
              <div className="absolute -right-3 top-12 hidden rounded-2xl border border-white/70 bg-white/85 px-4 py-2.5 shadow-lg backdrop-blur-md sm:flex sm:items-center sm:gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1E3A] text-white">
                  <BsShieldFillCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#0B1E3A]">Security</p>
                  <p className="text-[10px] text-[#142E46]">Encrypted by default</p>
                </div>
              </div>
            </div>

            {/* Bottom Corner Trust & Tagline */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row lg:mt-10">
              <div className="text-center sm:text-left">
                <p className="text-xs font-medium text-[#142E46]">
                  Trusted by <span className="font-extrabold text-[#0B1E3A]">120+</span> organizations &amp; schools.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#142E46]">
                <span className="h-px w-6 bg-[#D0082B]" />
                <span>Less chaos. More clarity.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.9 INTEGRATIONS ARCH — Exact Reference Semi-Circular Layout */}
      <section className="relative w-full overflow-hidden bg-[#FAF9F6] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative mx-auto flex flex-col items-center justify-center lg:min-h-[430px] lg:pt-28">
            {/* Desktop Semi-Circular Arch of Circular Tool Badges */}
            <div className="pointer-events-none hidden lg:block" aria-hidden="true">
              {[
                { icon: BsGlobe, color: "#0B1E3A", label: "Webhooks" },
                { icon: BsChatDotsFill, color: "#D0082B", label: "Chat" },
                { icon: BsCalendarEventFill, color: "#142E46", label: "Calendar" },
                { icon: BsBellFill, color: "#D0082B", label: "Push" },
                { icon: BsCreditCard2FrontFill, color: "#0B1E3A", label: "Payments" },
                { icon: BsGeoAltFill, color: "#D0082B", label: "Maps" },
                { icon: BsPhoneFill, color: "#FFFFFF", label: "SDV Core", center: true },
                { icon: BsCloudFill, color: "#0B1E3A", label: "Cloud" },
                { icon: BsDatabaseFill, color: "#142E46", label: "Database" },
                { icon: BsGraphUpArrow, color: "#D0082B", label: "Analytics" },
                { icon: BsShieldFillCheck, color: "#0B1E3A", label: "Auth" },
                { icon: BsCodeSquare, color: "#142E46", label: "APIs" },
                { icon: BsLayersFill, color: "#D0082B", label: "CRM" },
              ].map((item, idx, arr) => {
                const Icon = item.icon;
                const progress = idx / (arr.length - 1);
                const angleRad = Math.PI * (0.96 - progress * 0.92);
                const rx = 440;
                const ry = 275;
                const x = Math.round(Math.cos(angleRad) * rx * 100) / 100;
                const y = Math.round(Math.sin(angleRad) * ry * 100) / 100;
                const leftVal =
                  x >= 0 ? `calc(50% + ${x}px)` : `calc(50% - ${Math.abs(x)}px)`;
                const topVal = `${Math.round((320 - y) * 100) / 100}px`;
                return (
                  <div
                    key={item.label}
                    style={{
                      left: leftVal,
                      top: topVal,
                    }}
                    className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:-translate-y-[58%] hover:scale-110 ${
                      item.center
                        ? "h-20 w-20 bg-[#0B1E3A] ring-4 ring-white"
                        : "h-14 w-14 border border-[#142E46]/10 bg-white"
                    }`}
                    title={item.label}
                  >
                    <Icon
                      className={item.center ? "h-8 w-8" : "h-6 w-6"}
                      style={{ color: item.color }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Mobile / Tablet Compact Icon Row */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:hidden">
              {[
                { icon: BsGlobe, color: "#0B1E3A" },
                { icon: BsCreditCard2FrontFill, color: "#D0082B" },
                { icon: BsGeoAltFill, color: "#142E46" },
                { icon: BsPhoneFill, color: "#FFFFFF", center: true },
                { icon: BsCloudFill, color: "#0B1E3A" },
                { icon: BsDatabaseFill, color: "#D0082B" },
                { icon: BsGraphUpArrow, color: "#142E46" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <span
                    key={i}
                    className={`flex items-center justify-center rounded-full shadow-md ${
                      item.center
                        ? "h-14 w-14 bg-[#0B1E3A]"
                        : "h-11 w-11 border border-[#142E46]/10 bg-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" style={{ color: item.color }} aria-hidden="true" />
                  </span>
                );
              })}
            </div>

            {/* Center Content Inside Arch */}
            <div className="relative z-10 mx-auto max-w-xl text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#142E46]/70">
                Integrations
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1E3A] sm:text-5xl">
                Connect your app to the tools you already use.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#142E46] sm:text-base">
                Link your CRM, payment gateways, maps, notifications, and analytics directly into one seamless mobile experience.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D0082B] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0B1E3A]"
                >
                  Explore integrations
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#142E46]/15 bg-white px-6 py-3 text-sm font-semibold text-[#0B1E3A] shadow-sm transition-colors hover:border-[#D0082B] hover:text-[#D0082B]"
                >
                  Talk to our team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ + CTA */}
      <section className="w-full bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-[#0B1E3A] sm:text-4xl">
            Frequently Asked <span className="text-[#D0082B]">Questions</span>
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="overflow-hidden rounded-2xl border border-[#142E46]/15 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className={`text-sm font-bold sm:text-base ${isOpen ? "text-[#D0082B]" : "text-[#0B1E3A]"}`}>
                      {item.q}
                    </span>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-[#D0082B] text-white" : "border border-[#142E46]/20 text-[#0B1E3A]"}`}>
                      {isOpen ? <BsDashLg className="h-3.5 w-3.5" /> : <BsPlusLg className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="border-t border-[#142E46]/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#142E46]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#0B1E3A] px-8 py-10 text-center text-white sm:flex-row sm:text-left">
            <div>
              <h3 className="text-2xl font-extrabold">Have a mobile app idea?</h3>
              <p className="mt-1 text-sm text-white/80">Get a clear plan and fixed quote within 24 hours.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D0082B] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1E3A]"
            >
              Contact Us
              <BsArrowRightShort className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

