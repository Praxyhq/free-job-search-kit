# Free job search kit: website

The Next.js + Tailwind site for the kits, served at https://praxy.me/resources. Every page is static.

Merging to `main` deploys it: Railway (project `praxy`, service `praxy-resources`) builds the root `Dockerfile`, and praxy.me forwards `/resources` to it (`src/lib/resources-proxy.server.ts` in `praxy-landing`).

- `content/site.json`, `public/llms.txt` and the brand images in `public/` are written by Praxy's build script from the kit Markdown. Edit the kits, not these files.
- `scripts/copy-kits.mjs` copies each kit's PDF, spreadsheets and images from `../kits` into `public/kits` before `dev` and `build`, so the files live in git once.

```bash
npm install
npm run dev
```
