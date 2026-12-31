"use client";

import React from "react";
import Link from "next/link";
import PackageHero from "@/components/packages/PackageHero";
import {
  FiCode,
  FiUsers,
  FiDatabase,
  FiSettings,
  FiFileText,
  FiBarChart2,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiArrowUp,
} from "react-icons/fi";

// Data Configurations for Basic Software Package
const featuresList = [
  {
    icon: <FiCode className="w-6 h-6 text-[#D0082B]" />,
    title: "1 Core Module",
    description: "One focused software module — inventory, billing, payroll, bookings, or similar.",
  },
  {
    icon: <FiUsers className="w-6 h-6 text-[#D0082B]" />,
    title: "User & Role Management",
    description: "Admin, manager, and staff roles with separate access levels and dashboards.",
  },
  {
    icon: <FiDatabase className="w-6 h-6 text-[#D0082B]" />,
    title: "Database + Backend API",
    description: "Secure PostgreSQL database with a clean REST API for future integrations.",
  },
  {
    icon: <FiSettings className="w-6 h-6 text-[#D0082B]" />,
    title: "Admin Panel",
    description: "Simple admin interface to manage records, users, and reports.",
  },
  {
    icon: <FiFileText className="w-6 h-6 text-[#D0082B]" />,
    title: "Reports & Data Export",
    description: "Basic reporting with CSV/PDF export for the key data in your module.",
  },
  {
    icon: <FiBarChart2 className="w-6 h-6 text-[#D0082B]" />,
    title: "Dashboard Overview",
    description: "Home screen dashboard with key stats and quick-action shortcuts.",
  },
];

const includedItems = [
  "1 core module built from scratch",
  "Role-based user access",
  "Secure login system",
  "Admin panel",
  "Basic dashboard",
  "Reports & CSV export",
  "REST API",
  "Mobile-responsive UI",
  "Email notifications",
  "Data import (Excel/CSV)",
  "2 months free support",
  "Documentation included",
  "Source code ownership",
];

const notIncludedItems = [
  "Multiple modules",
  "Payment gateway",
  "Mobile app",
  "Cloud hosting (quoted separately)",
  "Third-party API integrations",
];

export default function BasicSoftwarePackage() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1E3A] font-sans relative selection:bg-[#D0082B] selection:text-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 space-y-20">
        
        <PackageHero
          category="Software"
          tier="Basic"
          title="Basic Software"
          accent="Package"
          description="A single focused software module — inventory, billing, payroll, or any core business function — built to your exact workflow."
          bestFor="Small Teams & Single-Module Needs"
          timing="Delivery: 4–6 weeks"
          orbitLabels={["ERP", "CRM", "API", "CLOUD", "DATA", "ROLES"]}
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
                Basic Software <span className="text-[#D0082B]">Features</span>
              </h2>
              <p className="text-slate-500 mt-1">
                One well-built module — clean, fast, and ready to use in under 6 weeks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {featuresList.map((feat) => (
                <div
                  key={feat.title}
                  className="group flex space-x-4 rounded-2xl border border-slate-100 bg-white p-5 text-[#0B1E3A] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D0082B] hover:bg-[#D0082B] hover:text-white hover:shadow-lg"
                >
                  <div className="h-fit rounded-xl bg-[#FFF1F3] p-3 transition-colors group-hover:bg-white/20 group-hover:text-white [&>svg]:transition-colors [&>svg]:group-hover:text-white">
                    {feat.icon}
                  </div>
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
            <h3 className="text-2xl font-bold text-[#0B1E3A] mt-1">Basic Software</h3>

            <div className="my-6">
              <span className="text-4xl font-extrabold text-[#0B1E3A]">₹50,000</span>
              <p className="text-sm text-slate-500 mt-1">one-time · 4–6 weeks delivery</p>
            </div>

            <hr className="border-slate-100 my-6" />

            <ul className="space-y-3.5 mb-8">
              {[
                "1 core module",
                "Role-based access",
                "Admin panel",
                "Reports & export",
                "2 months support",
                "Source code included",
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
              NOT INCLUDED IN BASIC SOFTWARE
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
              <h4 className="text-lg font-bold text-[#0B1E3A]">Need more modules or advanced features?</h4>
              <p className="text-sm text-slate-600">
                Upgrade to Premium Software (₹2,00,000) for full multi-module platform, integrations and more.
              </p>
            </div>
            <button className="whitespace-nowrap px-6 py-3 bg-[#D0082B] hover:bg-[#b00623] text-white font-bold rounded-xl shadow-md transition-all flex items-center">
              Premium Software <FiArrowRight className="ml-2" />
            </button>
          </div>
        </section>

        {/* SECTION 4: FINAL CALL TO ACTION (CTA) */}
        <section className="relative rounded-3xl bg-gradient-to-r from-[#D0082B] via-[#b00623] to-slate-900 text-white p-10 sm:p-16 text-center overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Have a Software Idea?
            </h2>
            <p className="text-orange-100 text-base sm:text-lg">
              Tell us what you want to automate — we'll scope it and send a proposal in 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact" className="px-8 py-4 bg-white text-[#D0082B] font-bold rounded-full shadow-lg hover:bg-[#FFF1F3] transition-all flex items-center justify-center">
                Book Basic Software <FiArrowRight className="ml-2" />
              </Link>
              <Link href="/clients" className="px-8 py-4 bg-white text-[#D0082B] font-bold rounded-full shadow-lg hover:bg-[#FFF1F3] transition-all flex items-center justify-center">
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
