"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Award, BadgeCheck, Maximize2, X } from "lucide-react";

const recognitions = [
  { title: "MSME Certified", category: "Government of India", image: "/msme.jpeg" },
  { title: "Compilance Certified", category: "Strategic Partnership", image: "/compilance.jpeg" },
  { title: "ISO Certified", category: "Innovation & Excellence", image: "/iso.jpg" },
];

function RecognitionArtwork() {
  return (
    <div className="recognition-placeholder" aria-hidden="true">
      <span className="recognition-orbit recognition-orbit-one" />
      <span className="recognition-orbit recognition-orbit-two" />
      <span className="recognition-seal"><Award size={38} strokeWidth={1.25} /></span>
      <span className="recognition-placeholder-label">CERTIFIED · RECOGNIZED · TRUSTED</span>
    </div>
  );
}

export default function GallerySlider() {
  const [selected, setSelected] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      ref={sectionRef}
      className={`recognition-section${inView ? " recognition-in-view" : ""}`}
      aria-labelledby="recognition-heading"
    >
      <div className="recognition-shell">
        <div className="recognition-heading">
          <span
            className="recognition-eyebrow"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition: "opacity 0.7s ease-out 0.05s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
            }}
          >
            <span /> CERTIFICATIONS
          </span>
          <h2
            id="recognition-heading"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition: "opacity 0.75s ease-out 0.15s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
            }}
          >
            Our <span>Recognition and Certifications</span>
          </h2>
          <p
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition: "opacity 0.75s ease-out 0.25s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.25s",
            }}
          >
            Milestones that reflect the trust, quality, and care behind every solution.
          </p>
        </div>

        <div className="recognition-carousel">
          <div className="recognition-track">
            {recognitions.map((item, index) => (
              <article
                className="recognition-card"
                key={item.title}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 44px, 0)",
                  transition: `opacity 0.75s ease-out ${0.28 + index * 0.12}s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${0.28 + index * 0.12}s`,
                }}
              >
                <div className="recognition-art">
                  {item.image ? (
                    <Image src={item.image} alt={item.title} fill sizes="(max-width: 680px) 84vw, (max-width: 1100px) 44vw, 340px" className="recognition-image" />
                  ) : <RecognitionArtwork />}
                  <button className="recognition-zoom" type="button" onClick={() => setSelected(index)} aria-label={`Open ${item.title}`}>
                    <Maximize2 size={15} aria-hidden="true" />
                  </button>
                </div>
                <div className="recognition-card-copy">
                  <span className="recognition-card-category"><BadgeCheck size={14} aria-hidden="true" /> {item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {selected !== null && (
        <div className="recognition-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div className="recognition-modal-panel" role="dialog" aria-modal="true" aria-labelledby="recognition-modal-title">
            <button className="recognition-modal-close" type="button" onClick={() => setSelected(null)} aria-label="Close preview"><X size={19} /></button>
            <div className="recognition-modal-art">
              {recognitions[selected].image ? (
                <Image src={recognitions[selected].image} alt={recognitions[selected].title} fill sizes="(max-width: 700px) 90vw, 700px" className="recognition-image" />
              ) : <RecognitionArtwork />}
            </div>
            <div className="recognition-modal-copy">
              <span className="recognition-card-category"><BadgeCheck size={14} aria-hidden="true" /> {recognitions[selected].category}</span>
              <h2 id="recognition-modal-title">{recognitions[selected].title}</h2>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .recognition-section {
          background: #0b1e3a !important;
          color: #ffffff !important;
        }
        .recognition-eyebrow {
          color: #d0082b !important;
        }
        .recognition-eyebrow span {
          background: #d0082b !important;
        }
        .recognition-heading h2 {
          color: #ffffff !important;
        }
        .recognition-heading h2 span {
          color: #d0082b !important;
          -webkit-text-fill-color: #d0082b !important;
          background: none !important;
        }
        .recognition-heading p {
          color: rgba(255, 255, 255, 0.8) !important;
        }
        .recognition-card {
          background: #142e46 !important;
          border-color: rgba(255, 255, 255, 0.16) !important;
        }
        .recognition-card:hover {
          border-color: #d0082b !important;
        }
        .recognition-art {
          background: #0b1e3a !important;
          padding: 0 !important;
          overflow: hidden !important;
        }
        .recognition-art :global(.recognition-image) {
          object-fit: cover !important;
        }
        .recognition-zoom {
          background: #0b1e3a !important;
          color: #ffffff !important;
          border-color: rgba(255, 255, 255, 0.25) !important;
        }
        .recognition-zoom:hover {
          background: #d0082b !important;
          border-color: #d0082b !important;
        }
        .recognition-card-category {
          color: #d0082b !important;
        }
        .recognition-card-copy h3 {
          color: #ffffff !important;
        }
        .recognition-modal {
          background: rgba(0, 0, 0, 0.8) !important;
        }
        .recognition-modal-panel {
          background: #142e46 !important;
          border-color: rgba(255, 255, 255, 0.2) !important;
          color: #ffffff !important;
        }
        .recognition-modal-close {
          background: #0b1e3a !important;
          color: #ffffff !important;
        }
        .recognition-modal-close:hover {
          background: #d0082b !important;
        }
        .recognition-modal-copy h2 {
          color: #ffffff !important;
        }
      `}</style>
    </section>
  );
}




