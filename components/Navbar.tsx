"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BsChevronDown,
  BsCodeSquare,
  BsCpuFill,
  BsDiagram3Fill,
  BsGlobe2,
  BsGraphUpArrow,
  BsLayersFill,
  BsMegaphoneFill,
  BsPaletteFill,
  BsPhoneFill,
  BsRobot,
  BsSearchHeartFill,
  BsShareFill,
  BsStars,
  BsWindowStack,
} from "react-icons/bs";

const navItemsLeft = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const navItemsRight = [
  { label: "Contact", href: "/contact" },
];

const serviceGroups = [
  {
    label: "MARKETING",
    links: [
      { label: "Meta Ads", desc: "Paid Social & Performance Campaigns", href: "/services", icon: BsMegaphoneFill },
      { label: "Google Ads", desc: "Search, Display & Shopping Ads", href: "/services", icon: BsWindowStack },
      { label: "SEO/GEO/AEO", desc: "Search, GEO & AI Visibility", href: "/services", icon: BsSearchHeartFill },
      { label: "Social Media Management", desc: "Content, Growth & Community", href: "/services", icon: BsShareFill },
    ],
  },
  {
    label: "DESIGN",
    links: [
      { label: "UI/UX Design", desc: "App & web experiences", href: "/services", icon: BsPaletteFill },
      { label: "Website Design", desc: "Custom site & Landing page design", href: "/services", icon: BsWindowStack },
      { label: "App Design", desc: "iOS/Android UI/UX", href: "/services", icon: BsPhoneFill },
    ],
  },
  {
    label: "SOFTWARE ENGINEERING",
    links: [
      { label: "Website Development", desc: "Full Stack Systems", href: "/services", icon: BsGlobe2 },
      { label: "Mobile App Development", desc: "Native & Hybrid Apps", href: "/services/mobile-app-development", icon: BsPhoneFill },
      { label: "Software Development", desc: "Custom Enterprise Tools", href: "/services", icon: BsCodeSquare },
      { label: "Blockchain Development", desc: "Smart contracts & dApps", href: "/services", icon: BsLayersFill },
    ],
  },
  {
    label: "AI SERVICES",
    links: [
      { label: "AI Development", desc: "Intelligent Applications & Systems", href: "/services", icon: BsCpuFill },
      { label: "Generative AI", desc: "LLMs, Copilots & Agents", href: "/services", icon: BsStars },
      { label: "Machine Learning", desc: "Predictive & smart systems", href: "/services", icon: BsRobot },
      { label: "AI Chatbot", desc: "Intelligent Customer Support", href: "/services", icon: BsStars },
      { label: "AI SaaS", desc: "Scalable AI Platforms", href: "/services", icon: BsCpuFill },
      { label: "AI Integration", desc: "Seamless AI-Powered Workflows", href: "/services", icon: BsDiagram3Fill },
    ],
  },
  {
    label: "CONSULTING",
    links: [
      { label: "IT Consulting", desc: "Technology Strategy & Planning", href: "/services", icon: BsDiagram3Fill },
      { label: "Software Consulting", desc: "Architecture & Development Guidance", href: "/services", icon: BsCodeSquare },
      { label: "Mobile Consulting", desc: "App Strategy & Optimization", href: "/services", icon: BsGraphUpArrow },
      { label: "AI Consulting", desc: "AI Adoption & Implementation", href: "/services", icon: BsStars },
    ],
  },
];

