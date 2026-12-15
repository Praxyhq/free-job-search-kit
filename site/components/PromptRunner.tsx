"use client";

import { useRef, useState } from "react";
import type { Platform } from "@/lib/data";

const T = {
  en: {
    h: "Use it with your AI, not just as a PDF",
    p: "Copy this prompt into your AI assistant. It reads the guide, asks you a few questions and does the work with you on live jobs.",
    copy: "Copy the prompt",
    copied: "Copied",
    run: "Run it in",
    filled: "opens with the prompt ready",
    paste: "copies the prompt, then opens: paste with Ctrl+V or Cmd+V",
    praxyH: "Or let Praxy do the follow-up",
    praxyP: "Praxy carries on in WhatsApp: it finds jobs that fit, tailors your CV and keeps track of every application.",
    praxyB: "Continue on WhatsApp",
    more: "Show the whole prompt",
    less: "Show less",
  },
  pt: {
    h: "Use com a sua IA, não só como PDF",
    p: "Copie este prompt no seu assistente de IA. Ele lê o guia, faz algumas perguntas e trabalha com você em vagas ao vivo.",
    copy: "Copiar o prompt",
    copied: "Copiado",
    run: "Rode em",
    filled: "abre com o prompt pronto",
    paste: "copia o prompt e abre: cole com Ctrl+V ou Cmd+V",
    praxyH: "Ou deixe a Praxy fazer o acompanhamento",
    praxyP: "A Praxy continua no WhatsApp: encontra vagas, ajusta o currículo e acompanha cada candidatura.",
    praxyB: "Continuar no WhatsApp",
    more: "Ver o prompt inteiro",
    less: "Ver menos",
  },
};

export function PromptRunner({
  prompt,
  platforms,
  praxy,
  lang = "en",
  id = "prompt",
  title,
}: {
  prompt: string;
  platforms: Platform[];
  praxy: string;
  lang?: string;
  id?: string;
  title?: string;
}) {
  const t = lang === "pt-BR" ? T.pt : T.en;
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const pre = useRef<HTMLPreElement>(null);

  const done = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      done();
    } catch {
      // Clipboard API blocked (embedded browsers, http): select the text and use the legacy copy, so Cmd+C also works
      setOpen(true);
      const range = document.createRange();
      range.selectNodeContents(pre.current!);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
      if (document.execCommand("copy")) done();
    }
  };

  return (
    <section id={id} className="scroll-mt-24 rounded-[28px] border border-line bg-paper p-5 shadow-[0_1px_0_#dbe3f3,0_24px_60px_-40px_#0b2a6f66] sm:p-8">
      <h2 className="text-2xl font-semibold sm:text-3xl">{title ?? t.h}</h2>
      <p className="mt-2 max-w-2xl text-muted">{t.p}</p>

      <div className="relative mt-5">
        <pre
          ref={pre}
          className={`overflow-hidden whitespace-pre-wrap break-words rounded-2xl bg-tint p-4 font-mono text-[13px] leading-relaxed text-ink [overflow-wrap:anywhere] ${open ? "max-h-none" : "max-h-56"}`}
        >
          {prompt}
        </pre>
        {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-2xl bg-gradient-to-t from-tint" />}
      </div>
      <button type="button" onClick={() => setOpen(!open)} className="mt-2 text-sm font-medium text-petrol underline underline-offset-4">
        {open ? t.less : t.more}
      </button>

      <div className="mt-4">
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full bg-petrol px-6 py-3 font-semibold text-white transition-transform active:scale-[0.97]"
        >
          <span aria-hidden className={`size-2 rounded-full ${copied ? "bg-sky" : "bg-white/70"}`} />
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>

      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.08em] text-muted">{t.run}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {platforms.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener"
            title={p.prefilled ? t.filled : t.paste}
            onClick={p.prefilled ? undefined : () => void copy()}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2.5 font-medium transition-colors hover:border-petrol hover:bg-tint"
          >
            {p.name}
            <span className="text-xs text-muted group-hover:text-petrol">{p.prefilled ? "↗" : "⧉"}</span>
          </a>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">
        ↗ {t.filled} · ⧉ {t.paste}
      </p>

      <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold">{t.praxyH}</p>
          <p className="mt-1 text-sm text-[#c9d6f2]">{t.praxyP}</p>
        </div>
        <a href={praxy} target="_blank" rel="noopener" className="shrink-0 rounded-full bg-sky px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5">
          {t.praxyB}
        </a>
      </div>
    </section>
  );
}
