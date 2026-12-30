"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "What services does SDV Edutech provide?",
    answer:
      "We deliver custom software development, responsive websites, UI/UX design, GIS mapping & spatial analysis, field survey management, outsourcing support, SEO & digital marketing, and sanitation & community program execution.",
  },
  {
    question: "How does your fixed pricing model work?",
    answer:
      "Every project starts with a clear scope document and fixed quote before work begins. You know exactly what is included, the delivery milestones, and the total cost — with no hidden fees or surprise charges.",
  },
  {
    question: "How long does it take to build a website or custom software?",
    answer:
      "A standard business website typically takes 2 to 4 weeks. Dynamic web applications and custom software modules usually take 4 to 10 weeks depending on features, integrations, and review cycles.",
  },
  {
    question: "Do you work with government bodies and educational institutions?",
    answer:
      "Yes. We actively work with local government bodies, schools, colleges, NGOs, and businesses across India on portals, digital records, surveys, GIS planning, and skill-training programmes.",
  },
  {
    question: "Will I get full source code ownership after delivery?",
    answer:
      "Yes. Once the project is completed and handed over, you receive full source code ownership along with the required documentation and guidance to manage your platform.",
  },
  {
    question: "Do you provide support and maintenance after launch?",
    answer:
      "Yes. Every package includes free post-launch support ranging from 1 to 6 months depending on the plan. After that, we offer flexible ongoing support and improvement retainers.",
  },
  {
    question: "How can we get started on a project?",
    answer:
      "Simply reach out through our Contact page with your requirements. Our team will schedule a quick consultation, review your goals, and share a clear plan and quote within 24 hours.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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
      className="w-full bg-white px-4 py-20 text-[#0B1E3A] sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Info Column */}
        <div className="lg:col-span-5">
          <p
            className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 32px, 0)",
              transition:
                "opacity 0.65s ease-out 0.05s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
            }}
          >
            <span className="h-[2px] w-7 bg-[#D0082B]" aria-hidden="true" />
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.12s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s",
            }}
          >
            Frequently Asked{" "}
            <span className="text-[#D0082B]">Questions</span>
          </h2>
          <p
            className="mt-4 text-base leading-relaxed text-[#142E46]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 36px, 0)",
              transition:
                "opacity 0.7s ease-out 0.2s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
            }}
          >
            Quick answers to common questions about our services, pricing,
            timelines, and how we work with your team.
          </p>

          {/* Still Have Questions Card */}
          <div
            className="mt-8 rounded-2xl border border-[#0B1E3A] bg-[#0B1E3A] p-6 text-white shadow-[0_14px_30px_rgba(11,30,58,0.14)] sm:p-7"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
              transition:
                "opacity 0.75s ease-out 0.28s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.28s",
            }}
          >
            <h3 className="text-lg font-bold">Still have questions?</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Can&apos;t find the answer you&apos;re looking for? Talk to our
              team and get a clear response within 24 hours.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D0082B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0B1E3A]"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Accordion Column */}
        <div className="space-y-3.5 lg:col-span-7">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 40px, 0)",
                  transition: `opacity 0.65s ease-out ${0.15 + index * 0.07}s, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + index * 0.07}s`,
                }}
                className={`overflow-hidden rounded-2xl border ${
                  isOpen
                    ? "border-[#D0082B]/40 bg-white shadow-[0_10px_26px_rgba(11,30,58,0.08)]"
                    : "border-[#142E46]/15 bg-white hover:border-[#142E46]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`text-[15px] font-bold leading-snug sm:text-base ${
                      isOpen ? "text-[#D0082B]" : "text-[#0B1E3A]"
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? "border-[#D0082B] bg-[#D0082B] text-white"
                        : "border-[#142E46]/20 bg-white text-[#0B1E3A]"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#142E46]/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#142E46]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
