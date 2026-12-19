# Web runbook

Next.js on Cloudflare Workers (OpenNext). Commands run from the repo root. The API, kept in a
private repository, must be running in the same setup.

| Setup     | Build time (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`) | Runtime settings                | API                              |
| --------- | --------------------------------------------- | ------------------------------- | -------------------------------- |
| `dev`     | `.env.development`, test key                  | `.env.development`, no wrangler | `dev`, HTTP to `API_URL`         |
| `preview` | `.env.preview`, real key                      | `wrangler.jsonc` `env.preview`  | API `preview`, service binding   |
| `deploy`  | `.env.production`, real key                   | `wrangler.jsonc` top level      | deployed Worker, service binding |

A build-time change needs a rebuild. Runtime values are validated by `src/lib/env.ts`.

## First setup

```zsh
cp apps/web/wrangler.example.jsonc apps/web/wrangler.jsonc
```

Then create `.env.preview` and `.env.production` with the real site key.

## Local dev

```zsh
bun run --cwd apps/web dev       # http://localhost:3000
```

## Local preview

```zsh
bun run --cwd apps/web preview   # OpenNext build + wrangler dev, http://localhost:8787
```

## Deploy

Deploy the API first. `next build` fails on type errors, so run `bun run typegen && bun run typecheck` before.

```zsh
bun run --cwd apps/web deploy
```
