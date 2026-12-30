import Link from "next/link";
import {
  BsArrowUpRight,
  BsBriefcase,
  BsEnvelope,
  BsGeoAlt,
  BsHouseDoor,
  BsInfoCircle,
  BsLinkedin,
  BsPeople,
  BsPersonWorkspace,
  BsTelephone,
  BsTwitterX,
  BsWhatsapp,
} from "react-icons/bs";

const navigation = [
  { label: "Home", href: "/", icon: BsHouseDoor },
  { label: "About Us", href: "/about", icon: BsInfoCircle },
  { label: "Services", href: "/services", icon: BsBriefcase },
  { label: "Our Clients", href: "/#clients", icon: BsPeople },
  { label: "Careers", href: "/careers", icon: BsPersonWorkspace },
  { label: "Contact", href: "/contact", icon: BsEnvelope },
];

const socials = [
  { label: "WhatsApp", href: "https://wa.me/919027811488", icon: BsWhatsapp },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: BsLinkedin },
  { label: "Twitter", href: "https://x.com/", icon: BsTwitterX },
];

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
                    className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#142E46] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D0082B] hover:bg-[#D0082B]"
                  >
                    <Icon
                      className="h-5 w-5 transition-colors duration-200 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Navigation Column */}
          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#D0082B]">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2.5 text-[15px] font-medium text-white/85 transition-colors hover:text-white sm:text-base"
                    >
                      <Icon
                        className="h-4 w-4 text-white/60 transition-colors duration-200 group-hover:text-[#D0082B]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                      <BsArrowUpRight
                        className="h-3.5 w-3.5 text-[#D0082B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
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
                  <BsTelephone className="h-4 w-4" aria-hidden="true" />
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
                  <BsEnvelope className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Email us
                  </small>
                  <span className="font-semibold">info@sdvedutech.in</span>
                </span>
              </a>

              <div className="group flex items-start gap-3.5 text-[15px] text-white/85">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <BsGeoAlt className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <small className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                    Office
                  </small>
                  01, FF, STPI IT Park Sector D, Shastri Puram, Sikandra, Agra,
                  Uttar Pradesh
                </span>
              </div>

              <div className="group flex items-start gap-3.5 text-[15px] text-white/85">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#142E46] text-[#D0082B] transition-colors group-hover:bg-[#D0082B] group-hover:text-white">
                  <BsGeoAlt className="h-4 w-4" aria-hidden="true" />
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
