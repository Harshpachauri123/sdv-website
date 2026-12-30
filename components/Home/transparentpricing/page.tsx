"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiLock,
  FiFileText,
  FiRefreshCw,
  FiShield,
} from "react-icons/fi";

// Category Tabs
const categories = [
  { id: "website", label: "Website" },
  { id: "software", label: "Software" },
  { id: "seo", label: "SEO" },
];

type PricingPlan = {
  badge: string;
  popularTag?: string;
  accent?: "violet" | "green";
  price: string;
  period: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  isPopular: boolean;
  included: string[];
  notIncluded: string[];
};

// Website Pricing Cards Data
const websitePricingData: PricingPlan[] = [
  {
    badge: "BASIC",
    price: "₹25,000",
    period: "one-time",
    description: "Everything you need to get your business online — clean, fast, mobile-ready.",
    ctaText: "Get Basic",
    ctaHref: "/packages/website/basicpackage",
    isPopular: false,
    included: [
      "5 custom designed pages",
      "Mobile responsive design",
      "Contact form + WhatsApp button",
      "Basic on-page SEO",
      "Google Analytics setup",
      "1 month free support",
    ],
    notIncluded: ["Blog / CMS", "E-commerce / payments"],
  },
  {
    badge: "STANDARD",
    popularTag: "MOST POPULAR",
    price: "₹50,000",
    period: "one-time",
    description: "Full business website with CMS, advanced SEO, analytics, and lead capture.",
    ctaText: "Get Standard",
    ctaHref: "/packages/website/standardpackage",
    isPopular: true,
    included: [
      "Up to 10 custom pages",
      "Full CMS — edit anything",
      "Advanced SEO + schema markup",
      "GA4 + Search Console setup",
      "Lead capture with CRM",
      "3 months free support",
      "Progressive Web App (PWA)",
    ],
    notIncluded: ["E-commerce / payments"],
  },
  {
    badge: "DYNAMIC",
    price: "₹90,000",
    period: "one-time",
    description: "Full web application — e-commerce, booking systems, user portals, and integrations.",
    ctaText: "Get Dynamic",
    ctaHref: "/packages/website/dynamicpackage",
    isPopular: false,
    included: [
      "Unlimited pages",
      "E-commerce + payment gateway",
      "Booking / appointment system",
      "Multi-role user accounts",
      "Admin dashboard",
      "6 months free support",
      "Third-party integrations",
      "Cloud deployment on AWS",
    ],
    notIncluded: [],
  },
];

const softwarePricingData: PricingPlan[] = [
  {
    badge: "BASIC",
    accent: "violet",
    price: "₹50,000",
    period: "one-time",
    description:
      "A focused software module built around your core business workflow.",
    ctaText: "Get Basic",
    ctaHref: "/packages/software/basicsoftwarepakage",
    isPopular: false,
    included: [
      "1 custom software module",
      "Role-based user access",
      "Admin panel and dashboard",
      "Reports and data export",
      "REST API",
      "2 months of support",
    ],
    notIncluded: ["Multiple modules", "Mobile app"],
  },
  {
    badge: "PREMIUM",
    popularTag: "FULL PLATFORM",
    accent: "violet",
    price: "₹2,00,000",
    period: "one-time",
    description:
      "Multi-module enterprise platform — ERP, CRM, SaaS — built for scale and security.",
    ctaText: "Get Premium",
    ctaHref: "/packages/software/premiumpackage",
    isPopular: true,
    included: [
      "Multi-module platform",
      "Multi-role & multi-branch",
      "Payment gateway integration",
      "Third-party API integrations",
      "AWS/GCP cloud deployment",
      "CI/CD + automated backups",
      "Security audit + compliance",
      "6 months dedicated support",
    ],
    notIncluded: [],
  },
];

const seoPricingData: PricingPlan[] = [
  {
    badge: "BASIC",
    accent: "green",
    price: "₹15,000",
    period: "per month · minimum 3 months",
    description:
      "Build a solid search foundation with technical fixes, local SEO, and monthly reporting.",
    ctaText: "Get Basic",
    ctaHref: "/packages/digitalmarketing/basicseo",
    isPopular: false,
    included: [
      "10 tracked keywords",
      "Technical SEO audit",
      "On-page SEO for 10 pages",
      "Google Business Profile",
      "5 backlinks per month",
      "Monthly SEO report",
    ],
    notIncluded: ["Blog content writing", "Advanced link building"],
  },
  {
    badge: "ADVANCED",
    popularTag: "FOR COMPETITIVE MARKETS",
    accent: "green",
    price: "₹35,000",
    period: "per month · minimum 3 months",
    description:
      "Full-spectrum SEO with content, stronger link building, and weekly performance updates.",
    ctaText: "Get Advanced",
    ctaHref: "/packages/digitalmarketing/advanceseo",
    isPopular: true,
    included: [
      "25+ tracked keywords",
      "Full technical SEO",
      "4 SEO blog posts per month",
      "15+ backlinks per month",
      "E-commerce and category SEO",
      "Weekly ranking updates",
    ],
    notIncluded: ["Google/Meta Ads", "Social media content"],
  },
];



