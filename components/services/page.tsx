import Image from "next/image";
import { ArrowRight, Check, ChevronRight, Code2, MapPinned, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const capabilities = ["Custom software", "GIS & mapping", "Cloud modernization"];

const serviceItems = [
  {
    title: "Custom Software Development",
    category: "SOFTWARE",
    image: "/softwareservices.jpg",
    alt: "Custom software development services",
    text: "We build reliable software around the way your organization works, from internal business tools to complete digital platforms. Our team can bring scattered workflows into one clear system, automate repetitive tasks, and keep information easier to manage. Each solution is designed to simplify daily work and grow with your needs.",
  },
  {
    title: "UI/UX Design",
    category: "DESIGN",
    image: "/uiuxdesignservices.jpg",
    alt: "User interface and experience design services",
    text: "We shape clear, accessible digital experiences through thoughtful research, intuitive user journeys, and polished interfaces. From early wireframes to refined visual systems, we make products easier to understand and more comfortable to use across phones, tablets, and desktops.",
  },
  {
    title: "Survey Management",
    category: "FIELD OPERATIONS",
    image: "/surveymanagementservices.jpg",
    alt: "Survey management services",
    text: "From survey planning and field data collection to validation and reporting, we help teams keep every stage organized. Clear workflows and careful data checks reduce errors, while useful reports make it easier to understand responses and plan the next steps.",
  },
  {
    title: "GIS Solutions",
    category: "MAPPING & DATA",
    image: "/gissolutionservices.jpg",
    alt: "GIS mapping and spatial data solutions",
    text: "We bring location data to life with mapping, spatial analysis, and custom GIS tools. Combine information from different sources, view patterns on clear maps, and understand places, assets, and communities to support more informed planning and decisions.",
  },
  {
    title: "Outsourcing Services",
    category: "DEDICATED TEAMS",
    image: "/outsourcingservices.png",
    alt: "Technology outsourcing services",
    text: "Extend your team with dependable technical and operational support. We match skilled people to your project needs, establish practical processes, and help keep delivery moving, whether you need support for a defined project or for ongoing day-to-day work.",
  },
  {
    title: "Cleanliness & Sanitation Programs",
    category: "COMMUNITY IMPACT",
    image: "/cleanservices.png",
    alt: "Cleanliness and sanitation program services",
    text: "We support cleanliness initiatives with organized field execution, community awareness activities, and progress tracking. From coordinating local efforts to documenting outcomes, our approach helps teams build healthier surroundings and sustain cleaner public spaces over time.",
  },
];

export default function ServiceHero() {
  return (
    <main className="service-page">
      <header className="showcase-header services-header">
        <a href="/" className="showcase-logo" aria-label="SDV Edutech Homepage">
          <img className="brand-logo" src="/logo.png" alt="SDV Edutech Logo" />
        </a>
        <Navbar />
      </header>

      <section className="service-hero" aria-labelledby="services-heading">
        <div className="service-grid-bg" aria-hidden="true" />
        <div className="service-orb service-orb-one" aria-hidden="true" />
        <div className="service-orb service-orb-two" aria-hidden="true" />
        <div className="service-inner">
          <div className="service-copy">
            <nav className="service-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a><ChevronRight size={14} aria-hidden="true" /><span>Services</span>
            </nav>
            <span className="service-eyebrow"><Sparkles size={14} aria-hidden="true" /> WHAT WE DO</span>
            <h1 id="services-heading">Enterprise services<br />that <span>scale.</span></h1>
            <p className="service-description">
              We turn complex spatial data into clear, actionable intelligence through custom software, GIS mapping, and cloud modernization for government and enterprise teams.
            </p>
            <div className="service-capabilities" aria-label="Our capabilities">
              {capabilities.map((item) => <span key={item}><Check size={13} aria-hidden="true" /> {item}</span>)}
            </div>
            <a className="service-cta" href="/contact">Let&apos;s discuss your project <ArrowRight size={17} aria-hidden="true" /></a>
          </div>

          <div className="service-visual-wrap">
            <div className="service-visual">
              <Image src="/service.avif" alt="A team collaborating around technology and digital tools" fill priority sizes="(max-width: 760px) 90vw, 560px" className="service-image" />
              <div className="service-image-shade" aria-hidden="true" />
              <div className="service-image-label"><span><Code2 size={16} aria-hidden="true" /></span><div><strong>Technology with purpose</strong><small>Built around your goals</small></div></div>
              <span className="service-image-index">01 <i>/</i> 03</span>
            </div>
            <div className="service-image-caption"><MapPinned size={14} aria-hidden="true" /> From local insight to enterprise scale</div>
          </div>
        </div>
      </section>

      <section className="service-overview" aria-labelledby="service-overview-heading">
        <div className="service-overview-inner">
          <div className="service-overview-heading">
            <span>OUR EXPERTISE</span>
            <h2 id="service-overview-heading">The right expertise for <em>what comes next.</em></h2>
            <p>Explore our services, each shaped around practical needs and measurable outcomes.</p>
          </div>
          <div className="service-detail-list">
            {serviceItems.map((service, index) => (
              <article className="service-detail-row" key={service.title}>
                <div className="service-detail-image-wrap">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 50vw"
                    className="service-detail-image"
                  />
                  <span className="service-detail-number">0{index + 1}</span>
                </div>
                <div className="service-detail-copy">
                  <span className="service-detail-category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a href="/contact" className="service-detail-link">
                    Discuss this service <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

