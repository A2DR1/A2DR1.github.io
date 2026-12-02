// Small shared pieces for the plain, single-column layout used on every page.

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const newTab = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a
      href={href}
      className="text-link hover:underline underline-offset-2"
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-16">{children}</div>;
}

export function PageTitle({ title, intro }: { title: string; intro?: React.ReactNode }) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold text-ink tracking-tight">{title}</h1>
      {intro && <p className="text-muted mt-2 leading-relaxed">{intro}</p>}
    </header>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-6 text-xl font-semibold text-ink mt-14 mb-5 first:mt-0">
      {children}
    </h2>
  );
}

export type Entry = {
  title: string;
  period: string;
  who?: string;
  bullets: string[];
  link?: { label: string; href: string };
};

export function EntryList({ items }: { items: Entry[] }) {
  return (
    <div className="space-y-6">
      {items.map((e) => (
        <div key={e.title}>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
            <h3 className="font-semibold text-ink">{e.title}</h3>
            <span className="text-sm text-dim shrink-0">{e.period}</span>
          </div>
          {e.who && <p className="text-sm text-dim italic">{e.who}</p>}
          <ul className="mt-2 space-y-1 list-disc pl-5 text-[0.95rem] text-muted marker:text-faint">
            {e.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {e.link && (
            <p className="mt-1 text-sm">
              <A href={e.link.href}>{e.link.label} →</A>
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