export default function TransparentPricing() {
  const [activeCategory, setActiveCategory] = useState("website");
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activePricingData =
    activeCategory === "software"
      ? softwarePricingData
      : activeCategory === "seo"
        ? seoPricingData
        : websitePricingData;

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-white text-[#0B1E3A] font-sans relative py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#D0082B] selection:text-white"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(20,46,70,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,46,70,0.08)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">

        {/* HEADER SECTION */}
        <div
          className="text-center space-y-4 max-w-3xl mx-auto"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
            transition:
              "opacity 0.7s ease-out 0.05s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
          }}
        >
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D0082B]/5 border border-[#D0082B]/25 text-[#D0082B] font-bold text-xs uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D0082B]"></span>
            <span>TRANSPARENT PRICING</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1E3A] tracking-tight">
            Simple Pricing, <br />
            <span className="text-[#D0082B]">No Hidden Costs</span>
          </h1>
          <p className="text-[#142E46] text-base sm:text-lg leading-relaxed">
            Fixed pricing on every project. You know exactly what you&apos;re paying before we start — no surprises, no scope creep charges.
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div
          className="flex justify-center items-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
            transition:
              "opacity 0.65s ease-out 0.14s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.14s",
          }}
        >
          <div className="inline-flex p-1.5 bg-white rounded-full border border-[#142E46]/15 shadow-sm overflow-x-auto max-w-full space-x-1">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap ${isActive
                      ? "bg-[#D0082B] text-white shadow-md shadow-[#D0082B]/20"
                      : "text-[#142E46] hover:bg-[#0B1E3A]/5 hover:text-[#0B1E3A]"
                    }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PRICING CARDS GRID */}
        <div
          className={`mx-auto grid grid-cols-1 items-stretch gap-5 pt-4 ${activePricingData.length === 2
              ? "max-w-3xl lg:grid-cols-2"
              : "max-w-5xl lg:grid-cols-3"
            }`}
        >
          {activePricingData.map((plan, index) => (
            <div
              key={`${activeCategory}-${plan.badge}`}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 42px, 0)",
                transition: `opacity 0.7s ease-out ${0.18 + index * 0.1}s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.18 + index * 0.1}s`,
              }}
              className={`relative flex flex-col justify-between rounded-2xl bg-white p-6 ${plan.isPopular
                  ? "z-10 scale-100 border-2 border-[#D0082B] shadow-2xl lg:-translate-y-2"
                  : "border border-[#142E46]/15 shadow-md hover:border-[#D0082B] hover:shadow-xl"
                }`}
            >
              {/* Popular Tag Badge */}
              {plan.isPopular && (
                plan.accent && plan.isPopular ? (
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex items-center rounded-full bg-[#0B1E3A] px-4 py-1 text-xs font-black uppercase tracking-wider text-white">
                      ⚡ {plan.popularTag}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#D0082B] text-white">
                      <FiArrowRight className="h-5 w-5 -rotate-45" aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
                    <span className="inline-flex items-center rounded-full bg-[#D0082B] px-4 py-1 text-xs font-black uppercase tracking-wider text-white shadow-md">
                      ⚡ {plan.popularTag}
                    </span>
                  </div>
                )
              )}

              <div>
                {/* Card Header */}
                <div className="space-y-2">
                  <span className="text-xs font-bold tracking-widest uppercase text-[#D0082B]">
                    {plan.badge}
                  </span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-extrabold tracking-tight text-[#0B1E3A]">
                      {plan.price}
                    </span>
                    <span className="text-xs text-[#142E46]/70 font-medium">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-xs text-[#142E46] leading-relaxed pt-1 min-h-[40px]">
                    {plan.description}
                  </p>
                </div>

                {/* CTA Button with Page Navigation Link */}
                <div className="my-4">
                  <Link
                    href={plan.ctaHref}
                    className={`w-full py-2.5 px-5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center space-x-2 shadow-sm ${plan.isPopular
                        ? "bg-[#D0082B] text-white shadow-lg shadow-[#D0082B]/25 hover:bg-[#0B1E3A]"
                        : "bg-[#0B1E3A] text-white hover:bg-[#D0082B]"
                      }`}
                  >
                    <span>{plan.ctaText}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Features List */}
                <div className="space-y-2 pt-1">
                  {/* Included Features */}
                  {plan.included.map((item, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-[#0B1E3A]">
                      <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[#D0082B]" />
                      <span>{item}</span>
                    </div>
                  ))}

                  {/* Not Included Features */}
                  {plan.notIncluded.map((item, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-[#142E46]/45 line-through">
                      <FiXCircle className="w-3.5 h-3.5 text-[#142E46]/35 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>


        {/* SECTION: BOTTOM CUSTOM QUOTE BANNER */}
        <div className="bg-[#0B1E3A] rounded-3xl border border-[#142E46] p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center lg:text-left">
            <h3 className="text-2xl font-extrabold text-white">
              Not sure which package fits you?
            </h3>
            <p className="text-white/75 text-sm max-w-xl">
              Tell us your requirements — we&apos;ll recommend the right package and give you a detailed quote in 24 hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#D0082B] hover:bg-white hover:text-[#0B1E3A] text-white font-bold rounded-2xl transition-all text-center flex items-center justify-center space-x-2"
            >
              <span>Get a Custom Quote</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/packages"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#142E46] hover:bg-[#D0082B] text-white border border-white/20 font-bold rounded-2xl transition-all text-center flex items-center justify-center space-x-2"
            >
              <span>See All Packages</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
