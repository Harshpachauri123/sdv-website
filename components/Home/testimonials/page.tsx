"use client";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
  featured?: boolean;
};

const leftColumn: Testimonial[] = [
  {
    quote:
      "SDV Edutech delivered our municipal website and record management workflow ahead of schedule. The team was transparent at every step and quick to respond to feedback.",
    name: "Rajesh Sharma",
    role: "PROJECT COORDINATOR",
    image: "/testimonial-image/test1.jfif",
  },
  {
    quote:
      "Their GIS mapping and field survey validation saved our team weeks of manual work. Every report was clear, structured, and ready for decision-making.",
    name: "Anita Verma",
    role: "GIS & PLANNING LEAD",
    image: "/testimonial-image/test5.jfif",
    featured: true,
  },
  {
    quote:
      "From wireframes to final launch, the software feels simple for non-technical staff to use every single day. Reliable support even after handover.",
    name: "Vikram Patel",
    role: "OPERATIONS MANAGER",
    image: "/testimonial-image/test4.jfif",
  },
];

const rightColumn: Testimonial[] = [
  {
    quote:
      "We hired SDV Edutech for a custom business portal and SEO setup. Our online inquiries improved steadily and the site runs fast on mobile devices.",
    name: "Neha Gupta",
    role: "E-COMMERCE FOUNDER",
    image: "/testimonial-image/test3.jfif",
  },
  {
    quote:
      "Their sanitation and field execution tracking helped us monitor progress across wards with accurate daily updates and clean documentation.",
    name: "Amit Kumar",
    role: "PROGRAMME OFFICER",
    image: "/testimonial-image/test2.jfif",
  },
  {
    quote:
      "A dependable partner for both software development and dedicated technical support. Honest pricing and no hidden surprises during delivery.",
    name: "Priya Singh",
    role: "EDUCATION DIRECTOR",
    image: "/testimonial-image/test1.jfif",
    featured: true,
  },
];

const FLOWER_PATH =
  "M50,6 C58,6 62,15 69,13 C77,10 85,17 83,26 C81,33 91,37 92,45 C93,53 85,59 87,67 C89,75 82,83 73,82 C66,81 62,90 54,92 C46,94 40,86 32,88 C24,90 16,83 18,74 C20,67 10,63 9,55 C8,47 16,41 14,33 C12,25 19,17 28,18 C35,19 39,10 47,8 C48,7 49,6 50,6 Z";

function TestimonialCard({ item }: { item: Testimonial }) {
  const isDark = Boolean(item.featured);
  const clipId = `scallop-${item.name.toLowerCase().replace(/[^a-z0-9]/g, "")}`;

  return (
    <article className="relative pt-8">
      {/* Perfectly Scaled Overlapping Scalloped Avatar */}
      <div className="absolute left-5 top-0 z-10 h-[86px] w-[86px] drop-shadow-[0_10px_18px_rgba(11,30,58,0.18)]">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <clipPath id={clipId}>
              <path d={FLOWER_PATH} />
            </clipPath>
          </defs>
          {/* Outer Scalloped Border */}
          <path
            d={FLOWER_PATH}
            fill={isDark ? "#D0082B" : "#FFFFFF"}
          />
          {/* Inner Properly Cropped Image */}
          <g clipPath={`url(#${clipId})`}>
            <image
              href={item.image}
              x="4"
              y="4"
              width="92"
              height="92"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <path
            d={FLOWER_PATH}
            fill="none"
            stroke={isDark ? "#D0082B" : "#FFFFFF"}
            strokeWidth="5"
          />
        </svg>
      </div>

      {/* Rounded Card Body */}
      <div
        className={`rounded-[28px] border px-6 pb-7 pt-6 transition-all duration-300 ${isDark
            ? "border-[#0B1E3A] bg-[#0B1E3A] text-white shadow-[0_16px_34px_rgba(11,30,58,0.2)]"
            : "border-[#142E46]/15 bg-white text-[#0B1E3A] shadow-[0_10px_26px_rgba(11,30,58,0.06)] hover:border-[#D0082B]/40"
          }`}
      >
        {/* Name & Role beside Scalloped Avatar */}
        <div className="min-h-[48px] pl-[88px]">
          <p
            className={`text-lg font-bold leading-tight ${isDark ? "text-white" : "text-[#D0082B]"
              }`}
          >
            {item.name}
          </p>
          <p
            className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${isDark ? "text-white/75" : "text-[#142E46]"
              }`}
          >
            {item.role}
          </p>
        </div>

        {/* Quote */}
        <p
          className={`mt-5 text-[14px] leading-relaxed ${isDark ? "text-white/90" : "text-[#142E46]"
            }`}
        >
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-white px-4 py-24 text-[#0B1E3A] sm:px-6 sm:py-32 lg:px-8"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
            <span className="h-[2px] w-7 bg-[#D0082B]" aria-hidden="true" />
            What People Say
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 text-3xl font-extrabold uppercase leading-[1.12] tracking-tight text-[#0B1E3A] sm:text-5xl"
          >
            Trusted by{" "}
            <span className="text-[#D0082B]">organizations</span> &amp; teams
            across India
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#142E46]">
            Hear how schools, local bodies, and growing businesses use our
            software, GIS solutions, and digital services to work smarter every
            day.
          </p>
        </div>

        {/* Right Dual Opposite Vertical Marquee Columns */}
        <div className="relative lg:col-span-7">
          {/* Top & Bottom Soft White Fades */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-white to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />

          <div className="grid h-[640px] grid-cols-1 gap-6 overflow-hidden sm:grid-cols-2">
            {/* Column 1: Top to Bottom */}
            <div className="overflow-hidden">
              <div className="testimonials-track-ttb flex flex-col gap-6">
                {[...leftColumn, ...leftColumn].map((item, idx) => (
                  <TestimonialCard key={`col1-${item.name}-${idx}`} item={item} />
                ))}
              </div>
            </div>

            {/* Column 2: Bottom to Top */}
            <div className="hidden overflow-hidden sm:block">
              <div className="testimonials-track-btt flex flex-col gap-6">
                {[...rightColumn, ...rightColumn].map((item, idx) => (
                  <TestimonialCard key={`col2-${item.name}-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
