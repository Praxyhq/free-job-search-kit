import Image from "next/image";
import Link from "next/link";
import { BASE, site } from "@/lib/data";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="Free job search kit home">
          <Image src={`${BASE}/praxy-wordmark-ink.svg`} alt="Praxy" width={96} height={26} priority />
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          <Link href="/#kits" className="hidden rounded-full px-3 py-2 hover:bg-tint sm:block">Kits</Link>
          <Link href="/prompts" className="rounded-full px-3 py-2 hover:bg-tint">Prompts</Link>
          <a href={site.github} className="rounded-full border border-line bg-paper px-4 py-2 hover:border-petrol">Star on GitHub</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted">
        <p>
          Free under CC BY 4.0: credit Praxy and link back. The Praxy name, logo and mascot are trademarks of Praxel Ventures and are not covered by
          the licence. General guidance only, not legal, tax or immigration advice.
        </p>
        <p className="mt-3">
          Live jobs come from the free <a className="underline underline-offset-4" href={site.mcpPage}>Praxy Jobs connector</a>. Source and
          files on <a className="underline underline-offset-4" href={site.github}>GitHub</a>. Updated {site.updated}.
        </p>
      </div>
    </footer>
  );
}

/** Ambient hairlines: transform-only drift, paused for reduced motion in globals.css. */
export function Hairlines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {[12, 34, 58, 81].map((top, i) => (
        <div
          key={top}
          className="absolute -left-1/4 h-px w-[150%] animate-drift bg-gradient-to-r from-transparent via-sky/50 to-transparent"
          style={{ top: `${top}%`, animationDelay: `${-i * 4.5}s`, animationDuration: `${16 + i * 3}s` }}
        />
      ))}
    </div>
  );
}

export function Faq({ items, title = "Frequently asked questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
      <div className="mt-5 divide-y divide-line rounded-3xl border border-line bg-paper">
        {items.map((f) => (
          <details key={f.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {f.q}
              <span className="text-petrol transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
