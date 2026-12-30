"use client";

import { useEffect, useRef, useState } from "react";

export default function WhoHeading() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <h2
      ref={headingRef}
      id="who-heading"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 38px, 0)",
        transition:
          "opacity 0.75s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      Technology for a smarter,{" "}
      <span className="text-[#D0082B]">more connected future.</span>
    </h2>
  );
}
