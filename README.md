# Gothic Chest Resolver

Solver for the Gothic-style sliding-plate chest lock. A lock has **3–6 plates**, each
sitting on one of **7 positions**; the goal is to slide every plate to the **centre
(position 4)**.

- A move shifts **one plate by one step** (left/right).
- **Dependencies** are directed and non-recursive: moving plate _X_ can also drag plate
  _Y_ in the **same** or **opposite** direction. Moving _X_ triggers only _X_'s own
  rules — dragged plates don't trigger theirs — so links can be asymmetric (e.g. moving
  1 moves 2, while moving 2 moves 1 and 3).
- **Edges are hard walls** (1..7): if any plate involved in a move would leave the range,
  the whole move is blocked.
- A **breadth-first search** finds the shortest legal sequence; the lock view animates it
  step by step, highlighting the plate you press (the game's keys are inverted by default).

Languages: **PL / EN / RU** (remembered in `localStorage`).

## Sharing layouts

Sharing is **link-based, no server**. The full layout (plates, positions, dependencies,
control inversion, language) is base64-encoded into the URL hash as `#g=<...>`. Opening
such a link loads the layout immediately (`readHash()` in `src/share.ts` is the receiver),
and the **Share** panel also accepts a pasted link via its import box. Because the link is
self-contained, it works locally and offline.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check (tsc) + production bundle (vite build -> dist/)
npm run preview    # serve the production build
npm run test       # vitest: solver correctness + share round-trip
```

## Layout

| Path                            | Purpose                                                       |
| ------------------------------- | ------------------------------------------------------------- |
| `src/solver.ts`                 | BFS solver + move model (`affectedMoves`, `applyMove`, `solve`) |
| `src/share.ts`                  | Encode/decode a layout to/from the URL hash (share receiver)  |
| `src/i18n.ts`                   | PL/EN/RU dictionary, `makeT`, pluralisation, language context |
| `src/App.tsx`                   | Root: state, solve, step player, share wiring                 |
| `src/components/`               | Config widgets, animated `LockView`, `SolutionPanel`, icons   |
| `public/assets/gothic.png`      | Background artwork                                            |

Built from a Claude Design handoff bundle (the original `Wytrych - Solver Zamka.html`
prototype), recreated as a Vite + React + TypeScript app.
