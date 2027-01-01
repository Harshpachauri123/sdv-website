'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Images,
} from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  description: string;
  badge?: string;
}

interface GalleryCard3DProps {
  item: GalleryItem;
  index: number;
  featured?: boolean;
  onSelect: (item: GalleryItem) => void;
}

// 👇 Apni public folder ki images ka path yahan update karein
const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    title: 'Team Spirit in Action',
    category: 'EdTech Solutions',
    src: '/birthday.jpg',
    description:
      'Interactive digital learning ecosystem engineered for institutions and students across Agra.',
    badge: 'Flagship',
  },
  {
    id: '2',
    title: 'Leadership & Core Team',
    category: 'Software & Web',
    src: '/diwali.jpg',
    description:
      'High-availability full-stack applications built with modern TypeScript, React, and cloud infrastructure.',
    badge: 'Featured',
  },
  {
    id: '3',
    title: 'SDV Edutech Office',
    category: 'Office',
    src: '/office.jpg',
    description:
      'Hands-on technical training hub and live project development studio in Agra.',
  },
  {
    id: '4',
    title: 'Minds Behind SDV Edutech',
    category: 'Office',
    src: '/officearea.jpg',
    description:
      'Hands-on technical training hub and live project development studio in Agra.',
  },
  {
    id: '5',
    title: 'SDV Edutech',
    category: 'Office',
    src: '/gate.jpg',
    description:
      'Hands-on technical training hub and live project development studio in Agra.',
  },
  {
    id: '6',
    title: 'Celebrations of Diwali',
    category: 'Events & Workshops',
    src: '/rangoli.jpg',
    description:
      'Automated analytics, performance tracking, and adaptive test modules for educators.',
  },
  {
    id: '7',
    title: 'Diwali Celebrations',
    category: 'Software & Web',
    src: '/celebrations.jpg',
    description:
      'Streamlined admissions, attendance, fee management, and reporting for schools and colleges.',
  },
  {
    id: '8',
    title: 'Moments That Matter',
    category: 'Events & Workshops',
    src: '/officetime.jpg',
    description:
      'Practical coding bootcamps, seminars, and industry readiness sessions hosted by SDV Edutech.',
  },
];

const CATEGORIES = [
  'All',
  'Office',
  'Events & Workshops',
  'EdTech Solutions',
  'Software & Web',
];

