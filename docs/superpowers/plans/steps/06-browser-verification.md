# Step 6 — Manual Browser Verification

## Goal

Verify the production page on desktop and mobile.

## Actions

1. Run `npm run build && npm run start`.
2. Check desktop and mobile layouts.
3. Check image loading, social links, cards, footer, focus states, and browser console.
4. Confirm no horizontal scroll and no runtime errors.
5. Run `git status --short` and confirm only intentional files changed.

## Expected Result

- Hero is centered and readable.
- Profile image loads.
- Status and technology chips render.
- Social links are visible and keyboard accessible.
- Featured cards render correctly.
- Cards collapse to one column on mobile.
- Footer is visible.
- No horizontal overflow or runtime errors.
