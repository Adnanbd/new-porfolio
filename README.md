# shoebadnan.xyz

Personal portfolio of **Md. Shoeb Adnan** — Flutter Developer based in Dhaka, Bangladesh.

Production: <https://shoebadnan.xyz>

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with themed CSS-variable tokens (dark + warm-cream light)
- **next/font** for self-hosted Inter + Fraunces
- **@vercel/analytics** (cookieless)
- **next/og** for dynamic OG image
- Deployed on **Vercel**

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve the production build
npm run lint
```

## Folder layout

```
app/
  layout.tsx            root layout, fonts, FOUC theme script, JSON-LD, analytics
  page.tsx              one-page composition of section components
  globals.css           Tailwind base + themed CSS vars + ambient layers
  now/                  /now mini-page
  opengraph-image.tsx   dynamic OG image (1200x630)
  not-found.tsx         custom 404
  robots.ts             /robots.txt
  sitemap.ts            /sitemap.xml
components/
  nav, hero, about, experience, projects, skills, now-teaser, contact, footer
  hero-avatar           parallax + tilt avatar (client)
  nav-avatar            shrinking nav avatar after hero scrolls past
  command-palette       ⌘K modal
  scroll-progress       right-gutter scroll rail + section label
  reveal                IntersectionObserver fade-up wrapper
  ambient/              dot-grid, grain, spotlight (cursor-driven dots)
  magnetic, live-clock, theme-toggle, skip-link, json-ld
data/
  profile, experience, projects, skills, now
  raw/                  Firestore JSON dump for reference (excluded from deploy)
public/                 images, fonts, favicon, CV PDF
source/                 archived previous Flutter portfolio (excluded from deploy)
```

## Content invariants

- All external URLs live in `data/profile.ts` (`socials`) or `data/projects.ts` (`links`). Components import from these — don't inline `https://...` in JSX.
- Content updates = edit a `data/*.ts` file and redeploy. No runtime CMS, no Firestore at runtime.

## Deploy runbook

1. **GitHub** — push this repo to a new GitHub repository.
2. **Vercel** — sign in → *Add New… → Project* → import the GitHub repo. Defaults work; no env vars.
3. **Custom domain** — Vercel project → *Settings → Domains* → add `shoebadnan.xyz`. Set the DNS records Vercel shows at your registrar (typically `A 76.76.21.21` + `CNAME cname.vercel-dns.com`).
4. **Enable Vercel Analytics** — Project → *Analytics* tab → *Enable*. Cookieless; no consent banner needed.
5. **Google Search Console** — <https://search.google.com/search-console> → add `shoebadnan.xyz` → verify (DNS TXT or HTML file) → submit `https://shoebadnan.xyz/sitemap.xml`.
6. **Validate (post-deploy)**
   - <https://www.opengraph.xyz/> — OG preview
   - <https://cards-dev.twitter.com/validator> — Twitter card
   - <https://www.linkedin.com/post-inspector/> — LinkedIn preview
   - <https://securityheaders.com/?q=shoebadnan.xyz> — target grade ≥ A
   - <https://pagespeed.web.dev/?url=shoebadnan.xyz> — target Perf ≥ 90, A11y ≥ 95
7. **DNS for email** (optional) — if you use a custom-domain inbox at `shoebadnan.xyz`, configure MX records via your registrar.

## License

MIT — see [LICENSE](./LICENSE).
