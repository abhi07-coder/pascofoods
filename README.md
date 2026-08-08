# Pasco Foods — Homepage Rebuild

A rebuild of the Pasco Foods homepage on a modern stack. Every piece of copy is
taken from the current site at https://www.pascofoods.co.uk/ and the brand
palette is sampled from it; the layout, typography and component structure are new.

## Stack

| Layer      | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | Next.js 15 (App Router, React 19)       |
| Language   | TypeScript, strict mode                 |
| Styling    | Tailwind CSS 4 with a custom token layer |
| Fonts      | Fraunces, Figtree, IBM Plex Mono via `next/font` (self-hosted, no external requests) |
| Hosting    | Vercel (static output, zero config)     |

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Node 18.18 or newer.

## Structure

```
src/
├── app/
│   ├── layout.tsx      fonts, metadata, skip link
│   ├── page.tsx        section composition — reads as the page outline
│   └── globals.css     design tokens + shared utilities
├── components/         one file per homepage section, plus Media / Reveal / Icons
└── data/content.ts     every string on the page, in one typed module
```

Two decisions worth calling out:

**Copy lives in `src/data/content.ts`, not in the components.** Wording can be
changed without opening a layout file, and the same shape maps straight onto a
CMS or API response later.

**Photography is rendered through `components/Media.tsx`.** It uses a plain
`<img>` rather than `next/image` on purpose: the original photography has to be
copied over manually, and `next/image` hard-errors on a missing local file. The
`Media` component falls back to a brand-coloured texture instead, so the page
stays intact and reviewable whether or not the assets are in place. See
`public/images/README.md` for the filenames it expects.

## Design notes

The palette is lifted from the live site — Pasco magenta `#B81A6E`, brass
`#A87F3C`, olive `#83AC4C`, cream `#FBF5EA` — and set on a light paper ground so
the magenta reads as an accent rather than a wash. Type pairs a soft serif
display face against a humanist sans, with a monospace face carrying all the
small print: prices, cook times, section labels.

The recurring device is the printed panel from the back of a Pasco jar — hairline
rule pairs, mono small caps, a key/value ingredient list. It appears in full as
the "100% natural" section, which is the brand's own claim about what its jars do
*not* contain.

The story section is an ordered list keyed by year, because the years carry real
information: 1990 (first four pastes), 1995 (retail range), 2000 (own farms).

## Accessibility and performance

- Semantic landmarks throughout: `header`, `nav`, `main`, `aside`, `footer`,
  ordered/unordered lists, `blockquote` + `figcaption`, `dl` for the jar panel.
- Skip-to-content link, visible focus rings, labelled form fields with
  `aria-invalid` and `aria-describedby` on errors, `aria-label` on every icon-only
  control.
- `prefers-reduced-motion` disables all reveal animation and smooth scrolling.
- Fully responsive from 320px up; mobile navigation is a disclosure panel.
- The page is statically prerendered; fonts are self-hosted by `next/font` so
  there are no third-party font requests.

## Deploying

Push to a Git repo and import it on Vercel — the defaults are correct, no
environment variables are needed.
