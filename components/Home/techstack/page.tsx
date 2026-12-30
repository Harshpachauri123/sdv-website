'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiFastapi,
} from 'react-icons/si';
import { FaTable, FaFire, FaShieldAlt, FaBox } from 'react-icons/fa';

interface TechItem {
  name: string;
  category: 'frontend' | 'backend';
  icon: React.ReactNode;
  brandColor: string;
}

const technologies: TechItem[] = [
  { name: 'React.js', category: 'frontend', icon: <SiReact className="text-4xl" />, brandColor: '#61DAFB' },
  { name: 'Next.js', category: 'frontend', icon: <SiNextdotjs className="text-4xl" />, brandColor: '#FFFFFF' },
  { name: 'TypeScript', category: 'frontend', icon: <SiTypescript className="text-4xl" />, brandColor: '#3178C6' },
  { name: 'JavaScript', category: 'frontend', icon: <SiJavascript className="text-4xl" />, brandColor: '#F7DF1E' },
  { name: 'Tailwind CSS', category: 'frontend', icon: <SiTailwindcss className="text-4xl" />, brandColor: '#38BDF8' },
  { name: 'TanStack Query', category: 'frontend', icon: <FaFire className="text-4xl" />, brandColor: '#FF4154' },
  { name: 'TanStack Table', category: 'frontend', icon: <FaTable className="text-4xl" />, brandColor: '#6366F1' },
  { name: 'Zustand', category: 'frontend', icon: <FaBox className="text-4xl" />, brandColor: '#D97706' },
  { name: 'Zod', category: 'frontend', icon: <FaShieldAlt className="text-4xl" />, brandColor: '#3E67B1' },
  { name: 'Node.js', category: 'backend', icon: <SiNodedotjs className="text-4xl" />, brandColor: '#5FA04E' },
  { name: 'NestJS', category: 'backend', icon: <SiNestjs className="text-4xl" />, brandColor: '#E0234E' },
  { name: 'FastAPI', category: 'backend', icon: <SiFastapi className="text-4xl" />, brandColor: '#009688' },
];

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend'>('all');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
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

  const filteredTech = technologies.filter(
    (tech) => activeTab === 'all' || tech.category === activeTab
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0B1E3A] px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="tech-stack-heading"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Tabs Header */}
        <div
          className="mb-12 flex flex-wrap justify-center gap-3"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 32px, 0)',
            transition:
              'opacity 0.65s ease-out 0.05s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s',
          }}
        >
          {[
            { id: 'all', label: 'All Technologies' },
            { id: 'frontend', label: 'Frontend & State' },
            { id: 'backend', label: 'Backend & APIs' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'all' | 'frontend' | 'backend')}
                aria-pressed={isActive}
                className={`min-h-11 rounded-full border px-6 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D0082B] ${
                  isActive
                    ? 'border-[#D0082B] bg-[#D0082B] text-white'
                    : 'border-white/20 bg-[#142E46] text-white/85 hover:border-[#D0082B] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Section */}
          <div className="space-y-5 lg:col-span-5">
            <p
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 32px, 0)',
                transition:
                  'opacity 0.65s ease-out 0.1s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#D0082B]" aria-hidden="true" />
              Technologies We Use
            </p>
            <h2
              id="tech-stack-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 36px, 0)',
                transition:
                  'opacity 0.7s ease-out 0.18s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.18s',
              }}
            >
              We choose technologies based on your{' '}
              <span className="text-[#D0082B]">goals</span>, not trends.
            </h2>
            <p
              className="text-base leading-relaxed text-white/80"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 36px, 0)',
                transition:
                  'opacity 0.7s ease-out 0.26s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.26s',
              }}
            >
              Get an unbiased perspective on the best frameworks and tools for
              your project. With 50+ completed projects, we&apos;ve seen enough
              to save you from trouble.
            </p>
          </div>

          {/* Right Tech Grid Section */}
          <div className="grid grid-cols-2 gap-3.5 rounded-2xl border border-white/15 bg-[#142E46]/60 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6 md:grid-cols-4 lg:col-span-7">
            {filteredTech.map((tech, index) => {
              const isHovered = hoveredTech === tech.name;
              return (
                <div
                  key={tech.name}
                  onMouseEnter={() => setHoveredTech(tech.name)}
                  onMouseLeave={() => setHoveredTech(null)}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView
                      ? isHovered
                        ? 'translate3d(0, -4px, 0)'
                        : 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 34px, 0)',
                    borderColor: isHovered ? tech.brandColor : undefined,
                    boxShadow: isHovered
                      ? `0 10px 26px ${tech.brandColor}28`
                      : undefined,
                    transition: `opacity 0.55s ease-out ${0.12 + index * 0.04}s, transform 0.25s ease-out, border-color 0.25s ease-out, box-shadow 0.25s ease-out`,
                  }}
                  className="group flex min-h-[118px] cursor-pointer flex-col items-center justify-center rounded-xl border border-white/15 bg-[#0B1E3A] p-4 text-center hover:bg-[#142E46]"
                >
                  <div
                    className="mb-3 flex h-12 w-12 items-center justify-center transition-all duration-200 group-hover:scale-110"
                    style={{ color: isHovered ? tech.brandColor : '#FFFFFF' }}
                  >
                    {tech.icon}
                  </div>
                  <span
                    className="text-sm font-semibold transition-colors duration-200"
                    style={{ color: isHovered ? tech.brandColor : 'rgba(255,255,255,0.9)' }}
                  >
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
