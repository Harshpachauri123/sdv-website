"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BsArrowRightShort,
  BsAwardFill,
  BsCheckCircleFill,
  BsCompassFill,
  BsDisplayFill,
  BsHeartFill,
  BsLightbulbFill,
  BsRocketTakeoffFill,
  BsShieldFillCheck,
} from "react-icons/bs";

// const stats = [
//   { label: "Projects Delivered", value: "100+" },
//   { label: "Team Members", value: "150+" },
//   { label: "Industries Served", value: "12+" },
//   { label: "Active Clients", value: "50+" },
//   { label: "Years in Business", value: "4+" },
//   { label: "Support Care", value: "24/7" },
// ];

const values = [
  { icon: BsShieldFillCheck, title: "Integrity", description: "Integrity in every commitment." },
  { icon: BsAwardFill, title: "Quality", description: "Quality in every detail." },
  { icon: BsHeartFill, title: "Client Focus", description: "Client focus in every decision." },
  { icon: BsLightbulbFill, title: "Innovation", description: "Innovation in the way we work." },
];

const whatWeDo = [
  {
    title: "Custom Software & Web Development",
    description:
      "Reliable websites, portals, and business software designed around how your team actually works — clean, fast, and built to scale.",
    image: "/work/work-flow1.jpg",
    href: "/services",
  },
  {
    title: "GIS Mapping & Survey Management",
    description:
      "Accurate field data collection, validation, and spatial maps that turn location data into clear planning decisions.",
    image: "/work/work-flow4.jpg",
    href: "/services",
  },
  {
    title: "Digital Marketing & IT Support",
    description:
      "Practical SEO, UI/UX design, and dedicated technical teams that keep your brand growing smoothly online.",
    image: "/work/work-flow6.jpg",
    href: "/services",
  },
];

const whyChooseUs = [
  "Solutions tailored to your needs",
  "Skilled and dedicated professionals",
  "Clear communication and timely delivery",
  "Transparent pricing",
  "Support after delivery",
];

const team = [
  {
    name: "Founder & CEO",
    role: "Leadership",
    bio: "Leads the company's vision and makes sure every client gets real value.",
    image: "/testimonial-image/test1.jfif",
  },
  {
    name: "Operations Manager",
    role: "Operations",
    bio: "Keeps projects organised, on schedule and up to our quality standards.",
    image: "/testimonial-image/test2.jfif",
  },
  {
    name: "Technical Lead",
    role: "Engineering",
    bio: "Turns client requirements into reliable, practical solutions.",
    image: "/testimonial-image/test3.jfif",
  },
  {
    name: "Client Relations Manager",
    role: "Client Success",
    bio: "Your point of contact for questions, updates and support.",
    image: "/testimonial-image/test4.jfif",
  },
  {
    name: "Operations Manager",
    role: "Operations",
    bio: "Plans every project carefully and makes sure delivery stays smooth, timely and reliable.",
    image: "/testimonial-image/test2.jfif",
  },
  {
    name: "Technical Lead",
    role: "Engineering",
    bio: "Builds and tests our smart solutions so they are easy to use and dependable.",
    image: "/testimonial-image/test3.jfif",
  },
  {
    name: "Client Relations Manager",
    role: "Client Success",
    bio: "Understands client needs and provides guidance and support from first call to after delivery.",
    image: "/testimonial-image/test4.jfif",
  },
];

const showcaseSlides = [
  { src: "/highlights/sanitation.jpg", alt: "Sanitation & Public Services" },
  { src: "/highlights/gis-mapping.jpg", alt: "GIS Mapping Platform" },
  { src: "/highlights/smart-classroom.jpg", alt: "SDV Edutech Solutions" },
  { src: "/highlights/custom-software.jpg", alt: "Custom Software" },
  { src: "/highlights/it-consulting.jpg", alt: "IT Consulting" },
];

