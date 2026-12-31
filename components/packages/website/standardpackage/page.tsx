"use client";

import React from "react";
import Link from "next/link";
import PackageHero from "@/components/packages/PackageHero";
import {
  FiMonitor,
  FiDatabase,
  FiSearch,
  FiBarChart2,
  FiSmartphone,
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiArrowUp,
} from "react-icons/fi";

// Data Configurations for Standard Package
const featuresList = [
  {
    icon: <FiMonitor className="w-6 h-6 text-[#D0082B]" />,
    title: "Up to 10 Pages",
    description: "Home, About, Services, Blog, Portfolio, Team, FAQ, Contact and more.",
  },
  {
    icon: <FiDatabase className="w-6 h-6 text-[#D0082B]" />,
    title: "Full CMS — Edit Anything",
    description: "Update pages, blogs, images, and team members yourself with no developer.",
  },
  {
    icon: <FiSearch className="w-6 h-6 text-[#D0082B]" />,
    title: "Advanced On-Page SEO",
    description: "Schema markup, Core Web Vitals optimisation, image alt tags, speed audit.",
  },
  {
    icon: <FiBarChart2 className="w-6 h-6 text-[#D0082B]" />,
    title: "GA4 + Search Console",
    description: "Full analytics setup with monthly performance report for 3 months.",
  },
  {
    icon: <FiSmartphone className="w-6 h-6 text-[#D0082B]" />,
    title: "PWA Ready",
    description: "Users can install your site on phone like a native app.",
  },
  {
    icon: <FiUsers className="w-6 h-6 text-[#D0082B]" />,
    title: "Lead Capture + CRM",
    description: "Enquiry forms with CRM integration — leads captured, notified via email & WhatsApp.",
  },
];

const includedItems = [
  "Up to 10 custom pages",
  "Full CMS integration",
  "Blog module",
  "Advanced on-page SEO",
  "Schema markup",
  "Core Web Vitals pass",
  "GA4 + Search Console",
  "Progressive Web App",
  "Social media feed widget",
  "WhatsApp chat widget",
  "Lead capture with CRM",
  "Performance optimisation",
  "SSL + security hardening",
  "3 months free support",
  "Hosting deployment",
  "Multi-language ready",
];

const notIncludedItems = [
  "Online store / payments",
  "Custom booking system",
  "Admin dashboard",
  "Mobile app",
];

