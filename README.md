# Local Craftsmen

![Local Craftsmen](apps/web/public/og-image-v1.jpg)

Booking platform connecting customers with local craftsmen. PoC Demo Project.

This repository holds the web app and the API contract (`packages/contracts`), which defines every
route.

## Repo layout

```
apps/web                Next.js
packages/contracts      oRPC contract: Zod schemas, shared enums, routes, cities and districts
packages/config         shared tsconfig
```

## Architecture

| Layer          | Choice                                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Monorepo       | Bun workspaces, Turbo, Biome, tsrs                                                                                                              |
| Web            | Next.js App Router with Cache Components, React 19 with the React Compiler, shadcn/ui, Tailwind, next-intl (English default, Czech under `/cs`) |
| Contract       | oRPC contract in `packages/contracts` (Zod, REST routes), typed client in the web, no codegen                                                   |
| API            | Hono + oRPC OpenAPI handler                                                                                                                     |
| Database       | PostgreSQL 18, node-postgres (`pg`), Drizzle ORM and drizzle-kit migrations                                                                     |
| Auth           | Better Auth: email and password, database sessions, roles `customer` / `craftsman`                                                              |
| Bot protection | Turnstile on sign-in, registration and the contact form, verified by the API                                                                    |
| Mail           | Resend, through the API                                                                                                                         |
| Tests          | Bun test (web logic; in the backend, schema and API integration against real PostgreSQL), Vitest for the Worker runtime                         |
| Hosting        | Two Cloudflare Workers: the web through OpenNext, the API reached only through the web's service binding                                        |

## Local setup

```sh
curl -fsSL https://bun.com/install | bash   # see https://bun.com/docs/installation
bun install
```

Running the web needs the API at `API_URL` (`apps/web/.env.development`). First setup and the
other setups: [Web runbook](apps/web/README.md).

## Development

```sh
bun run dev
bun run lint:fix
bun run typegen    # after changing bindings or routes, and on a fresh checkout
bun run typecheck
bun run test
bun run build      # web build and Worker dry run
```

## Running on Node

The project uses the latest Bun because it is in my experience a bit faster and simpler, but the
web app runs on Node as it is. Its tests would need a port to `node:test` and `node:assert`.

## Deployment

```text
browser → web Worker (Next.js, OpenNext) ─service binding →
API Worker (Hono) ─Hyperdrive → Neon PostgreSQL
```

Deploy the API first; the web's service binding needs it.
