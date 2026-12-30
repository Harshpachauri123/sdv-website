"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const clients = [
  {
    name: "Nagar Panchayat Chhata",
    type: "Local Government",
    imagePath: "/governmentlogo.png",
    websiteUrl: "https://www.npchhata.com",
  },
  {
    name: "Nagar Panchayat Raya",
    type: "Local Government",
    imagePath: "/governmentlogo.png",
    websiteUrl: "https://www.npraya.org",
  },
  {
    name: "Nagar Panchayat Jyoti Khudia",
    type: "Local Government",
    imagePath: "/governmentlogo.png",
    websiteUrl: "https://example-jyotikhudia.gov.in",
  },
];

// Repeat items so both marquee rows stay full and loop seamlessly
const rowItems = [...clients, ...clients, ...clients, ...clients];

function ClientCard({
  client,
}: {
  client: (typeof clients)[number];
}) {
  return (
    <a
      href={client.websiteUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit website of ${client.name}`}
      className="group relative flex w-[285px] shrink-0 items-center gap-4 overflow-hidden rounded-xl border border-[#142E46]/15 border-b-[3px] border-b-[#142E46]/25 bg-white px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#142E46]/30 hover:border-b-[#D0082B] hover:shadow-[0_14px_30px_rgba(11,30,58,0.1)] sm:w-[310px]"
    >
      {/* Left Logo Frame */}
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#142E46]/15 bg-white p-1.5 transition-transform duration-300 group-hover:scale-105">
        <Image
          src={client.imagePath}
          alt={`${client.name} logo`}
          fill
          sizes="56px"
          className="object-contain p-1"
        />
      </div>

      {/* Right Content */}
      <div className="min-w-0 flex-1 text-left">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-[#142E46]">
          {client.type}
        </p>
        <p className="mt-1 line-clamp-2 text-[14px] font-bold leading-snug text-[#0B1E3A]">
          {client.name}
        </p>
      </div>

      {/* Corner Arrow */}
      <span
        className="shrink-0 text-sm font-bold text-[#142E46]/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D0082B]"
        aria-hidden="true"
      >
        ↗
      </span>
    </a>
  );
}

export default function ClientPage() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clients"
      aria-labelledby="clients-heading"
      className="relative w-full overflow-hidden bg-white py-8 text-[#0B1E3A] sm:py-16"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
            transition:
              "opacity 0.65s ease-out 0.05s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
          }}
        >
          <span className="h-2 w-2 rounded-full bg-[#D0082B]" aria-hidden="true" />
          Trusted Partners
        </p>
        <h2
          id="clients-heading"
          className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
            transition:
              "opacity 0.7s ease-out 0.12s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s",
          }}
        >
          Our <span className="text-[#D0082B]">Trusted Government</span> Clients
        </h2>
        <p
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#142E46] sm:text-base"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
            transition:
              "opacity 0.7s ease-out 0.2s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
          }}
        >
          Building better learning and stronger communities through trusted
          partnerships.
        </p>
      </div>

      {/* Two Opposite-Direction Continuous Marquee Rows */}
      <div
        className="mt-14 space-y-5"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
          transition:
            "opacity 0.75s ease-out 0.28s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.28s",
        }}
      >
        {/* Top Row: Right to Left */}
        <div className="overflow-hidden">
          <div className="clients-track-rtl flex w-max gap-5">
            {rowItems.map((client, idx) => (
              <ClientCard key={`top-${client.name}-${idx}`} client={client} />
            ))}
          </div>
        </div>

        {/* Bottom Row: Left to Right */}
        <div className="overflow-hidden">
          <div className="clients-track-ltr flex w-max gap-5">
            {rowItems.map((client, idx) => (
              <ClientCard key={`bottom-${client.name}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