export default function StandardWebsitePackage() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1E3A] font-sans relative selection:bg-[#D0082B] selection:text-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 space-y-20">
        
        <PackageHero
          category="Website"
          tier="Standard"
          title="Standard Website"
          accent="Package"
          description="A full-featured business website with CMS, advanced SEO, analytics, and lead capture — for businesses serious about growing online."
          bestFor="Established Businesses & Professionals"
          timing="Delivery: 4–5 weeks"
          orbitLabels={["CMS", "SEO", "GA4", "PWA", "CRM", "WEB"]}
        />

        {/* SECTION 2: FEATURES & PRICING CARD */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Features Grid (Left) */}
          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#FFE4E8] text-[#D0082B] font-bold text-xs uppercase tracking-wider">
                What's Included
              </span>
              <h2 className="text-3xl font-extrabold text-[#0B1E3A] mt-2">
                Standard Package <span className="text-[#D0082B]">Features</span>
              </h2>
              <p className="text-slate-500 mt-1">
                A complete business website built to rank on Google and convert visitors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuresList.map((feat, index) => (
                <div
                  key={index}
                  className="group flex space-x-4 rounded-2xl border border-slate-100 bg-white p-5 text-[#0B1E3A] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D0082B] hover:bg-[#D0082B] hover:text-white hover:shadow-lg"
                >
                  <div className="h-fit rounded-xl bg-[#FFF1F3] p-3 transition-colors group-hover:bg-white/20 group-hover:text-white [&>svg]:transition-colors [&>svg]:group-hover:text-white">{feat.icon}</div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1E3A] transition-colors group-hover:text-white">{feat.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-slate-500 transition-colors group-hover:text-orange-100">{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Box (Right) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 border-2 border-[#D0082B] transition-all duration-300 hover:bg-[#FFE4E8] shadow-xl relative overflow-hidden">
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block">PACKAGE</span>
            <h3 className="text-2xl font-bold text-[#0B1E3A] mt-1">Standard Website</h3>

            <div className="my-6">
              <span className="text-4xl font-extrabold text-[#0B1E3A]">₹50,000</span>
              <p className="text-sm text-slate-500 mt-1">one-time · 4–5 weeks delivery</p>
            </div>

            <hr className="border-slate-100 my-6" />

            <ul className="space-y-3.5 mb-8">
              {[
                "Up to 10 pages",
                "Full CMS",
                "Advanced SEO",
                "GA4 + Search Console",
                "Lead capture & CRM",
                "3 months support",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-sm font-medium text-slate-700">
                  <FiCheckCircle className="text-[#D0082B] mr-2.5 h-4 w-4 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <Link href="/contact" className="w-full py-3.5 px-6 rounded-xl bg-[#D0082B] hover:bg-[#b00623] text-white font-bold transition-all shadow-lg shadow-[#D0082B]/20 flex items-center justify-center">
                Get Started <FiArrowRight className="ml-2" />
              </Link>
              <Link href="/clients" className="w-full py-3.5 px-6 rounded-xl bg-[#D0082B] hover:bg-[#b00623] text-white font-bold transition-all shadow-lg shadow-[#D0082B]/20 flex items-center justify-center">
                View Our Work <FiArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 3: FULL FEATURE LIST & UPGRADE BANNER */}
        <section className="space-y-12">
          <div>
            <span className="px-3 py-1 rounded-full bg-[#FFE4E8] text-[#D0082B] font-bold text-xs uppercase tracking-wider">
              Full Feature List
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1E3A] mt-2">
              Everything You <span className="text-[#D0082B]">Get</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
            {includedItems.map((item, idx) => (
              <div key={idx} className="flex items-center text-slate-700 font-medium">
                <FiCheckCircle className="text-[#D0082B] mr-3 h-5 w-5 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>

          {/* Not Included Block */}
          <div className="bg-slate-50 border border-dashed border-slate-200 transition-all duration-300 hover:border-[#D0082B]/40 hover:bg-[#FFF1F3] rounded-2xl p-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              NOT INCLUDED IN STANDARD
            </p>
            <div className="flex flex-wrap gap-2.5">
              {notIncludedItems.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-semibold flex items-center"
                >
                  <FiXCircle className="text-slate-400 mr-1.5" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Upgrade Prompt Banner */}
          <div className="border border-[#D0082B]/25 bg-[#FFF1F3]/50 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-bold text-[#0B1E3A]">Need e-commerce or a booking system?</h4>
              <p className="text-sm text-slate-600">
                Upgrade to Dynamic (₹90,000) for full online store and custom web app features.
              </p>
            </div>
            <button className="whitespace-nowrap px-6 py-3 bg-[#D0082B] hover:bg-[#b00623] text-white font-bold rounded-xl shadow-md transition-all flex items-center">
              Dynamic Package <FiArrowRight className="ml-2" />
            </button>
          </div>
        </section>

        {/* SECTION 4: FINAL CALL TO ACTION (CTA) */}
        <section className="relative rounded-3xl border-2 border-[#D0082B] bg-white text-[#0B1E3A] p-10 sm:p-16 text-center overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1E3A] leading-tight">
              Ready for a Proper Business Website?
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Get in touch — project kickoff within 48 hours of confirmation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact" className="px-8 py-4 bg-[#D0082B] text-white font-bold rounded-full shadow-lg hover:bg-[#b00623] transition-all flex items-center justify-center">
                Book Standard Package <FiArrowRight className="ml-2" />
              </Link>
              <Link href="/clients" className="px-8 py-4 bg-[#D0082B] text-white font-bold rounded-full shadow-lg hover:bg-[#b00623] transition-all flex items-center justify-center">
                View Our Work <FiArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Scroll-to-Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 p-3.5 bg-[#0B1E3A] text-white rounded-full shadow-2xl hover:bg-[#D0082B] transition-colors z-50"
        aria-label="Scroll to top"
      >
        <FiArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
