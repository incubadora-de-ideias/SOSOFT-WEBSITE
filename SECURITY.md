# Security

## Reporting something

Mail **geral@sosoft.ao** with what you found and how to reproduce it. Do not
open a public issue for a vulnerability, and do not post it in a pull request
description.

## What must never enter this repository

- `.env` files with real values. Only `.env.example`, with placeholders.
- API keys, tokens, passwords, private keys, service credentials.
- Database dumps, backups, or exports containing personal data.
- `node_modules/`, `dist/`, build artefacts, logs, temporary files.

Check `git status` before committing. If a secret is pushed, **rotate it
first** — removing the commit does not unpublish it, because anyone and any
crawler may already have fetched it.

## The VITE_ prefix is public

Vite inlines every `VITE_*` variable into the JavaScript bundle. Anyone can
read it with the browser's developer tools. That prefix is for values that are
already public, such as a client-side widget key. A secret behind it is a
published secret.

## Dependencies

This site runs in a visitor's browser, so every package shipped is code that
runs on their machine. Add one only when it does something the project needs.

Eleven packages with no import anywhere were removed in December 2026,
including `router` (an Express server package) and `dom@0.0.3` (abandoned
since 2012). Both arrived through a mistyped install. Read what you are
installing, and check the package's name character by character against the
one you meant.

Run `npm audit` after changing dependencies.

## Links that leave the site

Every `target="_blank"` needs `rel="noopener noreferrer"`. Without `noopener`
the opened page gets a handle on this one through `window.opener` and can
redirect it.
