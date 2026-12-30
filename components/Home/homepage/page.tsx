"use client";

import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const ratings = [
  { label: "Google", score: "4.9/5", color: "text-[#D0082B]" },
  { label: "Clutch", score: "4.8/5", color: "text-white" },
  { label: "Client Rating", score: "5/5", color: "text-[#D0082B]" },
];

const badges = [
  {
    icon: Star,
    title: "100+ Projects",
    subtitle: "Successfully Delivered",
  },
  {
    icon: ShieldCheck,
    title: "50+ Clients",
    subtitle: "Trusted Partnerships",
  },
  {
    icon: Sparkles,
    title: "150+ Team",
    subtitle: "Skilled Professionals",
  },
  {
    icon: Globe,
    title: "4+ Years",
    subtitle: "Industry Experience",
  },
  {
    icon: Lock,
    title: "NDA Protected",
    subtitle: "100% Confidential",
  },
];

export default function HomePage() {
  return (
    <main
      className="relative flex min-h-screen h-[100dvh] w-full flex-col justify-between overflow-hidden bg-slate-950"
      aria-label="SDV Edutech home showcase"
    >
      <video
        src="/clip1.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1E3A]/90 via-[#142E46]/70 to-[#0B1E3A]/45"
        aria-hidden="true"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-24 pb-8 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1
            className="text-3xl font-extrabold leading-tight tracking-tight text-white opacity-0 sm:text-5xl lg:text-[3.4rem]"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards" }}
          >
            Software &amp; GIS Company Delivering{" "}
            <span className="text-[#D0082B]">Scalable Digital</span>
          </h1>
          <p
            className="mt-2 text-2xl font-light text-white/95 opacity-0 sm:text-4xl"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.18s forwards" }}
          >
            Web, Software &amp; Edutech Solutions
          </p>

          <p
            className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 opacity-0 sm:text-base lg:text-lg"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards" }}
          >
            Trusted by 50+ businesses and institutions — SDV Edutech builds
            custom software, smart GIS platforms, responsive websites, and
            digital marketing strategies that drive real, measurable growth.
          </p>

          <div
            className="mt-8 opacity-0"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.42s forwards" }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D0082B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0B1E3A]/50 transition-all duration-200 hover:bg-[#142E46] sm:text-base"
            >
              Book A Free Consultation
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Ratings Row */}
          <div
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-white opacity-0"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.54s forwards" }}
          >
            {ratings.map((item, idx) => (
              <div key={item.label} className="flex items-center gap-4">
                {idx > 0 && (
                  <span
                    className="hidden h-5 w-px bg-white/30 sm:inline-block"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${item.color}`}>
                    {item.label}
                  </span>
                  <span>{item.score}</span>
                  <Star
                    className="h-3.5 w-3.5 fill-[#D0082B] text-[#D0082B]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Trust Badges */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                style={{
                  animation: `fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.62 + index * 0.08}s forwards`,
                }}
                className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#0B1E3A]/60 px-4 py-3 text-white opacity-0 backdrop-blur-md transition-colors duration-200 hover:border-[#D0082B] hover:bg-[#142E46]/80"
              >
                <Icon
                  className="h-6 w-6 shrink-0 text-white"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold leading-tight">
                    {badge.title}
                  </p>
                  <p className="truncate text-xs text-white/75">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}



