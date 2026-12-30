import HomePage from "@/components/Home/homepage/page";
import WhoWeAre from "@/components/Home/whoweare/page";
import HomeServices from "@/components/Home/services/page";
import HowWeWork from "@/components/Home/howwework/page";
import OurClients from "@/components/Home/ourclients/page";
import TechStackSection from "@/components/Home/techstack/page";
import TransparentPricing from "@/components/Home/transparentpricing/page";
import TestimonialsSection from "@/components/Home/testimonials/page";
import FaqSection from "@/components/Home/faq/page";
import IndustriesSection from "@/components/Home/industries/page";
import GallerySlider from "@/components/Home/galleryslider/page";
import CtaBanner from "@/components/Home/ctabanner/page";

export default function Home() {
  return (
    <div>

      <HomePage />
      <WhoWeAre />
      <HomeServices />
      <HowWeWork />
      <OurClients />
      <TechStackSection />
      <IndustriesSection />
      <TransparentPricing />
      <TestimonialsSection />
      <FaqSection />
      <GallerySlider />
      <CtaBanner />
    </div>
  );
}


