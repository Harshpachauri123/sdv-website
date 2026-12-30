"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BsBoxArrowInRight,
  BsBoxSeam,
  BsBriefcase,
  BsChevronDown,
  BsEnvelope,
  BsHouseDoor,
  BsImages,
  BsInfoCircle,
  BsPeople,
  BsPersonWorkspace,
} from "react-icons/bs";

const navItems = [
  { label: "Home", href: "/", icon: BsHouseDoor },
  { label: "About", href: "/about", icon: BsInfoCircle },
  { label: "Services", href: "/services", icon: BsBriefcase },
  { label: "Clients", href: "/clients", icon: BsPeople },
  { label: "Careers", href: "/careers", icon: BsPersonWorkspace },
  { label: "Gallery", href: "/gallery", icon: BsImages },
  { label: "Contact", href: "/contact", icon: BsEnvelope },
];

const packageGroups = [
  {
    label: "Website Packages",
    links: [
      { label: "Basic Website", href: "/packages/website/basicpackage" },
      { label: "Standard Website", href: "/packages/website/standardpackage" },
      { label: "Dynamic Website", href: "/packages/website/dynamicpackage" },
    ],
  },
  {
    label: "Software Packages",
    links: [
      { label: "Basic Software", href: "/packages/software/basicsoftwarepakage" },
      {
        label: "Premium Software",
        href: "/packages/software/premiumpackage",
      },
    ],
  },
  {
    label: "Digital Marketing Packages",
    links: [
      { label: "Basic SEO", href: "/packages/digitalmarketing/basicseo" },
      { label: "Advanced SEO", href: "/packages/digitalmarketing/advanceseo" },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPackagesOpen, setIsPackagesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closeMenus = (event: PointerEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (
        event instanceof PointerEvent &&
        event.target instanceof Node &&
        navRef.current?.contains(event.target)
      ) {
        return;
      }

      setIsPackagesOpen(false);
      if (event instanceof KeyboardEvent) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeMenus);
    document.addEventListener("keydown", closeMenus);

    return () => {
      document.removeEventListener("pointerdown", closeMenus);
      document.removeEventListener("keydown", closeMenus);
    };
  }, []);

  const closeNavigation = () => {
    setIsOpen(false);
    setIsPackagesOpen(false);
  };

  const renderNavItem = (item: (typeof navItems)[number]) => {
    const isActive = pathname === item.href;
    const Icon = item.icon;
    return (
      <li key={item.label}>
        <a
          href={item.href}
          className={`group inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${isActive
              ? "bg-[#D0082B] text-white shadow-sm"
              : "text-white/90 hover:bg-white/10 hover:text-white"
            }`}
          onClick={closeNavigation}
        >
          <Icon
            className={`h-4 w-4 transition-colors duration-200 ${isActive ? "text-white" : "text-white/75 group-hover:text-[#D0082B]"
              }`}
            aria-hidden="true"
          />
          {item.label}
        </a>
      </li>
    );
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-5 py-3.5 backdrop-blur-xl transition-all duration-300 sm:px-7 sm:py-4 ${isScrolled
            ? "border-white/20 bg-[#0B1E3A]/90 shadow-2xl"
            : "border-white/15 bg-[#0B1E3A]/55 shadow-lg"
          }`}
      >
        <a
          href="/"
          className="flex shrink-0 items-center"
          aria-label="SDV Edutech Homepage"
        >
          <img
            className="h-11 w-auto object-contain mix-blend-screen sm:h-12"
            src="/logo-white.png"
            alt="SDV Edutech Logo"
          />
        </a>

        <nav ref={navRef} className="relative flex items-center" aria-label="Main navigation">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 md:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((open) => !open);
              setIsPackagesOpen(false);
            }}
          >
            <span className={isOpen ? "menu-icon menu-icon-open" : "menu-icon"} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          {isOpen && (
            <button
              type="button"
              className="fixed inset-0 z-40 bg-[#0B1E3A]/50 backdrop-blur-sm md:hidden"
              aria-label="Close navigation menu"
              onClick={closeNavigation}
            />
          )}

          <ul
            id="primary-navigation"
            className={`${isOpen
                ? "absolute right-0 top-14 z-50 flex w-72 flex-col gap-1.5 rounded-2xl border border-white/15 bg-[#0B1E3A]/95 p-4 shadow-2xl backdrop-blur-xl"
                : "hidden"
              } items-stretch md:static md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
          >
            {navItems.slice(0, 3).map(renderNavItem)}

            <li className="relative">
              <button
                type="button"
                className={`group inline-flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 md:w-auto ${pathname.startsWith("/packages/") || isPackagesOpen
                    ? "bg-[#D0082B] text-white shadow-sm"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                aria-expanded={isPackagesOpen}
                aria-controls="packages-panel"
                onClick={() => setIsPackagesOpen((open) => !open)}
              >
                <span className="inline-flex items-center gap-2">
                  <BsBoxSeam
                    className={`h-4 w-4 transition-colors duration-200 ${pathname.startsWith("/packages/") || isPackagesOpen
                        ? "text-white"
                        : "text-white/75 group-hover:text-[#D0082B]"
                      }`}
                    aria-hidden="true"
                  />
                  Packages
                </span>
                <BsChevronDown
                  className={`h-3.5 w-3.5 transition-all duration-200 ${isPackagesOpen
                      ? "rotate-180 text-white"
                      : "text-white/75 group-hover:text-[#D0082B]"
                    }`}
                  aria-hidden="true"
                />
              </button>

              {isPackagesOpen && (
                <div
                  id="packages-panel"
                  className="mt-2 grid gap-6 rounded-2xl border border-[#142E46]/15 bg-white p-6 text-[#0B1E3A] shadow-2xl md:fixed md:left-1/2 md:top-[76px] md:mt-0 md:w-[min(92vw,860px)] md:-translate-x-1/2 md:grid-cols-3"
                >
                  {packageGroups.map((group) => (
                    <section key={group.label}>
                      <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#D0082B]">
                        {group.label}
                      </h2>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={closeNavigation}
                              className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-150 ${pathname === link.href
                                  ? "bg-[#D0082B]/10 text-[#D0082B]"
                                  : "text-[#142E46] hover:bg-[#0B1E3A]/5 hover:text-[#D0082B]"
                                }`}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </li>

            {navItems.slice(3).map(renderNavItem)}

            <li className="mt-2 flex items-center border-t border-white/10 pt-3 md:hidden">
              <a
                href="/signin"
                className="inline-flex flex-1 items-center justify-center rounded-full border border-[#D0082B] bg-[#D0082B] px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0B1E3A]"
                onClick={closeNavigation}
              >
                Sign In
              </a>
            </li>
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center md:flex">
          <a
            href="/signin"
            className="group inline-flex items-center gap-2 rounded-full border border-[#D0082B] bg-[#D0082B] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-[#0B1E3A]"
          >
            <BsBoxArrowInRight
              className="h-4 w-4 transition-colors duration-200 group-hover:text-[#D0082B]"
              aria-hidden="true"
            />
            Sign In
          </a>
        </div>
      </div>
    </header>
  );
}
