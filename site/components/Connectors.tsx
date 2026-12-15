"use client";

import { useState } from "react";

// Steps mirror https://praxy.me/mcp (checked 15 Dec 2026).
const JOBS = "https://praxyjobs.com/mcp";
const TABS = [
  { name: "Claude", steps: ["Open Customize, then Connectors.", "Press +, then Add custom connector.", "Name it Praxy Jobs and paste the server address."], code: JOBS },
  { name: "ChatGPT", steps: ["Turn on Developer mode in Settings, then Apps.", "Press Create, pick No authentication.", "Name it Praxy Jobs and paste the server address."], code: JOBS },
  { name: "Claude Code", steps: ["Run this once in a terminal."], code: `claude mcp add --transport http --scope user praxy-jobs ${JOBS}` },
  { name: "Codex", steps: ["Run this once in a terminal."], code: `codex mcp add praxy-jobs --url ${JOBS}` },
  { name: "Cursor", steps: ["Add this to ~/.cursor/mcp.json."], code: `{ "mcpServers": { "praxy-jobs": { "url": "${JOBS}" } } }` },
];

export function Connectors() {
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const tab = TABS[i];
  return (
    <div className="rounded-[28px] border border-line bg-paper p-5 sm:p-8">
      <div role="tablist" className="flex flex-wrap gap-2">
        {TABS.map((t, j) => (
          <button
            key={t.name}
            role="tab"
            aria-selected={i === j}
            onClick={() => { setI(j); setCopied(false); }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === j ? "bg-ink text-white" : "bg-tint hover:bg-line"}`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <ol className="mt-5 list-decimal space-y-1 pl-5 text-muted">
        {tab.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="flex-1 rounded-2xl bg-tint px-4 py-3 font-mono text-[13px] [overflow-wrap:anywhere]">{tab.code}</code>
        <button
          onClick={() => navigator.clipboard.writeText(tab.code).then(() => setCopied(true), () => {})}
          className="shrink-0 rounded-full bg-petrol px-5 py-3 text-sm font-semibold text-white"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="mt-4 text-sm text-muted">
        Free and read-only, no sign-in. Signed in to Praxy? Add <code className="rounded bg-tint px-1.5">https://mcp.praxy.me/mcp</code> too and the
        prompts can review and tailor your CV, prep interviews and track applications. Nothing is sent or applied without your yes.
      </p>
    </div>
  );
}
