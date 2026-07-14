# Step 4 — Build Featured Content Cards

## Goal

Add the creator’s selected builds, tutorials, and notes.

## Files

- `components/profile/featured-card.tsx`
- `components/profile/featured-content.tsx`
- `app/page.tsx`
- `app/globals.css`

## Actions

1. Use HeroUI `Card` for each item.
2. Use `next/image` for featured SVG assets.
3. Render type label, title, description, platform, and tags.
4. Render one-column layout on mobile and three-column layout on desktop.
5. Add subtle border and hover treatment without heavy animation.

## Verify

```bash
npm run lint
npm run build
```

Expected: both commands pass.
