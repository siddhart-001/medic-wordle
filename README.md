# Medic Wordle (Next.js + Tailwind, App Router)

A daily five-letter medical word game. Mobile-first, shareable, and extendable.

## Quick start
```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev

# Open http://localhost:3000
```

## Deploy (Vercel)
- Push to GitHub and click "New Project" in Vercel, or run `vercel`.
- Set your custom domain (e.g., medicwordle.com).

## Content
- Edit `lib/words.ts` to add more 5-letter medical words (UPPERCASE).
- Add definitions in `lib/defs.ts` (optional).

## Notes
- The daily answer is deterministic by date (UTC) using an epoch in `lib/game.ts`.
- Stats are stored in `localStorage`.
- Colour-blind palette can be wired via CSS variables: `--correct`, `--present`, `--absent`.
- Avoid brand/NYT assets; this uses original code & styling.
