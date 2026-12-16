import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Faq, Hairlines, JsonLd } from "@/components/Chrome";
import { PromptRunner } from "@/components/PromptRunner";
import { BASE, ORG, getKit, site } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

// All slugs are prerendered by generateStaticParams, so there is no runtime URL data to wait on.
export const instant = false;

export function generateStaticParams() {
  return site.kits.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const k = getKit((await params).slug);
  if (!k) return {};
  const img = `/kits/${k.slug}/banner.png`;
  return {
    title: k.seoTitle,
    description: k.seoDescription,
    keywords: k.keywords,
    alternates: { canonical: `/kits/${k.slug}` },
    openGraph: { title: k.seoTitle, description: k.seoDescription, images: [img], locale: k.lang.replace("-", "_") },
    twitter: { card: "summary_large_image", title: k.seoTitle, description: k.seoDescription, images: [img] },
  };
}

const L = {
  en: { free: "Free kit", pdf: "Download the PDF", drive: "PDF on Google Drive", sheet: "Google Sheet", excel: "Excel", csv: "CSV", faq: "Frequently asked questions", gh: "Source on GitHub", comment: "Comment" },
  pt: { free: "Guia grátis", pdf: "Baixar o PDF", drive: "PDF no Google Drive", sheet: "Planilha Google", excel: "Excel", csv: "CSV", faq: "Perguntas frequentes", gh: "Código no GitHub", comment: "Comente" },
};

export default async function KitPage({ params }: Props) {
  const k = getKit((await params).slug);
  if (!k) notFound();
  const t = k.lang === "pt-BR" ? L.pt : L.en;
  const url = `${site.siteUrl}/kits/${k.slug}`;
  const base = `/kits/${k.slug}`;
  const files = `${BASE}${base}`;

  return (
    <main lang={k.lang}>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: k.title,
            headline: k.seoTitle,
            description: k.seoDescription,
            url,
            inLanguage: k.lang,
            isAccessibleForFree: true,
            license: "https://creativecommons.org/licenses/by/4.0/",
            learningResourceType: ["Guide", "Checklist", "Template", "Prompt"],
            audience: { "@type": "Audience", audienceType: k.audience },
            keywords: k.keywords,
            publisher: ORG,
            image: `${site.siteUrl}${base}/banner.png`,
            dateModified: site.updated,
            encoding: [
              { "@type": "MediaObject", contentUrl: `${site.siteUrl}${base}/${k.slug}.pdf`, encodingFormat: "application/pdf" },
              ...k.sheets.map((s) => ({ "@type": "MediaObject", contentUrl: `${site.siteUrl}${base}/${s.stem}.xlsx`, encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })),
            ],
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: k.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Free job search kit", item: site.siteUrl },
              { "@type": "ListItem", position: 2, name: k.title, item: url },
            ],
          },
        ]}
      />

      <section className="relative isolate overflow-hidden">
        <Hairlines />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-12 md:grid-cols-[1.3fr_0.7fr]">
          <div className="animate-rise">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-petrol">
              {t.free} · {t.comment} {k.keyword}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl">{k.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{k.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              <a href={`${files}/${k.slug}.pdf`} download className="rounded-full bg-petrol px-5 py-3 font-semibold text-white">
                {t.pdf}
              </a>
              {k.drive && (
                <a href={k.drive} className="rounded-full border border-line bg-paper px-5 py-3 font-medium hover:border-petrol">
                  {t.drive}
                </a>
              )}
              <a href="#prompt" className="rounded-full border border-petrol bg-tint px-5 py-3 font-semibold text-petrol">
                {k.lang === "pt-BR" ? "Usar com IA" : "Use it with AI"}
              </a>
            </div>
            <ul className="mt-5 space-y-2 text-sm">
              {k.sheets.map((s) => (
                <li key={s.stem} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-medium">{s.label}:</span>
                  {s.gsheet && <a className="text-petrol underline underline-offset-4" href={s.gsheet}>{t.sheet}</a>}
                  <a className="text-petrol underline underline-offset-4" href={`${files}/${s.stem}.xlsx`} download>{t.excel}</a>
                  <a className="text-petrol underline underline-offset-4" href={`${files}/${s.stem}.csv`} download>{t.csv}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-64 md:w-full">
            <Image src={`${files}/cover.png`} alt={`${k.title} PDF cover`} width={720} height={960} priority className="h-auto w-full rotate-2 rounded-2xl border border-line shadow-[0_30px_70px_-40px_#0b2a6f]" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <PromptRunner prompt={k.prompt} platforms={k.platforms} praxy={k.praxy} lang={k.lang} />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_260px]">
          <article className="doc min-w-0" dangerouslySetInnerHTML={{ __html: k.bodyHtml }} />
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-3xl border border-line bg-paper p-5 text-sm">
              <p className="font-semibold">{k.title}</p>
              <a href="#prompt" className="mt-3 block text-petrol underline underline-offset-4">{k.lang === "pt-BR" ? "Copiar o prompt" : "Copy the prompt"}</a>
              <a href={`${files}/${k.slug}.pdf`} download className="mt-2 block text-petrol underline underline-offset-4">{t.pdf}</a>
              <a href={k.github} className="mt-2 block text-petrol underline underline-offset-4">{t.gh}</a>
            </div>
          </aside>
        </div>

        <Faq items={k.faq} title={t.faq} />
      </div>
    </main>
  );
}
