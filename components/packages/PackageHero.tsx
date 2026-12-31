import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

const orbitPositions = [
  "right-12 top-2",
  "right-0 top-28",
  "bottom-16 right-4",
  "bottom-2 left-20",
  "bottom-16 left-2",
  "left-0 top-28",
] as const;

type PackageHeroProps = {
  category: string;
  tier: string;
  title: string;
  accent: string;
  description: string;
  bestFor: string;
  timing: string;
  orbitLabels: [string, string, string, string, string, string];
};

export default function PackageHero({
  category,
  tier,
  title,
  accent,
  description,
  bestFor,
  timing,
  orbitLabels,
}: PackageHeroProps) {
  return (
    <section className="relative mt-16 overflow-hidden rounded-3xl border border-[#0B1E3A]/10 bg-white px-6 py-10 shadow-[0_14px_40px_-18px_rgba(11,30,58,0.14)] transition-all duration-300 hover:border-[#D0082B]/40 hover:bg-[#FFF5F6] sm:mt-20 sm:px-10 sm:py-12">
      {/* Subtle Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,30,58,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,30,58,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />
      {/* Soft Crimson Glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#D0082B]/8 blur-[100px]" />

      <div className="relative z-10">
        <nav
          className="mb-8 flex items-center space-x-2 overflow-x-auto whitespace-nowrap text-sm text-[#142E46]/70"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="flex items-center font-medium transition-colors hover:text-[#D0082B]"
          >
            <FiHome className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Home
          </Link>
          <FiChevronRight className="h-3.5 w-3.5 text-[#0B1E3A]/30" aria-hidden="true" />
          <span className="rounded-full bg-[#0B1E3A]/6 px-2.5 py-0.5 text-xs font-semibold text-[#0B1E3A]">
            Packages
          </span>
          <FiChevronRight className="h-3.5 w-3.5 text-[#0B1E3A]/30" aria-hidden="true" />
          <span className="rounded-full bg-[#0B1E3A]/6 px-2.5 py-0.5 text-xs font-semibold text-[#0B1E3A]">
            {category}
          </span>
          <FiChevronRight className="h-3.5 w-3.5 text-[#0B1E3A]/30" aria-hidden="true" />
          <span className="rounded-full bg-[#D0082B]/10 px-2.5 py-0.5 text-xs font-semibold text-[#D0082B]">
            {tier}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              <span className="h-[2px] w-7 bg-[#D0082B]" aria-hidden="true" />
              {category} Package · {tier}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl lg:text-6xl">
              {title}
              <span className="block text-[#D0082B]">{accent}</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#142E46] sm:text-lg">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="inline-flex items-center rounded-full border border-[#D0082B]/25 bg-[#D0082B]/5 px-4 py-2 text-sm font-semibold text-[#D0082B] shadow-2xs">
                Best for: {bestFor}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#0B1E3A]/15 bg-white px-4 py-2 text-sm font-semibold text-[#0B1E3A] shadow-2xs">
                {timing}
              </span>
              <span
                className="hidden h-px min-w-8 flex-1 bg-gradient-to-r from-[#D0082B]/40 to-transparent lg:block"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div
              className="relative flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
              role="img"
              aria-label={`Illustration representing ${category.toLowerCase()} package technology`}
            >
              {/* Outer Orbit Ring — 2 badges, 36s clockwise */}
              <div className="absolute inset-0 animate-[spin_36s_linear_infinite] rounded-full border border-[#0B1E3A]/15">
                {orbitLabels.slice(0, 2).map((label, idx) => (
                  <div
                    key={`${label}-outer-${idx}`}
                    className={`absolute ${idx === 0 ? "-top-6 left-1/2 -translate-x-1/2" : "-bottom-6 left-1/2 -translate-x-1/2"}`}
                  >
                    <span className="flex h-12 w-12 animate-[spin_36s_linear_infinite_reverse] items-center justify-center rounded-full border border-[#0B1E3A]/15 bg-white text-[10px] font-bold text-[#0B1E3A] shadow-md transition-colors hover:border-[#D0082B] hover:text-[#D0082B] sm:h-14 sm:w-14 sm:text-[11px]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Middle Orbit Ring — 2 badges, 22s counter-clockwise */}
              <div className="absolute inset-8 animate-[spin_22s_linear_infinite_reverse] rounded-full border border-dashed border-[#D0082B]/45">
                {orbitLabels.slice(2, 4).map((label, idx) => (
                  <div
                    key={`${label}-mid-${idx}`}
                    className={`absolute ${idx === 0 ? "top-1/2 -right-6 -translate-y-1/2" : "top-1/2 -left-6 -translate-y-1/2"}`}
                  >
                    <span className="flex h-11 w-11 animate-[spin_22s_linear_infinite] items-center justify-center rounded-full border border-[#D0082B]/30 bg-white text-[10px] font-bold text-[#D0082B] shadow-md transition-colors hover:bg-[#FFF1F3] sm:h-12 sm:w-12 sm:text-[10px]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Inner Orbit Ring — 2 badges, 16s clockwise */}
              <div className="absolute inset-16 animate-[spin_16s_linear_infinite] rounded-full border border-[#0B1E3A]/12">
                {orbitLabels.slice(4, 6).map((label, idx) => (
                  <div
                    key={`${label}-inner-${idx}`}
                    className={`absolute ${idx === 0 ? "top-3 right-3" : "bottom-3 left-3"}`}
                  >
                    <span className="flex h-10 w-10 animate-[spin_16s_linear_infinite_reverse] items-center justify-center rounded-full border border-[#0B1E3A]/15 bg-white text-[9px] font-bold text-[#0B1E3A] shadow-md transition-colors hover:border-[#D0082B] hover:text-[#D0082B] sm:h-11 sm:w-11 sm:text-[10px]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#D0082B] bg-[#0B1E3A] p-3 text-center shadow-[0_14px_34px_rgba(11,30,58,0.28)]">
                <span className="text-lg font-black text-white">SDV</span>
                <span className="text-[9px] font-bold tracking-wider text-[#ff4d6d]">
                  EDUTECH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
