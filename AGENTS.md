# Notes for coding agents

This repository is the SOSOFT company site. Read `README.md` first — this file only adds what
is easy to get wrong here.

## Always

Run all three before saying work is done, and report what they printed:

```bash
npm run lint
npm run build
```

Then `npm run preview` and actually look at the page you changed. A clean type
check says nothing about whether the layout still holds.

## Translations

Strings live in `src/i18n/locales/{pt,en}/`. Both files must carry the same key set — change one, change the other.

## Rendering

`DefaultLayout` sets `bg-background text-foreground`. Use theme tokens, never `bg-white` or `text-black`: a hardcoded colour is invisible in one of the two themes.

## Never invent

This site has had invented figures removed from it. Years in business, staff
counts, client counts, satisfaction percentages, response times, visitor
numbers — none of them were traceable to anything.

If you cannot point at a source, do not write the number. Do not substitute a
plausible one. A vague sentence is bad; a vague sentence replaced by a
confident false one is worse, and it is the reader who pays.

The same goes for quotes. Words attributed to a named person are that person's
words. Do not write them and do not polish them.

## Writing

Before any sentence a visitor will read, ask: would this be equally true of
fifty other organisations? If yes, it carries no information. Give it a
specific — a name, a date, a figure you can source, a thing that actually
happens — or delete it.

This applies to commit messages and pull request bodies too. Say what changed
and why, and what you ran. Skip "carefully", "comprehensive", "robust",
"seamless", and assurances nobody asked for.

## Git

Never force-push. Never `git reset --hard` on shared work. Never delete a
branch you did not create. Never commit `.env`, `node_modules` or `dist`.
