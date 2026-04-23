import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center">
      <div className="container-x text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-[-0.02em]">
          The page you were looking for is <em className="italic text-[var(--color-brass)]">not in the record</em>.
        </h1>
        <p className="mt-6 text-[var(--color-ink)]/70 max-w-md mx-auto">
          It may have moved, or perhaps never existed. Let us guide you back.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">Return home</Link>
          <Link href="/contact" className="btn-ghost">Contact the firm</Link>
        </div>
      </div>
    </section>
  );
}
