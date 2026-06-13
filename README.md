# Gemstone Finder

A Next.js app that recommends gemstones based on mood, intention, and color — no API, fully offline.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## How it works

All 20 gemstones are stored in `data/gemstones.js` with mood, intention, color, chakra, element, and properties.
A scoring function matches your picks and returns the top 3 results instantly, client-side.
