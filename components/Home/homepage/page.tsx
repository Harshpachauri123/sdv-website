"use client";

import Link from "next/link";
import {
  BsArrowRightShort,
  BsGlobe2,
  BsLockFill,
  BsShieldFillCheck,
  BsStarFill,
  BsStars,
} from "react-icons/bs";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function ClutchLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M17.8 16.5A7.6 7.6 0 0 1 12 19.2c-4.1 0-7.2-3.1-7.2-7.2S7.9 4.8 12 4.8c2.2 0 4.2.9 5.6 2.5l2.8-2.6A11.3 11.3 0 0 0 12 1C5.8 1 1 5.8 1 12s4.8 11 11 11c3.4 0 6.5-1.5 8.6-4l-2.8-2.5z"
      />
      <circle cx="12.2" cy="12" r="2.7" fill="#FF3D2E" />
    </svg>
  );
}

const ratings = [
  { id: "google", label: "Google", score: "4.9/5", logo: <GoogleLogo /> },
  { id: "clutch", label: "Clutch", score: "4.8/5", logo: <ClutchLogo /> },
  {
    id: "client",
    label: "Client Rating",
    score: "5/5",
    logo: <BsStarFill className="h-4.5 w-4.5 shrink-0 text-[#FBBC05]" aria-hidden="true" />,
  },
];

const badges = [
  {
    icon: BsStarFill,
    title: "100+ Projects",
    subtitle: "Successfully Delivered",
  },
  {
    icon: BsShieldFillCheck,
    title: "50+ Clients",
    subtitle: "Trusted Partnerships",
  },
  {
    icon: BsStars,
    title: "150+ Team",
    subtitle: "Skilled Professionals",
  },
  {
    icon: BsGlobe2,
    title: "4+ Years",
    subtitle: "Industry Experience",
  },
  {
    icon: BsLockFill,
    title: "NDA Protected",
    subtitle: "100% Confidential",
  },
];

export default function HomePage() {
  return (
    <main
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-hidden bg-[#0B1E3A] lg:h-[100dvh] lg:overflow-hidden"
      aria-label="SDV Edutech home showcase"
    >
      <img
        src="/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1E3A]/95 via-[#0B1E3A]/80 to-[#0B1E3A]/45"
        aria-hidden="true"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-6 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pt-32">
        <div className="max-w-2xl">
          <h1
            className="text-3xl font-extrabold leading-[1.18] tracking-tight text-white opacity-0 sm:text-4xl lg:text-[3rem]"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards" }}
          >
            Building Scalable Software,{" "}
            <span className="text-[#D0082B]">Web &amp; GIS Solutions</span>
          </h1>
          <p
            className="mt-2 text-base font-light text-white/95 opacity-0 sm:text-xl lg:text-2xl"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.18s forwards" }}
          >
            For Businesses, Institutions &amp; Smarter Communities
          </p>

          <p
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 opacity-0 sm:text-[15px]"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards" }}
          >
            Trusted by 50+ organizations across India for custom software,
            responsive websites, GIS platforms, and digital growth.
          </p>

          <div
            className="mt-6 opacity-0"
            style={{ animation: "fadeInUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.42s forwards" }}
          >
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D0082B] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0B1E3A]/50 transition-all duration-200 hover:bg-[#142E46] sm:w-auto"
            >
              Book A Free Consultation
              <BsArrowRightShort
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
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
                <div className="flex items-center gap-2.5">
                  {item.logo}
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
                    {item.label}
                  </span>
                  <span className="font-bold text-white">{item.score}</span>
                  <BsStarFill
                    className="h-3.5 w-3.5 text-[#FBBC05]"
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
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                style={{
                  animation: `fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${0.62 + index * 0.08}s forwards`,
                }}
                className={`flex items-center gap-3 rounded-xl border border-white/20 bg-[#0B1E3A]/60 px-3.5 py-3 text-white opacity-0 backdrop-blur-md transition-colors duration-200 hover:border-[#D0082B] hover:bg-[#142E46]/80 sm:px-4 ${index === badges.length - 1 ? "col-span-2 sm:col-span-1" : ""
                  }`}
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
    </main >
  );
}



