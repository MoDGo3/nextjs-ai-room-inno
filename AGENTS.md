<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Setup

```bash
cp .env.example .env        # already has real creds; just copy
npm install
npx prisma generate          # generates to generated/prisma/ (NOT node_modules/.prisma)
npm run dev                  # http://localhost:3000
```

## Verify order

```bash
npm run lint                 # eslint (flat config, next + typescript rules)
npx tsc --noEmit             # typecheck — no "typecheck" script in package.json
npm run build                # full Next.js production build
```

No test framework is configured. No CI workflows exist.

## Prisma gotcha

The generated client lives at `generated/prisma/`, not the default location. All imports use `../../generated/prisma/client` or `generated/prisma`. Run `npx prisma generate` after every schema change. The adapter is `@prisma/adapter-mariadb` (driver adapter pattern) — see `src/lib/prisma.ts`.

## Architecture

```
src/
  app/
    (auth)/          # login, signup — no navbar
    (front)/         # public pages — has Navbar
    api/auth/        # better-auth catch-all route
  components/        # shared (navbar, hero, etc.)
  lib/               # auth.ts, auth-client.ts, prisma.ts, cart-store.ts, utils.ts
```

- **Auth**: better-auth with Prisma adapter, email+password only, no email verification. Client calls `authClient.signIn.email()` / `authClient.signUp.email()`.
- **State**: Zustand `useCartStore` persisted to localStorage key `skill-cart`.
- **UI**: shadcn/ui (radix-rhea style), lucide icons, Tailwind CSS v4 with `tw-animate-css`.
- **Fonts**: Prompt (Thai body), Roboto (sans fallback), Lora (heading variable).
- **Cache Components**: `cacheComponents: true` in `next.config.ts`. Both route group layouts opt out with `export const instant = false` — keep this unless you refactor the layout.

## Prompt folder

`Prompt/` contains Thai-language spec/task documents (RF, CR, ERD, DEBUG, REVIEW series). These are design specs, not runnable code. Reference them when implementing features described within.

## Conventions

- Path alias: `@/*` → `./src/*`
- Validation: Zod v4 + react-hook-form + `@hookform/resolvers`
- Component pattern: `"use client"` pages use `Controller` from react-hook-form (not `register`)
- Layouts use `cn()` from `@/lib/utils` for className merging
