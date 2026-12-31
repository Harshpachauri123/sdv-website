"use client";

import { useEffect, useRef, useState } from "react";
import {
  BsBagFill,
  BsBank2,
  BsBriefcaseFill,
  BsBuildingFill,
  BsGeoAltFill,
  BsHeartPulseFill,
  BsHouseFill,
  BsMortarboardFill,
  BsPeopleFill,
  BsRocketTakeoffFill,
  BsTreeFill,
} from "react-icons/bs";
import { FaUtensils } from "react-icons/fa6";

const industries = [
  {
    icon: BsMortarboardFill,
    title: "Education & Training",
    description:
      "School and college management systems, e-learning portals, skill-training programmes, and student data tools.",
  },
  {
    icon: BsBank2,
    title: "Government & Local Bodies",
    description:
      "Citizen portals, digital records, survey management, and monitoring dashboards for public programmes.",
  },
  {
    icon: BsBuildingFill,
    title: "Sanitation & Public Services",
    description:
      "Field surveys, digital tracking, and reporting tools for cleanliness and community programmes.",
  },
  {
    icon: BsGeoAltFill,
    title: "Urban Planning & Infrastructure",
    description:
      "GIS mapping, asset and property records, and location-based dashboards for better planning.",
  },
  {
    icon: BsHeartPulseFill,
    title: "Healthcare",
    description:
      "Appointment and patient record systems, data digitization, and simple dashboards for clinics and hospitals.",
  },
  {
    icon: BsBagFill,
    title: "Retail & E-commerce",
    description:
      "Online stores, inventory and billing tools, and SEO to bring more customers to your shop.",
  },
  {
    icon: BsHouseFill,
    title: "Real Estate",
    description:
      "Property listing websites, lead management systems, and map-based project and plot visualization.",
  },
  {
    icon: BsPeopleFill,
    title: "NGOs & Social Sector",
    description:
      "Survey and impact data collection, beneficiary management, and clear reports for donors and partners.",
  },
  {
    icon: BsTreeFill,
    title: "Agriculture & Rural Development",
    description:
      "Field data collection, land and crop mapping, and digital tools for farmers and rural programmes.",
  },
  {
    icon: FaUtensils,
    title: "Hospitality & Food Business",
    description:
      "Booking and ordering systems, menu websites, and local SEO for restaurants, hotels, and cafes.",
  },
  {
    icon: BsRocketTakeoffFill,
    title: "Startups & MSMEs",
    description:
      "MVP development, business websites, UI/UX design, and affordable IT consulting to launch and grow.",
  },
  {
    icon: BsBriefcaseFill,
    title: "Corporate & Professional Services",
    description:
      "Internal dashboards, workflow automation, dedicated IT staff, and research and reporting support.",
  },
];

export default function IndustriesSection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-20 text-[#0B1E3A] sm:py-24"
      aria-labelledby="industries-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Option B) */}
        <div className="mx-auto max-w-3xl text-center">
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
            Who We Work With
          </p>
          <h2
            id="industries-heading"
            className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.12s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s",
            }}
          >
            Solutions for every sector that is{" "}
            <span className="text-[#D0082B]">going digital.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#142E46]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.2s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
            }}
          >
            From classrooms to city offices to growing shops, we bring practical
            technology, skilled people, and clear data to organizations across
            India.
          </p>
        </div>

        {/* 4x3 Hairline-Divided Grid */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#142E46]/15 bg-[#142E46]/15 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((item, index) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
                  transition: `opacity 0.6s ease-out ${0.12 + (index % 4) * 0.06 + Math.floor(index / 4) * 0.08}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.12 + (index % 4) * 0.06 + Math.floor(index / 4) * 0.08}s`,
                }}
                className="group flex flex-col bg-white p-7 hover:bg-[#142E46]/[0.03] sm:p-8"
              >
                <div className="relative inline-flex w-fit items-center">
                  <Icon
                    className="h-8 w-8 text-[#0B1E3A] transition-colors duration-200 group-hover:text-[#D0082B]"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#D0082B]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-[17px] font-bold leading-snug text-[#0B1E3A]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#142E46]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