const heroCards = [
  {
    eyebrow: "Our Mission",
    titleBefore: "Practical",
    highlight: "Solutions",
    titleAfter: "That Work",
    desc: "We provide high-quality services that help clients work smarter and grow with confidence.",
    badgeValue: "4+",
    badgeLabel: "Years",
    image: "/work/work-flow7.jpg",
    cta: "Our Services",
    href: "/services",
    accentBg: "bg-[#142E46]",
  },
  {
    eyebrow: "GIS & Data",
    titleBefore: "Smart",
    highlight: "Mapping",
    titleAfter: "& Surveys",
    desc: "Accurate field data collection, validation, and spatial dashboards for better planning.",
    badgeValue: "50+",
    badgeLabel: "Clients",
    image: "/work/work-flow2.jpg",
    cta: "Explore GIS",
    href: "/services",
    accentBg: "bg-[#0B1E3A]",
  },
  {
    eyebrow: "About SDV Edutech",
    titleBefore: "Let's",
    highlight: "Build",
    titleAfter: "Your Future",
    desc: "Your goals. Our expertise. Real results. Reliable software, web, and GIS solutions built for growth.",
    badgeValue: "100+",
    badgeLabel: "Projects",
    image: "/work/work-flow3.jpg",
    cta: "Contact Us",
    href: "/contact",
    accentBg: "bg-white",
  },
  {
    eyebrow: "Engineering",
    titleBefore: "Custom",
    highlight: "Software",
    titleAfter: "Systems",
    desc: "Fast, scalable websites, portals, and business tools tailored around your daily workflow.",
    badgeValue: "150+",
    badgeLabel: "Team",
    image: "/work/work-flow4.jpg",
    cta: "View Work",
    href: "/gallery",
    accentBg: "bg-[#0B1E3A]",
  },
  {
    eyebrow: "Public Impact",
    titleBefore: "Cleaner",
    highlight: "Smarter",
    titleAfter: "Communities",
    desc: "Supporting sanitation programmes, digital records, and local governance across India.",
    badgeValue: "24/7",
    badgeLabel: "Support",
    image: "/work/work-flow5.jpg",
    cta: "Get In Touch",
    href: "/contact",
    accentBg: "bg-[#D0082B]",
  },
];

