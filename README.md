# Doorashada

Live election voting webapp for Somali polling stations. Pixel-perfect implementation from Google Stitch designs.

## Routes

- `/vote` — Voting Station (enter voter ID, select candidate, submit)
- `/dashboard` — Results Dashboard (live tallies, state tracker, bar chart)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Design source

Stitch project **Doorashada Live Dashboard** (`721339884800797014`):

- Voting Station — `3cb563f07bc747958afa811f8c482fc5`
- Results Dashboard — `5a7c284ba2e346b59f64a02e3d4cdeb8`

Reference HTML saved in `design/`.

## Stack

- React + Vite + TypeScript
- Tailwind CSS (Stitch design tokens)
- Zustand (shared election state)
- Framer Motion (animations)
- canvas-confetti (vote celebration)

Votes are simulated locally — no backend required for demo mode.
# dorashada-demo
# dorashada-demo
