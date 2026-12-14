# Harvey Alternatives website

Static Astro site for Cory A. Harvey, Richmond VA. Read `CLAUDE.md` first: the compliance wording rule is non-negotiable.

## Run

```
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/, then run the word check below
npm run check:words
```

Needs Node 22. Astro is pinned to v5 (v6 needs Node 22.23 or newer).

## Where things live

- `src/config/site.ts`: phone, email, the disclaimer line, and every flag Cory still has to confirm (online notary, prices, address, faith, education, booking tool link, review link).
- `src/config/services.ts`: one entry per service page.
- `src/config/guides.ts` and `src/pages/guides/`: the guides.
- `src/components/Checker.astro`: the Good Standing Checker. Rules verified against scc.virginia.gov on December 10, 2026; update `sources.verifiedOn` when re-checked.
- `scripts/check-words.mjs`: fails if a restricted word appears outside the disclaimer, in source or in `dist/`.

## Deploy (Netlify)

Build command `npm run build`, publish `dist`. Three Netlify Forms are detected at deploy: `booking`, `reminder`, `contact`. Set up email notifications for each in the Netlify dashboard.

## Before launch

Set the real domain in `astro.config.mjs`, `src/config/site.ts` and `public/robots.txt`. The HA shield logo in `src/components/Logo.astro` is a vector redraw of the approved Gemini concept (December 2026); master SVGs are in `../02 Photos/selected/brand/logo-2026/`. Swap portraits in `src/assets/cory/` for his originals.
