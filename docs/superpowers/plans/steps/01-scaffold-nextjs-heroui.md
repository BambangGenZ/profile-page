# Step 1 — Scaffold Next.js + HeroUI

## Goal

Create the base Next.js project and verify that it runs.

## Files

- `package.json`
- `tsconfig.json`
- `next.config.ts`
- `app/layout.tsx`
- `app/globals.css`
- `app/page.tsx`

## Actions

1. Install Next.js, React, TypeScript, and `@heroui/react`.
2. Add scripts: `dev`, `build`, `start`, `lint`.
3. Configure strict TypeScript and App Router.
4. Add root layout with metadata.
5. Add global CSS tokens for charcoal, mint, amber, and accessible focus states.
6. Render a minimal `<main>` from `app/page.tsx`.

## Verify

```bash
npm run lint
npm run build
```

Expected: both commands exit with code `0`.
