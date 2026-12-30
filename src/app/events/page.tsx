import { events } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Event log" };

export default function Events() {
  return (
    <>
      <PageHead
        kicker="Session"
        title="Event log"
        lede="Everything the manager did and everything that happened to it, in order, with a reason. A log without reasons is just noise after the fact."
      />

      <Card title="This session" pad={false}>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Kind</th>
              <th>Event</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.time + e.text}>
                <td className="mono" style={{ whiteSpace: "nowrap" }}>
                  {e.time}
                </td>
                <td>
                  <Badge tone={e.tone}>{e.kind}</Badge>
                </td>
                <td style={{ color: "var(--text)" }}>{e.text}</td>
                <td className="mono">{e.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="two-col section-gap">
        <Card title="The one line worth reading">
          <div className="row" style={{ paddingTop: 0, borderBottom: "none" }}>
            <div className="row-main">
              <div className="row-title">19:41:03 — Facebook throttling</div>
              <div className="row-sub">
                Bitrate lowered 5,940 → 3,120, then three seconds later the connection was stable
                again. The other three destinations never noticed.
              </div>
            </div>
            <Badge tone="warn">Resolved</Badge>
          </div>
          <div className="note" style={{ marginTop: 12 }}>
            <strong>Why it is recorded.</strong> A viewer on Facebook saw a slightly softer picture for
            the rest of the session. That is a deliberate, reversible trade — and the log is the only
            place the decision survives.
          </div>
        </Card>
        <Card title="What this log cannot tell you">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A demo log is a fiction: the events are written to read plausibly, not captured. A real
            one needs structured records with timestamps and a source per entry, kept long enough to
            compare two sessions. Without that, &ldquo;it was fine yesterday&rdquo; is an opinion
            rather than a comparison.
          </p>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> Every entry here is invented to demonstrate the shape of the log, not to
        record a real session.
      </div>
    </>
  );
}
