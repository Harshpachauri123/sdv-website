import Link from "next/link";
import {
  BsArrowRightShort,
  BsArrowUpRight,
  BsEnvelopeFill,
  BsGeoAltFill,
  BsLinkedin,
  BsTelephoneFill,
  BsTwitterX,
  BsWhatsapp,
} from "react-icons/bs";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Clients", href: "/clients" },
  { label: "Careers", href: "/careers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Custom Software", href: "/services" },
  { label: "Website Development", href: "/services" },
  { label: "UI/UX Design", href: "/services" },
  { label: "GIS Solutions", href: "/services" },
  { label: "Survey Management", href: "/services" },
  { label: "SEO & Digital Marketing", href: "/services" },
];

const socials = [
  { label: "WhatsApp", href: "https://wa.me/919027811488", icon: BsWhatsapp },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: BsLinkedin },
  { label: "Twitter", href: "https://x.com/", icon: BsTwitterX },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t-4 border-[#D0082B] bg-[#0B1E3A] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 lg:px-10">
        {/* Top Highlight Strip */}
        <div className="mb-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/15 bg-[#142E46]/70 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              Have a project in mind?
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Let&apos;s build something reliable together.
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D0082B] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-white hover:text-[#0B1E3A]"
          >
            Book a Free Consultation
            <BsArrowRightShort
              className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <section className="space-y-5 sm:col-span-2 lg:col-span-4" aria-label="About SDV Edutech">
            <Link
              href="/"
              className="inline-flex flex-col items-start gap-2.5"
              aria-label="SDV Edutech home"
            >
              <img
                src="/logo-white-transparent.png"
                alt="SDV Edutech Logo"
                className="h-16 w-auto object-contain sm:h-20"
              />
              <span className="text-xs font-bold tracking-[0.18em] text-white/80">
                SDV EDUTECH PVT. LTD.
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Thoughtful technology for smarter learning, stronger communities,
              and scalable digital growth across India.
            </p>

            <div className="flex items-center gap-2.5 pt-1" aria-label="Social media">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#142E46] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0082B] hover:bg-[#D0082B]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Company Column */}
          <nav className="lg:col-span-2" aria-label="Company navigation">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <BsArrowUpRight
                      className="h-3 w-3 text-[#D0082B] opacity-0 transition-all duration-200 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Column */}
          <nav className="lg:col-span-3" aria-label="Services navigation">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <BsArrowUpRight
                      className="h-3 w-3 text-[#D0082B] opacity-0 transition-all duration-200 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Column */}
          <section className="lg:col-span-3" aria-labelledby="footer-contact-title">
            <h3
              id="footer-contact-title"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#D0082B]"
            >
              Get in Touch
            </h3>

            <div className="mt-5 space-y-3.5">
              <a
                href="tel:+919027811488"
                className="group flex items-start gap-3 text-sm text-white/85 transition-colors hover:text-white"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <BsTelephoneFill className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-[10px] font-semibold uppercase tracking-wider text-white/55">
                    Phone
                  </small>
                  <span className="font-semibold">+91 90278 11488</span>
                </span>
              </a>

              <a
                href="mailto:info@sdvedutech.in"
                className="group flex items-start gap-3 text-sm text-white/85 transition-colors hover:text-white"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <BsEnvelopeFill className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-[10px] font-semibold uppercase tracking-wider text-white/55">
                    Email
                  </small>
                  <span className="font-semibold">info@sdvedutech.in</span>
                </span>
              </a>

              <div className="flex items-start gap-3 text-xs leading-relaxed text-white/75">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#142E46] text-[#D0082B]">
                  <BsGeoAltFill className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-[10px] font-semibold uppercase tracking-wider text-white/55">
                    Office
                  </small>
                  01, FF, STPI IT Park Sector D, Shastri Puram, Sikandra, Agra, UP
                </span>
              </div>

              <div className="flex items-start gap-3 text-xs leading-relaxed text-white/75">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#142E46] text-[#D0082B]">
                  <BsGeoAltFill className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-[10px] font-semibold uppercase tracking-wider text-white/55">
                    Registered Office
                  </small>
                  70, Mittal Colony, Ikon City, Near Maghtai, Agra – 283105
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-xs text-white/70 sm:flex-row">
          <span>© 2026 SDV Edutech Pvt. Ltd. All rights reserved.</span>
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
