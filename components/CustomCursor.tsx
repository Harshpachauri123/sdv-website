"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isOnDark, setIsOnDark] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with a fine pointer
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      setIsHovering(
        Boolean(target?.closest("a, button, [role='button'], input, textarea, select"))
      );

      // Detect if cursor is over a dark background section
      let el: HTMLElement | null = target;
      let dark = false;
      while (el) {
        const bg = window.getComputedStyle(el).backgroundColor;
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const alpha = match[4] === undefined ? 1 : Number(match[4]);
          if (alpha > 0.2) {
            const luminance =
              0.299 * Number(match[1]) +
              0.587 * Number(match[2]) +
              0.114 * Number(match[3]);
            dark = luminance < 140;
            break;
          }
        }
        el = el.parentElement;
      }
      setIsOnDark(dark);
    };

    const handleLeave = () => setIsVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    document.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mousedown", handleDown);
    document.addEventListener("mouseup", handleUp);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseup", handleUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Smooth Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border-2 transition-[width,height,border-color,background-color,opacity] duration-200 ease-out ${
          isHovering
            ? isOnDark
              ? "h-12 w-12 border-white bg-white/15"
              : "h-12 w-12 border-[#D0082B] bg-[#D0082B]/10"
            : isOnDark
              ? "h-8 w-8 border-white/85 bg-transparent"
              : "h-8 w-8 border-[#D0082B]/70 bg-transparent"
        } ${isPressed ? "scale-90" : "scale-100"}`}
      />
      {/* Inner Crisp Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] rounded-full transition-[width,height,background-color,box-shadow,opacity] duration-150 ${
          isOnDark
            ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.75)]"
            : "bg-[#D0082B] shadow-[0_0_8px_rgba(208,8,43,0.65)]"
        } ${isHovering ? "h-2.5 w-2.5" : "h-2 w-2"} ${isPressed ? "scale-75" : "scale-100"}`}
      />
    </>
  );
}

