# Contributing

## Branches

`main` is what is deployed. Work on a branch and open a pull request:

- `feat/<short-name>` — something new
- `fix/<short-name>` — something broken
- `docs/<short-name>` — documentation only

Never force-push a shared branch. Never rewrite history on `main`.

## Before opening a pull request

There is no CI. These run locally, and the pull request says what they
returned:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` type-checks before bundling, so a green build means no type
errors. A pull request that has not been built is not ready.

Check both themes. Light and dark are both shipped and a hardcoded colour breaks exactly one of them.

## Commit messages

`type(scope): what changed`, in English, imperative. Then a body explaining
**why**, and what it replaced.

A commit body is read by whoever is trying to understand the code a year from
now. Give them the reason and the alternative you rejected, not a paraphrase
of the diff — the diff is already there. Do not write assurances nobody asked
for: "carefully reviewed", "no regressions introduced", "following best
practices". State what you ran and what it returned.

## Where things go

- Routes: `src/Routes/AppRoutes.tsx`. Adding one means updating the sitemap and the menu too.
- Visitor-facing strings: `src/i18n/locales/{pt,en}/` — both languages, same keys.
- Nothing a visitor reads is hardcoded in a component when it belongs in the
  content layer.

## Language

Visitor-facing text: European Portuguese, Angolan usage, pre-1990 spelling.
Everything else — names, comments, commits, docs: English. The README has the
detail.

## Content rules

Do not publish a number, a date, a client count or a statistic that nobody has
confirmed. Do not write words and attribute them to a named person. If you
cannot source it, leave it out and say so in the pull request.
