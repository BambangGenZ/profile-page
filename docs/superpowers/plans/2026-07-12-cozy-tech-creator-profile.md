# Cozy Tech Creator Profile Implementation Plan

> **For agentic workers:** Execute the steps in order. Each step is an independent deliverable with its own verification command.

**Goal:** Build a lightweight, static personal profile page for a coding and technology influencer with a cozy developer visual identity.

**Architecture:** Next.js App Router with local typed profile data. Focused profile components handle the hero, social links, featured content, and footer. HeroUI provides the primary UI primitives; CSS controls the visual system.

**Tech Stack:** Next.js App Router, React, TypeScript, HeroUI, CSS, `next/image`, npm.

## Global Constraints

- Project directory: `d:/Codex/fun-project`.
- Static local data only; no backend, CMS, API, or authentication.
- Cozy developer visual: charcoal, mint, warm amber, soft surfaces, subtle terminal details.
- Version-one sections: hero, bio, social links, and featured content.
- No contact or booking CTA.
- Responsive, keyboard accessible, and free of horizontal overflow.
- Use HeroUI `Avatar`, `Button`, `Card`, `Chip`, and `Link` where applicable.
- Keep the page lightweight: optimized images, limited fonts, no autoplay video, no heavy animation.
- Required verification: `npm run lint` and `npm run build`.

## Step Files

1. [Step 1 — Scaffold Next.js + HeroUI](steps/01-scaffold-nextjs-heroui.md)
2. [Step 2 — Add Profile Data and Assets](steps/02-profile-data-assets.md)
3. [Step 3 — Build Profile Hero and Social Links](steps/03-profile-hero-social-links.md)
4. [Step 4 — Build Featured Content Cards](steps/04-featured-content.md)
5. [Step 5 — Add Footer and Responsive Polish](steps/05-footer-responsive-polish.md)
6. [Step 6 — Manual Browser Verification](steps/06-browser-verification.md)

## File Map

- `package.json` — project scripts and dependencies.
- `app/` — route, layout, metadata, and global styles.
- `components/profile/` — focused profile UI components.
- `data/profile.ts` — typed local profile and featured-content data.
- `public/avatar/` and `public/featured/` — lightweight SVG assets.
