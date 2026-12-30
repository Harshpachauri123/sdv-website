"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Award, Globe, Users } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "MSME Certified",
    description:
      "Recognized as a registered MSME, ensuring compliance, credibility, and quality-driven service delivery across every project we undertake.",
    href: "/about",
  },
  {
    icon: Globe,
    title: "PAN India Presence",
    description:
      "Extensive service coverage across India with proven experience in government, corporate, and institutional technology initiatives.",
    href: "/clients",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "A dedicated team of skilled professionals delivering reliable, scalable, and practical software, GIS, and digital solutions.",
    href: "/about",
  },
];

export default function WhoCards() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={gridRef}
      className="mt-16 grid grid-cols-1 divide-y divide-[#142E46]/15 border-y border-[#142E46]/15 md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      {features.map((feature, index) => {
        const IconComponent = feature.icon;
        return (
          <article
            key={feature.title}
            style={{ transitionDelay: `${index * 140}ms` }}
            className={`group flex flex-col justify-between bg-white px-6 py-10 transition-all duration-700 ease-out hover:bg-[#142E46]/[0.03] sm:px-9 sm:py-12 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div>
              <div className="relative inline-flex items-center transition-transform duration-300 group-hover:-translate-y-0.5">
                <IconComponent
                  className="h-9 w-9 text-[#0B1E3A]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span
                  className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#D0082B]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-tight text-[#0B1E3A]">
                {feature.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#142E46]">
                {feature.description}
              </p>
            </div>

            <div className="mt-10">
              <Link
                href={feature.href}
                className="inline-flex items-center rounded-full border border-[#0B1E3A] bg-white px-6 py-2.5 text-sm font-medium text-[#0B1E3A] transition-colors duration-200 hover:bg-[#0B1E3A] hover:text-white"
              >
                Learn More
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

