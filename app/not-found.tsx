import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="pt-[calc(var(--nav-h)+120px)] pb-40">
      <div className="container-x">
        <p className="eyebrow">404 — page not found</p>
        <h1 className="display mt-8 text-[clamp(64px,12vw,200px)]">
          Off the <span className="display-italic">map</span>.
        </h1>
        <p className="lede mt-10 max-w-lg">
          The page you were looking for has moved, been renamed, or never existed. Head back to the
          studio and we&apos;ll help you find it.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Back to home <ArrowUpRight size={14} /></Link>
          <Link href="/work" className="btn btn-ghost">See the work</Link>
        </div>
      </div>
    </section>
  );
}