export default function AboutPage() {
  const [activeHero, setActiveHero] = useState(2);
  const [activeHighlight, setActiveHighlight] = useState(2);

  const prevHighlight = () =>
    setActiveHighlight((c) => (c - 1 + showcaseSlides.length) % showcaseSlides.length);
  const nextHighlight = () =>
    setActiveHighlight((c) => (c + 1) % showcaseSlides.length);

  // Auto-advance "Our Work & Highlights" carousel every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHighlight((c) => (c + 1) % showcaseSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const [scrollProgress, setScrollProgress] = useState(0);
  const stickyOuterRef = useRef<HTMLDivElement>(null);
  const stickyViewportRef = useRef<HTMLDivElement>(null);
  const cardTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateHorizontalScroll = () => {
      const outer = stickyOuterRef.current;
      const viewport = stickyViewportRef.current;
      const track = cardTrackRef.current;
      if (!outer || !viewport || !track) return;

      const outerRect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, outer.offsetHeight - viewport.offsetHeight);
      const progress = Math.max(0, Math.min(1, -outerRect.top / scrollable));

      const sidePadding = window.innerWidth >= 640 ? 48 : 24;
      const maxTranslate = Math.max(
        0,
        track.scrollWidth - viewport.clientWidth + sidePadding
      );

      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;

      // Apply smooth curved arc + subtle tilt to each card based on distance from viewport center
      const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
      const cards = track.querySelectorAll<HTMLElement>("[data-sticky-card]");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const normalized = Math.max(
          -1.6,
          Math.min(1.6, (cardCenter - viewportCenter) / (viewport.clientWidth * 0.5))
        );
        const arcY = normalized * normalized * 78;
        const tilt = normalized * 12;
        const scale = 1 - Math.min(0.14, Math.abs(normalized) * 0.07);
        card.style.transform = `translate3d(0, ${arcY}px, 0) rotate(${tilt}deg) scale(${scale})`;
      });

      setScrollProgress(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateHorizontalScroll);
    };

    const resizeObserver = new ResizeObserver(onScroll);
    if (stickyViewportRef.current) resizeObserver.observe(stickyViewportRef.current);
    if (cardTrackRef.current) resizeObserver.observe(cardTrackRef.current);

    updateHorizontalScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="w-full overflow-x-clip bg-white font-sans text-[#0B1E3A]">
      {/* 1. HERO — Intro Heading */}
      <section className="relative w-full bg-[#0B1E3A]/[0.04] pb-2 pt-28 sm:pb-4 sm:pt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Centered Hero Heading (SDV Edutech Content) */}
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1E3A] sm:text-5xl">
              Your goals, <span className="text-[#D0082B]">our expertise</span>
              <br />
              Built for real results
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#142E46] sm:text-base">
              SDV Edutech Private Limited partners with businesses, schools, and
              local bodies across India to deliver custom software, GIS
              platforms, responsive websites, and dependable digital services.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D0082B] px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0B1E3A]"
              >
                Work With Our Team
                <BsArrowRightShort className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1b. STICKY HORIZONTAL SCROLL ON VERTICAL SCROLL — Showcase Cards */}
      <div
        ref={stickyOuterRef}
        className="relative w-full bg-[#0B1E3A]/[0.04]"
        style={{ height: `${heroCards.length * 40}vh` }}
      >
        <div
          ref={stickyViewportRef}
          className="sticky top-0 flex h-[78vh] min-h-[540px] w-full flex-col justify-start overflow-hidden pt-16 sm:pt-20"
        >
          <div
            ref={cardTrackRef}
            className="flex flex-nowrap items-stretch gap-6 px-6 will-change-transform sm:gap-8 sm:px-12"
          >
            {heroCards.map((card, idx) => (
              <div
                key={card.eyebrow}
                data-sticky-card
                className="flex min-h-[340px] w-[86vw] max-w-[540px] shrink-0 items-center overflow-hidden rounded-2xl border border-[#142E46]/15 bg-white p-6 shadow-[0_24px_60px_rgba(11,30,58,0.14)] will-change-transform sm:min-h-[360px] sm:w-[500px] sm:p-8"
              >
                <div className="grid w-full grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  {/* Left Content */}
                  <div className="sm:col-span-6">
                    <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D0082B]">
                      <span className="text-[#0B1E3A]/35">0{idx + 1}</span>
                      {card.eyebrow}
                    </p>
                    <h2 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-[1.75rem]">
                      {card.titleBefore}{" "}
                      <span className="text-[#D0082B]">{card.highlight}</span>{" "}
                      {card.titleAfter}
                    </h2>
                    <p className="mt-3 text-xs leading-relaxed text-[#142E46] sm:text-[13px]">
                      {card.desc}
                    </p>
                    <div className="mt-5">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1 rounded-full bg-[#D0082B] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0B1E3A]"
                      >
                        {card.cta}
                        <BsArrowRightShort className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Image */}
                  <div className="relative hidden justify-center sm:col-span-6 sm:flex">
                    <div
                      className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#0B1E3A]/10"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-[#D0082B]/15"
                      aria-hidden="true"
                    />
                    <div className="relative w-full overflow-hidden rounded-xl border-2 border-white bg-[#142E46] shadow-md">
                      <img
                        src={card.image}
                        alt={card.eyebrow}
                        className="h-60 w-full origin-top scale-[1.14] object-cover object-top sm:h-64"
                      />
                      <div className="absolute left-2 top-2 rounded-lg bg-[#D0082B] px-2.5 py-1 text-white shadow">
                        <p className="text-xs font-extrabold leading-none">
                          {card.badgeValue}
                        </p>
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-white/90">
                          {card.badgeLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Horizontal Scroll Progress Indicator */}
          <div className="mx-auto mt-10 flex w-48 items-center gap-3 sm:w-64">
            <span className="text-[11px] font-bold text-[#0B1E3A]/60">01</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#0B1E3A]/15">
              <div
                className="h-full rounded-full bg-[#D0082B] transition-transform duration-75 ease-out origin-left"
                style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }}
              />
            </div>
            <span className="text-[11px] font-bold text-[#0B1E3A]/60">
              0{heroCards.length}
            </span>
          </div>
        </div>
      </div>

      <section className="hidden">
        <div>

          {/* 6-Column Stats Strip (Reference Image 2 Style — Light Theme)
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 divide-y divide-[#142E46]/15 rounded-2xl border border-[#142E46]/15 bg-white px-4 py-6 shadow-sm sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.label} className="px-3 py-3 text-center lg:py-1">
                <p className="text-2xl font-extrabold tracking-tight text-[#0B1E3A] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#142E46]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* 2. OUR STORY — Exact Reference Design (Left Circle + Vertical Bar + Navy Block + Right Content) */}
      <section className="relative w-full overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Circular Image + Geometric Accents */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative flex items-center">
                {/* Main Circular Illustration */}
                <div className="relative h-72 w-72 overflow-hidden rounded-full border border-[#142E46]/10 bg-white shadow-[0_20px_50px_rgba(11,30,58,0.12)] sm:h-[360px] sm:w-[360px]">
                  <img
                    src="/our-story-illustration.jpg"
                    alt="SDV Edutech Pvt. Ltd."
                    className="h-full w-full object-contain p-2"
                  />
                </div>


              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
                <span className="h-[2px] w-6 bg-[#D0082B]" aria-hidden="true" />
                About the Company
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-4xl">
                SDV Edutech <span className="text-[#D0082B]">Pvt. Ltd.</span>
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#142E46] sm:text-[15px]">
                <p>
                  Behind every lasting company is a clear thought, purpose,
                  and story that shapes its goals. Founded in 2021 with that mindset,
                  SDV Edutech Pvt. Ltd. is a multidisciplinary technology and
                  consultancy company. Over the past four years, we have delivered
                  government IT, Solid Waste Management (SWM), GIS surveys,
                  consultancy services, and other public-sector projects.
                </p>
                <p>
                  Alongside our public-sector work, we provide end-to-end
                  IT solutions for private-sector clients—from planning and
                  development to deployment and ongoing support—so your
                  organization is not just ready for the future, it is already there.
                </p>
                <p>
                  By bringing technology and skilled manpower together responsibly,
                  we solve real operational challenges for our clients.
                  Over the last four years, these projects have also enabled us to
                  create numerous employment opportunities.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D0082B] px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0B1E3A]"
                >
                  Explore Our Solutions
                  <BsArrowRightShort className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION — Reference Image 3 (Zig-Zag Editorial + Curved Red SVG Line) */}
      <section className="relative w-full overflow-hidden bg-white py-16 sm:py-24">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Decorative Curved Connecting SVG Line (Desktop) */}
          <svg
            viewBox="0 0 1000 420"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-[420px] w-full -translate-y-1/2 lg:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 760 80 C 620 60, 520 180, 580 230 C 640 280, 480 220, 360 280 C 260 330, 250 380, 240 400"
              stroke="#D0082B"
              strokeWidth="2.5"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <circle cx="760" cy="80" r="6" fill="#D0082B" />
            <circle cx="240" cy="400" r="6" fill="#D0082B" />
          </svg>

          {/* Row 1: Mission Copy Left + Photo Right */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
                Mission &amp; Vision
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0B1E3A] sm:text-4xl">
                Mission
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#142E46] sm:text-[15px]">
                To empower public infrastructure, private businesses, and communities through innovative,
                scalable IT, SWM, and GIS solutions alongside sustained employment generation.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  { title: "Practical innovation:", text: "Solutions that solve real problems." },
                  { title: "Quality delivery:", text: "Reliable products and careful execution." },
                  { title: "Client growth:", text: "Support that helps you get more from your investment." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 text-sm text-[#142E46]">
                    <BsCheckCircleFill className="mt-0.5 h-4 w-4 shrink-0 text-[#D0082B]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0B1E3A]">{item.title}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end lg:col-span-6">
              <div className="relative w-full max-w-sm rounded-xl bg-[#D0082B]/10 p-3">
                <img
                  src="/work/mission.png"
                  alt="Our Mission"
                  className="h-64 w-full rounded-lg object-cover shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Photo Left + Vision Copy Right */}
          <div className="relative z-10 mt-16 grid grid-cols-1 items-center gap-10 lg:mt-24 lg:grid-cols-12">
            <div className="order-2 flex justify-start lg:order-1 lg:col-span-6">
              <div className="relative w-full max-w-sm rounded-xl bg-[#0B1E3A]/10 p-3">
                <img
                  src="/work/vision.png"
                  alt="Our Vision"
                  className="h-64 w-full rounded-lg object-cover shadow-md"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-8">
              <h3 className="text-2xl font-extrabold leading-tight text-[#0B1E3A] sm:text-4xl">
                Vision
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#142E46] sm:text-[15px]">
                To deliver
                efficient, accurate, and dependable technology, GIS survey, consultancy, and end-to-end IT solutions for government departments and private enterprises while creating meaningful employment opportunities.
              </p>

              <ul className="mt-5 space-y-2.5">
                {[
                  { title: "Trust:", text: "Honest advice and transparent commitments." },
                  { title: "Excellence:", text: "Continuous improvement in all we do." },
                  { title: "Lasting partnerships:", text: "Support that continues after delivery." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5 text-sm text-[#142E46]">
                    <BsCheckCircleFill className="mt-0.5 h-4 w-4 shrink-0 text-[#D0082B]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0B1E3A]">{item.title}</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>


        </div>
      </section>

      {/* 3.5 OUR JOURNEY & THE ROAD AHEAD — Exact Reference Dark Section */}
      <section className="w-full bg-[#0B1E3A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Centered Heading */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Journey and the{" "}
              <span className="text-[#D0082B]">Road Ahead</span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Side: Tall Founder Card */}
            <div className="lg:col-span-5">
              <div className="group relative h-[460px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#142E46] shadow-2xl sm:h-[520px]">
                <img
                  src="/testimonial-image/test1.jfif"
                  alt="Founder & CEO, SDV Edutech Pvt. Ltd."
                  className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                {/* Bottom Readability Gradient */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1E3A] via-[#0B1E3A]/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="text-xl font-extrabold text-white">
                    Founder &amp; CEO
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#D0082B]">
                    SDV Edutech Pvt. Ltd.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-sm">
                    &ldquo;We started SDV Edutech to make useful, dependable technology a part of everyday public services and business operations. Our aim is simple: build solutions people can rely on while creating meaningful employment opportunities.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: 3 Journey Blocks */}
            <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
              {[
                {
                  icon: BsCompassFill,
                  title: "Where it all began",
                  desc: "Since 2021, SDV Edutech has been helping organizations with technology, geospatial intelligence, and data-driven solutions that support sustainable growth.",
                },
                {
                  icon: BsDisplayFill,
                  title: "Delivering across public and private sectors",
                  desc: "Over the past four years, we have executed government IT, Solid Waste Management (SWM), and other public-sector projects, provided end-to-end IT solutions to private-sector clients, and created numerous employment opportunities.",
                },
                {
                  icon: BsRocketTakeoffFill,
                  title: "Where we're going",
                  desc: "We aim to be a trusted technology partner for government IT, SWM, and end-to-end digital solutions, known for quality, innovation, long-term support, and job creation.",
                },
              ].map((block) => {
                const Icon = block.icon;
                return (
                  <div
                    key={block.title}
                    className="group rounded-2xl border border-white/10 bg-[#142E46]/45 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D0082B] hover:bg-[#D0082B] hover:shadow-[0_16px_34px_rgba(208,8,43,0.35)]"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#0B1E3A] text-white transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
                      {block.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80 transition-colors duration-300 group-hover:text-white">
                      {block.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MEET OUR TEAM — Exact Reference Tall Pill Cutouts in Single Row */}
      <section className="w-full overflow-hidden bg-[#0B1E3A] py-10 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Our <span className="text-[#D0082B]">Team</span>
            </h2>
            <p className="mt-2 text-sm text-white/75 sm:text-base">
              The people behind your success — strategy, technical skill and
              customer care.
            </p>
          </div>

          {/* Continuously Scrolling Row of Tall Pill Portrait Cutouts */}
          <div className="mt-14 overflow-hidden pb-8 pt-6">
            <div className="team-track-marquee flex w-max items-center gap-5 sm:gap-7">
              {[...team, ...team].map((member, index) => (
                <article
                  key={`${member.name}-${index}`}
                  className={`group relative h-[300px] w-[150px] shrink-0 overflow-hidden rounded-full border-2 border-white/15 bg-[#142E46] shadow-2xl transition-all duration-300 hover:z-10 hover:scale-105 hover:border-[#D0082B] sm:h-[340px] sm:w-[175px] ${index % 2 === 0 ? "-translate-y-4" : "translate-y-4"
                    }`}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Hover Name & Role Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0B1E3A]/95 via-[#0B1E3A]/40 to-transparent p-4 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D0082B]">
                      {member.role}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold leading-tight text-white">
                      {member.name}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>





      {/* 4. WHAT WE DO — Reference Image 5 (Alternating Diamond/Tilted Photos + Copy) */}
      <section className="w-full border-y border-[#142E46]/10 bg-[#0B1E3A]/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#0B1E3A] sm:text-4xl">
              Services built for{" "}
              <span className="text-[#D0082B]">real impact.</span>
            </h2>
          </div>

          {whatWeDo.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
              >
                <div className={`${isReversed ? "lg:order-2 lg:col-span-6 lg:pl-8" : "lg:col-span-6"}`}>
                  <h3 className="text-2xl font-extrabold leading-snug text-[#0B1E3A] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#142E46] sm:text-base">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#D0082B] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0B1E3A]"
                  >
                    Read More
                    <BsArrowRightShort className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className={`flex justify-center ${isReversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}`}>
                  <div className="relative h-56 w-56 rotate-3 overflow-hidden rounded-3xl border-4 border-white bg-[#142E46] shadow-xl ring-8 ring-[#D0082B]/10 transition-transform duration-300 hover:rotate-0 sm:h-64 sm:w-64">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Why Choose Us Checklist */}
          <div className="rounded-3xl bg-[#0B1E3A] p-8 text-white shadow-xl sm:p-10">
            <h3 className="text-center text-2xl font-extrabold sm:text-3xl">
              Why Choose <span className="text-[#D0082B]">SDV Edutech?</span>
            </h3>
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseUs.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#142E46]/70 px-4 py-3 text-sm font-medium text-white"
                >
                  <BsCheckCircleFill className="h-4 w-4 shrink-0 text-[#D0082B]" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* 6. OUR WORK & HIGHLIGHTS — Exact Reference Center-Focus Blurred Carousel */}
      <section className="w-full overflow-hidden bg-[#0B1E3A] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Our Work &amp; <span className="text-[#D0082B]">Highlights</span>
          </h2>
          <p className="mt-2 text-sm text-white/75">
            Discover → Plan → Deliver → Support
          </p>

          <div className="relative mt-12 flex h-[380px] items-center justify-center sm:h-[440px]">
            {/* Left Circular Arrow */}
            <button
              type="button"
              onClick={prevHighlight}
              aria-label="Previous highlight"
              className="absolute left-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#0B1E3A]/60 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:border-[#D0082B] hover:bg-[#D0082B] sm:left-[18%] lg:left-[28%]"
            >
              &#8249;
            </button>

            {/* Right Circular Arrow */}
            <button
              type="button"
              onClick={nextHighlight}
              aria-label="Next highlight"
              className="absolute right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#0B1E3A]/60 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:border-[#D0082B] hover:bg-[#D0082B] sm:right-[18%] lg:right-[28%]"
            >
              &#8250;
            </button>

            {/* Cards */}
            <div className="relative flex w-full items-center justify-center">
              {showcaseSlides.map((slide, idx) => {
                const len = showcaseSlides.length;
                let offset = idx - activeHighlight;
                if (offset > len / 2) offset -= len;
                if (offset < -len / 2) offset += len;

                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);

                return (
                  <div
                    key={slide.alt}
                    onClick={() => !isCenter && setActiveHighlight(idx)}
                    role={isCenter ? undefined : "button"}
                    tabIndex={isCenter ? undefined : 0}
                    onKeyDown={(e) => {
                      if (!isCenter && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setActiveHighlight(idx);
                      }
                    }}
                    style={{
                      transform: `translateX(${offset * 290}px) scale(${isCenter ? 1 : 0.88})`,
                      zIndex: 20 - absOffset * 5,
                      opacity: isCenter ? 1 : absOffset === 1 ? 0.5 : 0.25,
                    }}
                    className={`group absolute overflow-hidden rounded-2xl border border-white/15 bg-[#142E46] shadow-2xl transition-all duration-500 ease-out ${isCenter
                      ? "h-[360px] w-[260px] sm:h-[420px] sm:w-[320px]"
                      : "h-[320px] w-[240px] cursor-pointer blur-[3px] hover:opacity-75 sm:h-[360px] sm:w-[270px]"
                      }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className={`h-full w-full object-cover grayscale transition-all duration-500 ${isCenter ? "group-hover:grayscale-0" : ""
                        }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1E3A]/90 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    {isCenter && (
                      <h3 className="absolute inset-x-4 bottom-5 text-center text-lg font-extrabold text-white sm:text-xl">
                        {slide.alt}
                      </h3>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. LET'S WORK TOGETHER CTA */}
      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#142E46]/15 bg-[#0B1E3A]/[0.03] px-8 py-12 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B1E3A] sm:text-3xl">
                Let&apos;s Work <span className="text-[#D0082B]">Together</span>
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#142E46] sm:text-base">
                Have a project in mind? Tell us what you need, and we&apos;ll
                help you find the right solution.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D0082B] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#0B1E3A]"
            >
              Contact Us
              <BsArrowRightShort
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
