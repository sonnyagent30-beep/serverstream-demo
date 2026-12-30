import Link from "next/link";
import { brand } from "@/data/demo";
import { Card, PageHead } from "@/components/ui";

export const metadata = { title: "About this demo" };

const screens = [
  ["Overview", "State, viewers, destination health and the three things worth a decision."],
  ["Channels", "The single ingest, its encoding profile, and what the manager does with it."],
  ["Destinations", "Every platform, its own bitrate and connection health. Degraded, not dropped."],
  ["Edge", "Serving, standby and released — with the grace window that holds an instance warm."],
  ["Event log", "What the manager did and what happened to it, in order, with reasons."],
];

const missing = [
  ["No live feed", "Nothing is connected to a stream. No RTMP, no ingest, no video anywhere."],
  ["No real control", "Every button is a picture of a button. Nothing starts, stops or reconnects."],
  ["No credentials", "Platform tokens, stream keys and endpoints are invented or masked."],
  ["No persistence", "There is no database. A reload returns the same fabricated session."],
  ["No auth", "No accounts, no permissions, no way in or out."],
];

export default function About() {
  return (
    <>
      <PageHead
        kicker="Demo"
        title="About this demo"
        lede="A front-end concept of the ServerStream control room. It exists to show how the screens fit together — not to represent a running server."
      />

      <div className="proto-callout" style={{ marginBottom: 16 }}>
        <strong>Read this first.</strong> {brand.prototypeNote} There is no feed, no server and no way
        to change anything.
      </div>

      <Card title="What is in the demo" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Screen</th>
              <th>What it demonstrates</th>
            </tr>
          </thead>
          <tbody>
            {screens.map(([name, desc]) => (
              <tr key={name}>
                <td>
                  <strong>{name}</strong>
                </td>
                <td>{desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="grid g-2 section-gap">
        <Card title="What is deliberately not in it">
          <ul>
            {missing.map(([name, desc]) => (
              <li key={name} className="row" style={{ alignItems: "flex-start" }}>
                <div className="row-main">
                  <div className="row-title">{name}</div>
                  <div className="row-sub" style={{ lineHeight: 1.6, marginTop: 3 }}>
                    {desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="stack">
          <Card title="The design position">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              A control room is not a dashboard for showing off. It is the screen someone looks at
              while something is going wrong, so the job is to answer one question fast: which part of
              this is failing, and is it failing alone. Every panel here is built around that — health
              per destination rather than one green dot, reasons on every state change, and the edge
              shown in three states instead of two.
            </p>
          </Card>

          <Card title="Why it is on demand">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              The interesting engineering problem in restreaming is not getting the video out — it is
              not paying for the edge while nobody is watching. The grace window is the whole trick: a
              short gap in a stream should not cost a cold start, and a long one should not cost a
              server.
            </p>
          </Card>

          <Card title="Built by">
            <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
              Designed and built as a portfolio piece. Front end only: React, Next.js, static export.
              <br />
              <Link href="/" className="card-link" style={{ display: "inline-block", marginTop: 8 }}>
                ← Back to the overview
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </>
  );
}
