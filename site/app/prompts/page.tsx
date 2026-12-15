import type { Metadata } from "next";
import Link from "next/link";
import { PromptRunner } from "@/components/PromptRunner";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Copy-paste job search prompts for Claude and ChatGPT",
  description: "Eleven ready prompts that run Praxy's free job search kits in Claude, ChatGPT or Perplexity, with live jobs from the free Praxy Jobs connector.",
  alternates: { canonical: "/prompts" },
};

export default function Prompts() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-12">
      <h1 className="text-4xl font-semibold sm:text-5xl">Job search prompts</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Copy one, paste it into your AI and answer its questions. Each prompt reads its kit, uses live jobs when the free connector is added, and
        never applies or sends anything without your yes.
      </p>
      <div className="mt-10">
        <PromptRunner id="all" title="Whole job search setup" prompt={site.master.prompt} platforms={site.master.platforms} praxy={site.master.praxy} />
      </div>
      <div className="mt-6 space-y-4">
        {site.kits.map((k) => (
          <details key={k.slug} className="group rounded-[28px] border border-line bg-paper">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6">
              <span>
                <span className="block text-lg font-semibold">{k.title}</span>
                <span className="mt-1 block text-sm text-muted">{k.tagline}</span>
              </span>
              <span className="shrink-0 text-2xl text-petrol transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="px-2 pb-2 sm:px-3 sm:pb-3">
              <PromptRunner id={k.slug} title={k.title} prompt={k.prompt} platforms={k.platforms} praxy={k.praxy} lang={k.lang} />
              <Link href={`/kits/${k.slug}`} className="m-4 inline-block font-medium text-petrol underline underline-offset-4">
                Open the full kit
              </Link>
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}
