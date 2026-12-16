// site.json is written by ../build.py (export_site). Edit the Markdown kits there, never this data.
import raw from "@/content/site.json";

export type Platform = { name: string; url: string; prefilled: boolean };
export type Kit = {
  slug: string;
  title: string;
  tagline: string;
  keyword: string;
  lang: string;
  seoTitle: string;
  seoDescription: string;
  audience: string;
  keywords: string;
  bodyHtml: string;
  faq: { q: string; a: string }[];
  drive: string | null;
  sheets: { stem: string; label: string; gsheet: string | null }[];
  prompt: string;
  platforms: Platform[];
  praxy: string;
  github: string;
};

export const site = raw as {
  siteUrl: string;
  github: string;
  jobsMcp: string;
  accountMcp: string;
  mcpPage: string;
  driveFolder: string | null;
  updated: string;
  master: { prompt: string; platforms: Platform[]; praxy: string };
  faq: { q: string; a: string }[];
  kits: Kit[];
};

// Served at praxy.me/resources through the landing proxy. Must match basePath in next.config.ts.
export const BASE = "/resources";

export const getKit = (slug: string) => site.kits.find((k) => k.slug === slug);

export const ORG = { "@type": "Organization", name: "Praxy", url: "https://praxy.me", logo: `${site.siteUrl}/praxy-wordmark-ink.svg` };
