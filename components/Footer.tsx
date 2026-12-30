import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Clients", href: "/#clients" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "WhatsApp", href: "https://wa.me/919027811488", icon: "whatsapp" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "Twitter", href: "https://x.com/", icon: "x" },
];

function SocialMark({ type }: { type: string }) {
  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M20.5 3.5A11.9 11.9 0 0 0 12 .1C5.4.1.1 5.4.1 12c0 2.1.6 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.5h.1c6.6 0 12-5.4 12-12 0-3.2-1.3-6.1-3.6-8.3ZM12 21.7c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.6 9.6 0 1 1 12 21.7Zm5.3-7.2c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z" />
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6ZM8 18H5V9h3v9ZM6.5 7.8A1.8 1.8 0 1 1 6.5 4a1.8 1.8 0 0 1 0 3.7ZM19 18h-3v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V18h-3V9h2.9v1.2h.1a3.2 3.2 0 0 1 2.8-1.5c3 0 3.5 2 3.5 4.5V18Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full border-t-4 border-[#D0082B] bg-[#0B1E3A] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column with Larger Clear Logo */}
          <section className="space-y-6 lg:col-span-5" aria-label="About SDV Edutech">
            <Link
              href="/"
              className="inline-flex flex-col items-start gap-3"
              aria-label="SDV Edutech home"
            >
              <img
                src="/logo-white.png"
                alt="SDV Edutech Logo"
                className="h-16 w-auto object-contain mix-blend-screen sm:h-20"
              />
              <span className="text-sm font-bold tracking-[0.14em] text-white/90">
                SDV EDUTECH PVT. LTD.
              </span>
            </Link>

            <p className="max-w-sm text-[15px] leading-relaxed text-white/80 sm:text-base">
              Thoughtful technology for smarter learning, stronger communities,
              and a more connected future.
            </p>

            <div className="flex items-center gap-3" aria-label="Social media">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#142E46] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0082B] hover:bg-[#D0082B]"
                >
                  <SocialMark type={social.icon} />
                </a>
              ))}
            </div>
          </section>

          {/* Navigation Column */}
          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-white/85 transition-colors hover:text-white sm:text-base"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#D0082B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Column */}
          <section className="lg:col-span-4" aria-labelledby="footer-contact-title">
            <h2
              id="footer-contact-title"
              className="text-sm font-bold uppercase tracking-[0.16em] text-[#D0082B]"
            >
              Get in touch
            </h2>

            <div className="mt-5 space-y-4">
              <a
                href="tel:+919027811488"
                className="group flex items-start gap-3.5 text-[15px] text-white/90 transition-colors hover:text-white"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Call us
                  </small>
                  <span className="font-semibold">+91 90278 11488</span>
                </span>
              </a>

              <a
                href="mailto:info@sdvedutech.in"
                className="group flex items-start gap-3.5 text-[15px] text-white/90 transition-colors hover:text-white"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Email us
                  </small>
                  <span className="font-semibold">info@sdvedutech.in</span>
                </span>
              </a>

              <div className="flex items-start gap-3.5 text-[15px] text-white/85">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B]">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Office
                  </small>
                  01, FF, STPI IT Park Sector D, Shastri Puram, Sikandra, Agra,
                  Uttar Pradesh
                </span>
              </div>

              <div className="flex items-start gap-3.5 text-[15px] text-white/85">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B]">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Registered Office
                  </small>
                  70, Mittal Colony, Ikon City, Near Maghtai, Agra – 283105
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-8 text-sm text-white/75 sm:flex-row">
          <span>© SDV Edutech Pvt. Ltd. All rights reserved.</span>
          <span>
            Made for a smarter tomorrow{" "}
            <i className="not-italic text-[#D0082B]" aria-hidden="true">
              ✦
            </i>
          </span>
        </div>
      </div>
    </footer>
  );
}
