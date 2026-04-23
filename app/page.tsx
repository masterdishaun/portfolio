import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Manifesto from "@/components/manifesto";
import ServicesGrid from "@/components/services-grid";
import MetricsTicker from "@/components/metrics-ticker";
import FeaturedWork from "@/components/featured-work";
import Process from "@/components/process";
import Testimonials from "@/components/testimonials";
import Engagements from "@/components/engagements";
import FAQ from "@/components/faq";
import CtaBand from "@/components/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Manifesto />
      <ServicesGrid />
      <MetricsTicker />
      <FeaturedWork />
      <Process />
      <Testimonials />
      <Engagements />
      <FAQ />
      <CtaBand />
    </>
  );
}
