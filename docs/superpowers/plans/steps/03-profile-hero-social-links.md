# Step 3 — Build Profile Hero and Social Links

## Goal

Create the main identity section for the coding and technology creator.

## Files

- `components/profile/profile-hero.tsx`
- `components/profile/social-links.tsx`
- `app/page.tsx`
- `app/globals.css`

## Actions

1. Use HeroUI `Avatar` for the profile image.
2. Use `Chip` for status and technology stack.
3. Render name, handle, role, headline, bio, and `$ whoami` decorative text.
4. Render GitHub, LinkedIn, and X links with visible labels.
5. Add `target="_blank"`, `rel="noreferrer"`, and meaningful `aria-label` values.
6. Keep the hero centered with a max width near `720px`.

## Verify

```bash
npm run lint
npm run build
```

Expected: both commands pass.
