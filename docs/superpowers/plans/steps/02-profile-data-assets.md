# Step 2 — Add Profile Data and Assets

## Goal

Create typed local profile data and lightweight SVG assets.

## Files

- `data/profile.ts`
- `public/avatar/creator-avatar.svg`
- `public/featured/build.svg`
- `public/featured/tutorial.svg`
- `public/featured/note.svg`

## Actions

1. Define `Profile`, `SocialLink`, and `FeaturedContent` types.
2. Add creator name, role, headline, bio, status, stack, and social links.
3. Add exactly three featured items: `build`, `tutorial`, and `note`.
4. Keep all content static; no API or CMS.
5. Use small self-contained SVG files with the project palette.

## Verify

```bash
npx tsc --noEmit
```

Expected: no TypeScript errors.
