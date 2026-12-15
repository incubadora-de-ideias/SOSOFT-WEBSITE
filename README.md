# SOSOFT — institutional website

The public site for SOSOFT, an Angolan software company that builds academic,
educational and business management platforms for institutions. The company is
incubated at the Incubadora de Empresas do IPIL, whose site lives in
[INCUBADORA-IPIL-WEBSITE](https://github.com/incubadora-de-ideias/INCUBADORA-IPIL-WEBSITE).

Production: <https://sosoft.ao>

## Running it

Node 20 or newer, and npm.

```bash
npm install
cp .env.example .env     # fill in the EmailJS keys, see below
npm run dev              # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with hot reload |
| `npm run build` | `tsc -b` then `vite build`; fails on any type error |
| `npm run lint` | ESLint over the whole repo |
| `npm run preview` | Serves `dist/` as it will be served in production |

`npm run build` is the gate. It type-checks before it bundles, so a build that
passes is a build with no type errors — do not replace it with a bare
`vite build`.

## Environment

The contact form posts through [EmailJS](https://www.emailjs.com/) and needs
three values:

```
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
```

Copy `.env.example` to `.env` and fill them in. `.env` is git-ignored and must
stay that way. Without these three the site builds and runs, but the contact
form cannot send.

Anything prefixed `VITE_` is **compiled into the bundle and is public**. Never
put a private key or a server-side secret behind that prefix.

## Stack

- **Vite 7** — build and dev server
- **React 19** with **TypeScript 5.9**, `strict: true`
- **Tailwind CSS 4**, through `@tailwindcss/vite`; theme tokens in `src/index.css`
- **react-router-dom 7** — client-side routing
- **framer-motion** — animation
- **EmailJS** — contact form delivery

Translation is a small local module (`src/i18n/`), not i18next: a typed
`translations` object and a `useTranslation` hook. It is enough for two
languages and keeps the bundle smaller.

## Layout

```
src/
  Components/      shared UI; ui/ holds the shadcn-style primitives
  Pages/           one folder per route
  Routes/          AppRoutes.tsx — every route is declared here
  Templates/       DefaultLayout: nav, outlet, footer, theme background
  config/          socialLinks.ts — social profiles and contact address
  context/         language and theme providers
  i18n/            translations.ts plus locales/{pt,en}/*.json
  lib/             small helpers
  assets/          images, video, fonts
public/            robots.txt, sitemap.xml, og-card.png, favicon, fonts
```

### Routes

`/` · `/sobre` · `/servicos` · `/portfolio` · `/contacto` · `/solicitar-servico`

Anything else renders `Pages/NotFound`. The route list in `AppRoutes.tsx`,
`public/sitemap.xml` and the menu must agree; if you add a route, update all
three.

## Language convention

Two rules, and they do not overlap.

**Everything a visitor reads is European Portuguese with Angolan usage.**
Angola has not ratified the 1990 Orthographic Agreement, so the silent
consonants stay: *projecto*, *objectivo*, *actividade*, *óptimo*, *sector*,
*contacto*. Not *projeto*, not *equipe*, not *usuário*, not *conosco*.

**Everything else is English.** Folder and file names, variables, functions,
types, props, comments, commit messages, documentation, this file.

Visitor-facing strings belong in `src/i18n/locales/`, never inline in a
component. `pt` and `en` must carry the same key set.

## Writing for the site

Before adding a sentence a visitor will read, check it against one question:
**would this be equally true of fifty other companies?** If yes, it says
nothing. Replace it with something checkable or cut it.

Do not publish a number nobody has confirmed. Figures about years in business,
headcount, clients, satisfaction or response time have been removed from this
site once already because none of them could be traced to a source. If a
number is real, it can be stated with what backs it; if it cannot, it does not
belong on the page.

## Deployment

Vercel, from `main`. `vercel.json` rewrites every path to `/` so the SPA router
can handle deep links and reloads — without it, `/portfolio` would 404 at the
edge.

`public/sitemap.xml` has a hardcoded `lastmod`. Update it when the site's
content changes meaningfully.

## Before you open a pull request

```bash
npm run lint
npm run build
npm run preview   # and look at the pages you touched, in both themes
```

There is no CI. These three run locally, and a pull request is expected to say
what they returned. The theme check is not optional: light and dark are both
shipped, and a hardcoded colour breaks exactly one of them.
