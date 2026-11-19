'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  MapPin,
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
    title: 'Diwali Celebrations ',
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
  'EdTech Solutions',
  'Software & Web',
  'Campus & Labs',
  'Events & Workshops',
];

function TiltCard({ item, index, onSelect }: GalleryCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 11;
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 11;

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
        animationDelay: `${index * 70}ms`,
      }}
      onClick={() => onSelect(item)}
      className="group relative h-[390px] w-full cursor-pointer animate-[cardEnter_0.6s_cubic-bezier(0.16,1,0.3,1)_both]"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_35px_-12px_rgba(15,23,42,0.12)] transition-transform duration-200 ease-out group-hover:border-indigo-400/70 group-hover:shadow-[0_25px_55px_-15px_rgba(79,70,229,0.24)]"
      >
        {/* Dynamic Light Glare */}
        <div
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.45) 0%, transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        />

        {/* Public Folder Image */}
        <div className="relative h-full w-full overflow-hidden bg-slate-100">
          <Image
            src={item.src}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/10 transition-opacity duration-300 group-hover:opacity-95" />
        </div>

        {/* Bottom Elevated Content (3D Z-Depth) */}
        <div
          style={{ transform: 'translateZ(44px)' }}
          className="absolute right-0 bottom-0 left-0 z-30 flex items-end justify-between gap-4 p-6"
        >
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-sky-200">
              {item.title}
            </h3>
          </div>

          <div className="shrink-0 rounded-xl border border-white/25 bg-white/15 p-3 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-indigo-400 group-hover:bg-indigo-600">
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeItem) return;
      if (e.key === 'Escape') setActiveItem(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, handleNext, handlePrev]);

  return (
    <div className="gallery-page relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 text-slate-900 selection:bg-indigo-600 selection:text-white">
      <style jsx global>{`
        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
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

      {/* Soft Light Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-28 -left-28 h-[460px] w-[460px] rounded-full bg-indigo-200/45 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-sky-200/45 blur-[130px]" />

      {/* Subtle Light Enterprise Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:44px_44px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">
        {/* Light Enterprise Hero Header */}
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-xs backdrop-blur-md">
            <Layers className="h-3.5 w-3.5 text-indigo-600" />
            SDV Edutech Showcase
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-sky-700">
              <MapPin className="h-3 w-3 text-sky-600" /> Agra
            </span>
          </div>

          <h1 className="bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
            Life at SDV Edutech 
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Explore our technology solutions, learning platforms, and campus
            initiatives at SDV Edutech in Agra through an interactive 3D
            spatial showcase.
          </p>
        </header>

        {/* Category Filter Pills */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'scale-105 bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'border border-slate-200 bg-white text-slate-700 shadow-2xs hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3D Animated Grid */}
        <section className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, index) => (
            <TiltCard
              key={`${selectedCategory}-${item.id}`}
              item={item}
              index={index}
              onSelect={setActiveItem}
            />
          ))}
        </section>
      </div>

      {/* Light Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: 'modalFade 0.25s cubic-bezier(0.16, 1, 0.3, 1) both',
            }}
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                  {activeItem.title}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveItem(null)}
                className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lightbox Image Viewport */}
            <div className="relative h-[52vh] w-full bg-slate-100 sm:h-[64vh]">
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
                className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-3 text-slate-800 shadow-md backdrop-blur-md transition hover:bg-indigo-600 hover:text-white"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={handleNext}
                className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-3 text-slate-800 shadow-md backdrop-blur-md transition hover:bg-indigo-600 hover:text-white"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4">
              <span className="hidden shrink-0 items-center gap-1.5 text-xs text-slate-500 md:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                Use ← / → keys or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
