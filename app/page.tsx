import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import {
  PracticeAreasSection,
  FirmStatement,
  ApproachSection,
  TeamSection,
  OfficesSection,
  TestimonialsSection,
  CTABanner,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <PracticeAreasSection />
      <FirmStatement />
      <ApproachSection />
      <TeamSection limit={4} />
      <OfficesSection />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
