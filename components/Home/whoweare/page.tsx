import Link from "next/link";
import WhoHeading from "./WhoHeading";
import WhoCards from "./WhoCards";

export default function WhoWeAre() {
  return (
    <section
      className="w-full bg-white py-20 text-[#0B1E3A] sm:py-16"
      aria-labelledby="who-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Animated Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="text-3xl font-bold leading-tight tracking-tight text-[#0B1E3A] sm:text-5xl">
            <WhoHeading />
          </div>
          <p className="mt-5 text-base leading-relaxed text-[#142E46] sm:text-[17px]">
            SDV Edutech Private Limited delivers end-to-end digital and
            technology solutions — from custom software and GIS surveying to
            data digitization, project consultancy, and capacity building.
          </p>
        </div>

        {/* Hairline Divided Cards with Scroll Reveal */}
        <WhoCards />


      </div>
    </section>
  );
}



