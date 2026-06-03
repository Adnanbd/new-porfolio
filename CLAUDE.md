# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm install          # or npm install / yarn
pnpm dev              # next dev — http://localhost:3000
pnpm build            # production build
pnpm start            # serve the production build
pnpm lint             # next lint (extends next/core-web-vitals)
```

There are no automated tests in this repo. "Verifying a change" means running `pnpm dev`, opening the page, scrolling every section, and clicking the links you touched.

## Architecture

Single-page Next.js (App Router) site. Everything renders at the root route.

- `app/page.tsx` is the only route — composes the section components in order: `Nav → Hero → About → Experience → Projects → Skills → Contact → Footer`.
- `app/layout.tsx` owns global concerns: font loading (Inter + Fraunces via `next/font/google`), `metadata` / `viewport` exports for SEO and Open Graph, and the Google Analytics tag (`G-HBB5H8CECM`).
- `components/` holds the section components. Each section is self-contained and reads from `data/` — no props are threaded from `page.tsx`.
- `data/` is the **single source of truth for all content and external URLs**:
  - `profile.ts` — name, role, bio, email, avatar path, every social link.
  - `experience.ts` — job history (recovered from the old Firestore `experience` collection).
  - `projects.ts` — project list (placeholders until the locked Firestore `Projects` collection is re-fetched).
  - `skills.ts` — grouped skill chips.
- `public/` holds images. `public/companies/` for experience logos, `public/projects/` for project shots, `public/avatar.jpg`, `public/og.jpg`, `public/favicon.ico`.
- `source/` is the **previous Flutter web build, archived for reference**. It is excluded from `tsconfig.json` and is **not** imported anywhere. Do not bundle it.

### Content invariants

- Every external URL lives in `data/profile.ts` (`socials`) or `data/projects.ts` (`links`). **Do not inline `https://…` URLs in components.** If a component needs a link, add it to a data module and import it.
- The site has **no runtime CMS, no Firestore, no client-side data fetching**. Content is compiled in. Editing content = editing a `.ts` file in `data/` and redeploying.
- Avatar path comes from `profile.avatar` — change one constant, not multiple imports.

### Styling

- Tailwind with a custom dark palette (`ink-{0..5}`) and an `accent` purple. See `tailwind.config.ts`.
- Reusable component classes (`.container-edge`, `.section`, `.eyebrow`, `.h1`, `.h2`, `.chip`, `.card`, `.btn`, `.btn-primary`, `.btn-ghost`) are defined in `app/globals.css` under `@layer components`. Prefer these over re-typing utility chains.
- Fonts: `Inter` for body (`font-sans`), `Fraunces` for display (`font-display`). Both wired via CSS variables in `app/layout.tsx`.

### Deploy

Target is Vercel. `next start` is also fine for any Node host. There is no custom build step beyond `next build`.

## Repository context

- Owner: Md. Shoeb Adnan — Flutter developer. Production URL is the Vercel-assigned subdomain (set in `data/profile.ts`); domain can be swapped later.
- The previous Firebase project (`my-portfolio-data-387463278`) is still live at `https://my-portfolio-data-387463278.web.app/`. Its Firestore `experience` collection is public-read; `Projects` / `Skills` collections are locked. If those rules are opened, content can be re-pulled via Firestore REST and used to refill `data/projects.ts` / `data/skills.ts`.
