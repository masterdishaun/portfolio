import Link from "next/link";
import Magnetic from "./magnetic";
import Reveal from "./reveal";
import { ArrowUpRight } from "lucide-react";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-x py-28 md:py-40">
        <Reveal variant="fade">
          <p className="eyebrow">Next step</p>
        </Reveal>
        <Reveal variant="mask-up" delay={1}>
          <h2 className="display mt-6 text-[clamp(56px,10vw,180px)] leading-[0.92]">
            Let&apos;s make the <span className="display-italic">number</span> move.
          </h2>
        </Reveal>
        <Reveal variant="up" delay={3} className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Link href="/contact" className="btn btn-primary">
              Book a diagnostic <ArrowUpRight size={14} />
            </Link>
          </Magnetic>
          <a href="mailto:studio@pluto.agency" className="btn btn-ghost">
            studio@pluto.agency
          </a>
        </Reveal>
      </div>
    </section>
  );
}
