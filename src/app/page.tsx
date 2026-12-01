import { Hero } from "@/components/sections/Hero";
import { Vision } from "@/components/sections/Vision";
import { CEOSection } from "@/components/sections/CEOSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Location } from "@/components/sections/Location";
import { QuoteForm } from "@/components/sections/QuoteForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Vision />
      <CEOSection />
      <GallerySection />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Location />
      <QuoteForm />
    </>
  );
}