const packageGroups = [
  {
    label: "Website Packages",
    links: [
      { label: "Basic Website", desc: "5 pages, mobile-ready", href: "/packages/website/basicpackage", icon: BsGlobe2 },
      { label: "Standard Website", desc: "Up to 10 pages + CMS", href: "/packages/website/standardpackage", icon: BsWindowStack },
      { label: "Dynamic Website", desc: "E-commerce & portals", href: "/packages/website/dynamicpackage", icon: BsLayersFill },
    ],
  },
  {
    label: "Software Packages",
    links: [
      { label: "Basic Software", desc: "1 custom module", href: "/packages/software/basicsoftwarepakage", icon: BsCodeSquare },
      { label: "Premium Software", desc: "Multi-module platform", href: "/packages/software/premiumpackage", icon: BsCpuFill },
    ],
  },
  {
    label: "Digital Marketing Packages",
    links: [
      { label: "Basic SEO", desc: "10 tracked keywords", href: "/packages/digitalmarketing/basicseo", icon: BsSearchHeartFill },
      { label: "Advanced SEO", desc: "25+ keywords & content", href: "/packages/digitalmarketing/advanceseo", icon: BsGraphUpArrow },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "packages" | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openDropdown = (menu: "services" | "packages") => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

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
      setOpenMenu(null);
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
    setOpenMenu(null);
  };

  const renderNavItem = (item: (typeof navItemsLeft)[number]) => {
    const isActive = pathname === item.href;
    return (
      <li key={item.label}>
        <a
          href={item.href}
          className={`inline-flex items-center rounded-full px-4 py-2 font-sans text-sm font-medium leading-none transition-all duration-200 ${isActive
            ? "bg-[#D0082B] text-white shadow-sm"
            : "text-white/90 hover:bg-white/10 hover:text-white"
            }`}
          style={{ fontWeight: 500 }}
          onClick={closeNavigation}
        >
          {item.label}
        </a>
      </li>
    );
  };

  const isServicesOpen = openMenu === "services";
  const isPackagesOpen = openMenu === "packages";

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 font-sans antialiased sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-5 py-2 backdrop-blur-xl transition-all duration-300 sm:px-7 sm:py-1.5 ${isScrolled || pathname === "/gallery" || pathname.startsWith("/packages")
          ? "border-white/20 bg-[#0B1E3A]/92 shadow-2xl"
          : "border-white/15 bg-[#0B1E3A]/55 shadow-lg"
          }`}
      >
        <a
          href="/"
          className="flex shrink-0 items-center"
          aria-label="SDV Edutech Homepage"
        >
          <img
            className="h-12 w-auto object-contain sm:h-14"
            src="/logo-white-transparent.png"
            alt="SDV Edutech Logo"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(13%) sepia(95%) saturate(6000%) hue-rotate(344deg) brightness(82%) contrast(105%)",
            }}
          />
        </a>

        <nav ref={navRef} className="relative flex items-center" aria-label="Main navigation">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="primary-navigation"
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((open) => !open);
              setOpenMenu(null);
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
              className="fixed inset-0 z-40 bg-[#0B1E3A]/50 backdrop-blur-sm lg:hidden"
              aria-label="Close navigation menu"
              onClick={closeNavigation}
            />
          )}

          {/* Nav Links */}
          <ul
            id="primary-navigation"
            className={`${isOpen
              ? "absolute right-0 top-14 z-50 flex max-h-[82vh] w-[min(92vw,340px)] flex-col gap-1.5 overflow-y-auto rounded-2xl border border-white/15 bg-[#0B1E3A]/95 p-4 shadow-2xl backdrop-blur-xl"
              : "hidden"
              } items-stretch lg:static lg:flex lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none`}
          >
            {navItemsLeft.map(renderNavItem)}

            {/* Services Mega Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown("services")}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className={`group inline-flex w-full items-center justify-between gap-2 rounded-full px-4 py-2 font-sans text-sm font-medium leading-none transition-all duration-200 lg:w-auto ${pathname.startsWith("/services") || isServicesOpen
                  ? "bg-[#D0082B] text-white shadow-sm"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                style={{ fontWeight: 500 }}
                aria-expanded={isServicesOpen}
                aria-controls="services-panel"
              >
                <span>Services</span>
                <BsChevronDown
                  className={`h-3.5 w-3.5 transition-all duration-200 ${isServicesOpen
                    ? "rotate-180 text-white"
                    : "text-white/75 group-hover:text-[#D0082B]"
                    }`}
                  aria-hidden="true"
                />
              </button>

              {isServicesOpen && (
                <div
                  id="services-panel"
                  onMouseEnter={() => openDropdown("services")}
                  onMouseLeave={scheduleCloseDropdown}
                  className="mt-2 grid grid-cols-1 gap-5 rounded-2xl border border-[#142E46]/15 bg-white p-5 text-[#0B1E3A] shadow-2xl sm:grid-cols-2 lg:fixed lg:left-1/2 lg:top-[92px] lg:mt-0 lg:w-[min(96vw,1220px)] lg:-translate-x-1/2 lg:grid-cols-5 lg:gap-6 lg:p-7"
                >
                  {serviceGroups.map((group) => (
                    <section key={group.label}>
                      <h2 className="mb-3 border-b border-[#142E46]/10 pb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#D0082B]">
                        {group.label}
                      </h2>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => {
                          const Icon = link.icon;
                          return (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                onClick={closeNavigation}
                                className="group/item flex items-start gap-2.5 rounded-xl p-2 transition-colors duration-150 hover:bg-[#0B1E3A]/5"
                              >
                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#142E46]/15 bg-white text-[#0B1E3A] transition-colors group-hover/item:border-[#D0082B] group-hover/item:text-[#D0082B]">
                                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-medium leading-snug text-[#0B1E3A] group-hover/item:text-[#D0082B]">
                                    {link.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs font-normal leading-snug text-[#142E46]/75">
                                    {link.desc}
                                  </span>
                                </span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </li>

            {/* Packages Mega Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown("packages")}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className={`group inline-flex w-full items-center justify-between gap-2 rounded-full px-4 py-2 font-sans text-sm font-medium leading-none transition-all duration-200 lg:w-auto ${pathname.startsWith("/packages/") || isPackagesOpen
                  ? "bg-[#D0082B] text-white shadow-sm"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                style={{ fontWeight: 500 }}
                aria-expanded={isPackagesOpen}
                aria-controls="packages-panel"
              >
                <span>Packages</span>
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
                  onMouseEnter={() => openDropdown("packages")}
                  onMouseLeave={scheduleCloseDropdown}
                  className="mt-2 grid grid-cols-1 gap-5 rounded-2xl border border-[#142E46]/15 bg-white p-5 text-[#0B1E3A] shadow-2xl lg:fixed lg:left-1/2 lg:top-[92px] lg:mt-0 lg:w-[min(92vw,860px)] lg:-translate-x-1/2 lg:grid-cols-3 lg:gap-6 lg:p-6"
                >
                  {packageGroups.map((group) => (
                    <section key={group.label}>
                      <h2 className="mb-3 border-b border-[#142E46]/10 pb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#D0082B]">
                        {group.label}
                      </h2>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => {
                          const Icon = link.icon;
                          return (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                onClick={closeNavigation}
                                className={`group/item flex items-start gap-2.5 rounded-xl p-2 transition-colors duration-150 ${pathname === link.href
                                  ? "bg-[#D0082B]/10 text-[#D0082B]"
                                  : "text-[#0B1E3A] hover:bg-[#0B1E3A]/5"
                                  }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-white transition-colors ${pathname === link.href
                                    ? "border-[#D0082B] text-[#D0082B]"
                                    : "border-[#142E46]/15 text-[#0B1E3A] group-hover/item:border-[#D0082B] group-hover/item:text-[#D0082B]"
                                    }`}
                                >
                                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span
                                    className={`block text-sm font-medium leading-snug ${pathname === link.href
                                      ? "text-[#D0082B]"
                                      : "text-[#0B1E3A] group-hover/item:text-[#D0082B]"
                                      }`}
                                  >
                                    {link.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs font-normal leading-snug text-[#142E46]/75">
                                    {link.desc}
                                  </span>
                                </span>
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </li>

            {navItemsRight.map(renderNavItem)}

            <li className="mt-2 flex items-center border-t border-white/10 pt-3 lg:hidden">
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

        <div className="hidden shrink-0 items-center lg:flex">
          <a
            href="/signin"
            className="inline-flex items-center rounded-full border border-[#D0082B] bg-[#D0082B] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-[#0B1E3A]"
          >
            Sign In
          </a>
        </div>
      </div>
    </header>
  );
}
