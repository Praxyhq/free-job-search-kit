# Free job search kit: website

The Next.js + Tailwind site for the kits, deployed on Vercel. Every page is static.

- `content/site.json`, `public/llms.txt` and the brand images in `public/` are written by Praxy's build script from the kit Markdown. Edit the kits, not these files.
- `scripts/copy-kits.mjs` copies each kit's PDF, spreadsheets and images from `../kits` into `public/kits` before `dev` and `build`, so the files live in git once.

```bash
npm install
npm run dev
```
