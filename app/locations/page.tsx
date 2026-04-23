import { PageHero } from "@/components/page-hero";
import { OfficesSection, CTABanner } from "@/components/sections";

export const metadata = { title: "Locations" };

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our offices"
        title="Three cities."
        accent="One standard of counsel."
        lede="Visit us at any of our offices — or instruct us remotely from anywhere in the UK or overseas."
      />
      <OfficesSection />
      <CTABanner />
    </>
  );
}
