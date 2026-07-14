# Step 5 — Add Footer and Responsive Polish

## Goal

Finish the page shell and accessibility details.

## Files

- `components/profile/profile-footer.tsx`
- `app/page.tsx`
- `app/globals.css`
- `app/layout.tsx`

## Actions

1. Add a small `Built with Next.js` footer.
2. Check layouts at `320px`, `768px`, and desktop widths.
3. Remove any horizontal overflow.
4. Ensure readable heading scale, visible keyboard focus, and clean button wrapping.
5. Add `prefers-reduced-motion` support.
6. Confirm metadata and `lang="en"`.

## Verify

```bash
npm run lint
npm run build
npx tsc --noEmit
```

Expected: all commands exit with code `0`.
