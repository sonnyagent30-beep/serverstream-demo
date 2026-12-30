# ServerStream — control room demo

A front-end demo of the ServerStream control room, built as a portfolio piece.

**This is a concept, not a running server.** Nothing is connected to a stream. There is no RTMP
ingest, no database, no authentication and no real telemetry. The channel, viewers, bitrates, edge
instances and event log are invented so the screens have something believable to render.

## What it demonstrates

| Screen | What it shows |
| --- | --- |
| Overview | State, viewers, destination health and the things worth a decision |
| Channels | The single ingest, its encoding profile, and what the manager does with it |
| Destinations | Every platform with its own bitrate and health — degraded, not dropped |
| Edge | Serving, standby and released, with the grace window that holds an instance warm |
| Event log | What the manager did and what happened to it, in order, with reasons |
| About | What the demo is and deliberately is not |

## Stack

Next.js 16 with `output: "export"` — fully static, no runtime. React 19, TypeScript, hand-written
CSS in a dark control-room theme. Deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev
npm run build   # writes a static site to out/
```

`basePath` is set to `/serverstream-demo` in `next.config.mjs` to match the Pages URL, and the icon
path in `src/app/layout.tsx` repeats it. Change both if you deploy somewhere else.

## Conventions

- **Counts are derived, never typed.** `src/data/demo.ts` exports a `counts` object computed from the
  data arrays, so a KPI cannot disagree with the table beneath it.
- **Three edge states, not two.** Serving, standby and released answer different questions. Standby
  retains memory and carries a countdown; released shows dashes, because pretending it is "almost
  running" hides the only fact that matters.
- **Degrade, do not drop.** A destination that cannot hold its bitrate is throttled rather than
  disconnected, and the reason is recorded in the log.