function TiltCard({ item, index, featured = false, onSelect }: GalleryCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 8;

    setTilt({ rotateX, rotateY });
    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      style={{
        perspective: '1200px',
        animation: `cardFlipIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 85}ms both`,
      }}
      onClick={() => onSelect(item)}
      className={`group relative h-[280px] w-full cursor-pointer ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-[#0B1E3A]/12 bg-[#0B1E3A] shadow-[0_14px_34px_-12px_rgba(11,30,58,0.18)] transition-all duration-200 ease-out group-hover:border-[#D0082B] group-hover:shadow-[0_24px_48px_-14px_rgba(11,30,58,0.32)]"
      >
        {/* Subtle Light Glare */}
        <div
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.28) 0%, transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        />

        {/* Diagonal Shine Sweep on Hover */}
        <div className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

        {/* Animated Crimson Bottom Accent Bar */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-40 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#D0082B] via-[#ff4d6d] to-[#D0082B] transition-transform duration-500 ease-out group-hover:scale-x-100" />

        {/* Image */}
        <div className="relative h-full w-full overflow-hidden bg-[#142E46]">
          <Image
            src={item.src}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E3A]/95 via-[#0B1E3A]/35 to-transparent transition-opacity duration-300" />
        </div>

        {/* Top Badge */}
        {item.badge && (
          <div
            style={{ transform: 'translateZ(28px)' }}
            className="absolute top-4 left-4 z-30"
          >
            <span className="inline-flex items-center rounded-full bg-[#D0082B] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-md">
              {item.badge}
            </span>
          </div>
        )}

        {/* Bottom Elevated Content */}
        <div
          style={{ transform: 'translateZ(40px)' }}
          className="absolute right-0 bottom-0 left-0 z-30 flex items-end justify-between gap-3 p-4 sm:p-5"
        >
          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-bold tracking-[0.14em] text-[#ff4d6d] uppercase">
              {item.category}
            </p>
            <h3 className="truncate text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-white sm:text-xl">
              {item.title}
            </h3>
          </div>

          <div className="shrink-0 rounded-xl border border-white/20 bg-white/12 p-2.5 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#D0082B] group-hover:bg-[#D0082B]">
            <Maximize2 className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPageContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handleNext = useCallback(() => {
    if (!activeItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === activeItem.id);
    setActiveItem(visibleItems[(idx + 1) % visibleItems.length]);
  }, [activeItem, visibleItems]);

  const handlePrev = useCallback(() => {
    if (!activeItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === activeItem.id);
    setActiveItem(
      visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
    );
  }, [activeItem, visibleItems]);

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeItem, handleNext, handlePrev]);

  const activeIndex = activeItem
    ? visibleItems.findIndex((i) => i.id === activeItem.id)
    : -1;

  return (
    <div className="gallery-page min-h-screen bg-white text-[#0B1E3A] selection:bg-[#D0082B] selection:text-white">
      <style jsx global>{`
        @keyframes cardFlipIn {
          from {
            opacity: 0;
            transform: perspective(1000px) rotateX(18deg) translateY(36px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: perspective(1000px) rotateX(0deg) translateY(0) scale(1);
          }
        }
        @keyframes modalFade {
          from {
            opacity: 0;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      {/* Hero Section — Clean White Background with Subtle Grid */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white px-4 pt-28 pb-14 text-[#0B1E3A] sm:px-6 sm:pt-32 sm:pb-16 lg:px-8">
        {/* Subtle Grid Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,30,58,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,30,58,0.06)_1px,transparent_1px)] bg-[size:44px_44px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#D0082B] uppercase">
            <span className="h-[2px] w-7 bg-[#D0082B]" aria-hidden="true" />
            SDV Edutech Showcase
            <span className="text-[#0B1E3A]/30">•</span>
            <span className="inline-flex items-center gap-1 text-[#0B1E3A]/80">
              <MapPin className="h-3.5 w-3.5 text-[#D0082B]" />
              Agra
            </span>
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl md:text-6xl">
            Life at <span className="text-[#D0082B]">SDV Edutech</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#142E46] sm:text-base md:text-lg">
            A glimpse into our workspace, team celebrations, and the culture
            driving digital innovation and education excellence in Agra.
          </p>

          {/* Compact Stats Bar */}
          <div className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-[#D0082B]/20 bg-white/85 px-6 py-3.5 shadow-sm backdrop-blur-sm sm:gap-8">
            <div className="flex items-center gap-2.5">
              <Images className="h-4 w-4 text-[#D0082B]" />
              <span className="text-sm font-bold text-[#0B1E3A]">
                {GALLERY_ITEMS.length}
              </span>
              <span className="text-xs text-[#142E46]/75">Moments</span>
            </div>
            <div className="h-4 w-px bg-[#0B1E3A]/15" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#0B1E3A]">
                {CATEGORIES.length - 1}
              </span>
              <span className="text-xs text-[#142E46]/75">Categories</span>
            </div>
            <div className="h-4 w-px bg-[#0B1E3A]/15" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#0B1E3A]">Agra</span>
              <span className="text-xs text-[#142E46]/75">HQ Studio</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Section — Clean White Background */}
      <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Category Filter Bar */}
          <div className="mb-10 flex justify-center sm:mb-12">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#D0082B]/15 bg-white/90 p-2 shadow-[0_10px_28px_-10px_rgba(208,8,43,0.16)] backdrop-blur-sm">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((i) => i.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 sm:px-5 ${
                      active
                        ? 'bg-[#D0082B] text-white shadow-[0_6px_16px_rgba(208,8,43,0.28)]'
                        : 'text-[#0B1E3A] hover:bg-[#FFF1F3] hover:text-[#D0082B]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold leading-none ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-[#D0082B]/10 text-[#D0082B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Bento Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visibleItems.map((item, index) => (
              <TiltCard
                key={`${selectedCategory}-${item.id}`}
                item={item}
                index={index}
                featured={false}
                onSelect={setActiveItem}
              />
            ))}
          </div>

          {/* Subtle Bottom Callout Strip */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#D0082B]/15 bg-white/85 px-6 py-6 text-center shadow-[0_12px_32px_-14px_rgba(11,30,58,0.12)] backdrop-blur-sm sm:flex-row sm:px-8 sm:text-left">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#D0082B] uppercase">
                Visit SDV Edutech
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#0B1E3A] sm:text-xl">
                Want to collaborate or explore our Agra studio?
              </h2>
            </div>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#D0082B] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(208,8,43,0.28)] transition hover:-translate-y-0.5 hover:bg-[#b00623]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal — Rendered via Portal so it always opens as a centered fullscreen popup */}
      {activeItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#0B1E3A]/85 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                animation:
                  'modalFade 0.25s cubic-bezier(0.22, 1, 0.36, 1) both',
              }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#142E46] shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/12 bg-[#0B1E3A] px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#D0082B] uppercase">
                    {activeItem.category}
                  </p>
                  <h2 className="truncate text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </h2>
                </div>

                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setActiveItem(null)}
                  className="shrink-0 rounded-full border border-white/20 bg-white/10 p-2 text-white transition hover:border-[#D0082B] hover:bg-[#D0082B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="relative h-[52vh] w-full bg-[#0B1E3A] sm:h-[62vh]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  priority
                  className="object-contain"
                />

                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={handlePrev}
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-[#0B1E3A]/85 p-2.5 text-white shadow-lg backdrop-blur-md transition hover:border-[#D0082B] hover:bg-[#D0082B] sm:left-4 sm:p-3"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>

                <button
                  type="button"
                  aria-label="Next image"
                  onClick={handleNext}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-[#0B1E3A]/85 p-2.5 text-white shadow-lg backdrop-blur-md transition hover:border-[#D0082B] hover:bg-[#D0082B] sm:right-4 sm:p-3"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 bg-[#0B1E3A] px-5 py-3.5 text-xs text-white/75 sm:px-6">
                <p className="max-w-2xl leading-relaxed">
                  {activeItem.description}
                </p>
                <span className="shrink-0 font-semibold text-white/90">
                  {activeIndex + 1} / {visibleItems.length}
                  <span className="ml-2 hidden text-white/50 sm:inline">
                    • Use ← / → or Esc
                  </span>
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
