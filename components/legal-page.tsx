import { PageHero } from "./page-hero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow={`Last updated ${updated}`} title={title} />
      <section className="pb-32">
        <div className="container-x grid grid-cols-12 gap-10">
          <aside className="hidden lg:block col-span-3">
            <nav className="sticky top-32 space-y-3 text-sm border-l border-[var(--color-line)] pl-6">
              {sections.map((s, i) => (
                <a key={s.h} href={`#s-${i}`} className="block text-[var(--color-ink)]/65 hover:text-[var(--color-ink)]">{s.h}</a>
              ))}
            </nav>
          </aside>
          <article className="col-span-12 lg:col-span-9 prose-legal">
            {sections.map((s, i) => (
              <section key={s.h} id={`s-${i}`} className="mb-14">
                <h2 className="font-serif text-3xl md:text-4xl mb-5 tracking-[-0.02em]">{s.h}</h2>
                {s.p.map((para, j) => (
                  <p key={j} className="text-[15px] leading-[1.8] text-[var(--color-ink)]/75 mb-4">{para}</p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
