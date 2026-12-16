import Image from "next/image";
import Link from "next/link";
import { Faq, Hairlines, JsonLd } from "@/components/Chrome";
import { Connectors } from "@/components/Connectors";
import { PromptRunner } from "@/components/PromptRunner";
import { BASE, ORG, site } from "@/lib/data";

const WAYS = [
  { n: "01", h: "Read and print", p: "Every kit is a printable PDF with fill-in pages, plus spreadsheet templates for Excel and Google Sheets." },
  { n: "02", h: "Run it with your AI", p: "Copy one prompt into Claude, ChatGPT or Perplexity. It reads the guide, asks a few questions and does the work with you." },
  { n: "03", h: "Let Praxy follow up", p: "Hand over to Praxy on WhatsApp: it finds jobs that fit, tailors your CV and tracks every application." },
];

export default function Home() {
  const { faq } = site;
  return (
    <main>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebSite", name: "Free job search kit", url: site.siteUrl, publisher: ORG },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: site.kits.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.title, url: `${site.siteUrl}/kits/${k.slug}` })),
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />

      <section className="relative isolate overflow-hidden">
        <Hairlines />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:pt-20 md:grid-cols-[1.25fr_0.75fr]">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-sm font-medium text-muted">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-breathe rounded-full bg-sky" />
                <span className="relative size-2 rounded-full bg-petrol" />
              </span>
              Live jobs through the free Praxy Jobs connector
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] sm:text-6xl">
              Free job search kits you can <span className="text-petrol">run with your AI</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Ten kits for every step: CV, applications, interviews, offers, remote work and networking. Print the PDF, or paste one prompt and let
              Claude or ChatGPT work through it with you on real openings. Free, no sign-up.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#start" className="rounded-full bg-petrol px-6 py-3.5 font-semibold text-white transition-transform hover:-translate-y-0.5">
                Run the whole search
              </a>
              <a href="#kits" className="rounded-full border border-line bg-paper px-6 py-3.5 font-semibold hover:border-petrol">
                Browse the 10 kits
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-56 sm:w-72 md:w-full">
            <div aria-hidden className="absolute inset-6 -z-10 rounded-full bg-tint blur-2xl" />
            <Image src={`${BASE}/praxy-standing-blue.png`} alt="" width={480} height={480} priority className="h-auto w-full" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <section className="grid gap-4 md:grid-cols-3">
          {WAYS.map((w) => (
            <div key={w.n} className="rounded-3xl border border-line bg-paper p-6">
              <p className="font-mono text-sm text-petrol">{w.n}</p>
              <h2 className="mt-2 text-xl font-semibold">{w.h}</h2>
              <p className="mt-2 text-muted">{w.p}</p>
            </div>
          ))}
        </section>

        <div className="mt-16">
          <PromptRunner
            id="start"
            title="Set up your whole job search in one prompt"
            prompt={site.master.prompt}
            platforms={site.master.platforms}
            praxy={site.master.praxy}
          />
        </div>

        <section id="kits" className="mt-20 scroll-mt-24">
          <h2 className="text-3xl font-semibold sm:text-4xl">The kits</h2>
          <p className="mt-2 text-muted">Each one has a PDF, spreadsheet templates and its own ready prompt.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {site.kits.map((k, i) => (
              <Link
                key={k.slug}
                href={`/kits/${k.slug}`}
                className="group flex animate-rise flex-col overflow-hidden rounded-3xl border border-line bg-paper transition-all hover:-translate-y-1 hover:border-petrol hover:shadow-[0_24px_60px_-36px_#0b2a6f80]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-tint">
                  <Image src={`${BASE}/kits/${k.slug}/cover.png`} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-petrol">Comment {k.keyword}</p>
                  <h3 className="mt-1 text-lg font-semibold">{k.title}</h3>
                  <p className="mt-1 line-clamp-3 text-sm text-muted">{k.tagline}</p>
                  <p className="mt-auto pt-4 text-sm font-medium text-petrol">Open the kit and its prompt</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-3xl font-semibold sm:text-4xl">Add live jobs to your AI</h2>
          <p className="mt-2 max-w-2xl text-muted">
            One-time setup. After this, every prompt here can search real openings with apply links, instead of making them up.
          </p>
          <div className="mt-6">
            <Connectors />
          </div>
          <p className="mt-4 text-sm text-muted">
            Prefer it built in? Add the <a href={`${BASE}/praxy-job-search-skill.zip`} className="font-medium text-petrol underline underline-offset-4">Praxy job search skill</a>{" "}
            to Claude (Settings, Capabilities, Skills) and it uses all ten kits without a prompt.
          </p>
        </section>

        <Faq items={faq} />
      </div>
    </main>
  );
}
