import PageHeader from "./page-header";
import Reveal from "./reveal";

export default function LegalShell({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <section className="section">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="label-mono text-[var(--color-muted)]">Last updated</p>
            <p className="display mt-3 text-2xl">{updated}</p>
          </Reveal>
          <Reveal delay={2} className="lg:col-span-8 lg:col-start-5 prose-pluto">
            {children}
          </Reveal>
        </div>
      </section>
    </>
  );
}
