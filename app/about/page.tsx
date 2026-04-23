import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { FirmStatement, TeamSection, ApproachSection, CTABanner } from "@/components/sections";

export const metadata = { title: "About the firm" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Luxton"
        title="Specialists in the law that shapes lives"
        accent="and businesses."
        lede="Founded in 1998, Luxton Solicitors is an independent UK firm advising private individuals, founders and established companies with equal rigour."
      />

      <section className="pb-8 md:pb-16">
        <div className="container-x grid grid-cols-12 gap-8">
          <Reveal delay={1}>
            <div className="col-span-12 lg:col-span-7 relative aspect-[16/10] overflow-hidden img-hover rounded-[2px]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
                alt="Luxton Solicitors — chambers"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="col-span-12 lg:col-span-5 lg:pl-6 flex flex-col justify-end gap-8">
              <p className="font-serif text-2xl md:text-3xl leading-[1.25] tracking-[-0.01em]">
                We are a firm built on judgement. On the discipline of listening before advising, and the courage to say what a client needs to hear.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-[var(--color-line)] pt-8">
                <div>
                  <p className="eyebrow mb-2">Founded</p>
                  <p className="font-serif text-3xl">1998</p>
                </div>
                <div>
                  <p className="eyebrow mb-2">Regulated by</p>
                  <p className="font-serif text-lg leading-tight">Solicitors Regulation Authority</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FirmStatement />
      <ApproachSection />
      <TeamSection />
      <CTABanner />
    </>
  );
}
