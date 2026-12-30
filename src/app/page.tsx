import Link from "next/link";
import { counts, destinations, events, stream } from "@/data/demo";
import { Badge, Card, Meter, PageHead, Spark } from "@/components/ui";

export const metadata = { title: "Overview" };

export default function Overview() {
  const degraded = destinations.filter((d) => d.status !== "Live");
  const warnings = events.filter((e) => e.tone === "warn");

  const kpis = [
    {
      label: "State",
      value: stream.state,
      delta: `uptime ${stream.uptime}`,
      live: true,
    },
    {
      label: "Viewers",
      value: stream.viewers.toLocaleString(),
      delta: `peak ${stream.peakViewers.toLocaleString()}`,
      live: false,
    },
    {
      label: "Destinations live",
      value: String(counts.live),
      delta: counts.degraded > 0 ? `${counts.degraded} degraded, not dropped` : "all healthy",
      live: false,
    },
    {
      label: "Edge",
      value: `${counts.edgeActive} live`,
      delta: `${counts.edgeStandby} standby · ${counts.edgeDown} down`,
      live: false,
    },
  ];

  return (
    <>
      <PageHead
        kicker="Control room"
        title="Thursday studio session"
        lede="One ingest, four destinations, three edge instances. The manager pushes the same feed everywhere in parallel and reduces bitrate on a destination that is struggling rather than letting it drop."
      />

      <div className="grid g-4">
        {kpis.map((k) => (
          <div className="card kpi" key={k.label}>
            <div className="kpi-label">{k.label}</div>
            <div className={`kpi-value num${k.live ? " live" : ""}`}>{k.value}</div>
            <div className="kpi-delta">{k.delta}</div>
          </div>
        ))}
      </div>

      <div className="grid split section-gap">
        <Card
          title="Destinations"
          action={
            <Link href="/destinations" className="card-link">
              Manage →
            </Link>
          }
          pad={false}
        >
          <table>
            <thead>
              <tr>
                <th>Destination</th>
                <th>Viewers</th>
                <th>Bitrate</th>
                <th>Health</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((d) => (
                <tr key={d.name}>
                  <td>
                    <strong>{d.name}</strong>
                    <div className="mono">{d.handle}</div>
                  </td>
                  <td className="num">{d.viewers.toLocaleString()}</td>
                  <td className="num">{d.bitrate}</td>
                  <td style={{ minWidth: 96 }}>
                    <div className="inline">
                      <Meter
                        value={d.health}
                        tone={d.health > 98 ? "live" : d.health > 95 ? "info" : "warn"}
                      />
                      <span className="num muted" style={{ fontSize: 10.5 }}>
                        {d.health}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <Badge tone={d.tone}>{d.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="stack">
          <Card title="Viewers — last 12 intervals">
            <div className="inline" style={{ justifyContent: "space-between" }}>
              <span className="kpi-value num" style={{ margin: 0 }}>
                {stream.viewers.toLocaleString()}
              </span>
              <span className="mono">
                peak {stream.peakViewers.toLocaleString()}
              </span>
            </div>
            <Spark series={stream.viewerSeries} />
            <div className="inline" style={{ justifyContent: "space-between", marginTop: 6 }}>
              <span className="mono">-60 min</span>
              <span className="mono">now</span>
            </div>
          </Card>

          <Card
            title={`Needs attention · ${degraded.length + warnings.length}`}
            action={
              <Link href="/events" className="card-link">
                Log →
              </Link>
            }
          >
            {degraded.map((d) => (
              <div className="row" key={d.name}>
                <div className="row-main">
                  <div className="row-title">{d.name}</div>
                  <div className="row-sub">{d.note}</div>
                </div>
                <Badge tone={d.tone}>{d.status}</Badge>
              </div>
            ))}
            {warnings.length === 0 && degraded.length === 0 && (
              <div className="row">
                <div className="row-main">
                  <div className="row-title">Nothing outstanding</div>
                  <div className="row-sub">Every destination is healthy.</div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      <div className="grid g-2 section-gap">
        <Card title="Ingest">
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">RTMP endpoint</div>
              <div className="mono" style={{ marginTop: 2 }}>
                {stream.ingest}
              </div>
            </div>
            <Badge tone="live">Accepting</Badge>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Encoding</div>
              <div className="row-sub">
                {stream.resolution} · {stream.codec}
              </div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.bitrate}
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Dropped frames</div>
              <div className="row-sub">Last 60 seconds</div>
            </div>
            <span className="num" style={{ fontSize: 12, color: "var(--live)" }}>
              {stream.dropped}
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">End-to-end latency</div>
              <div className="row-sub">Ingest to furthest destination</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.latency}
            </span>
          </div>
        </Card>

        <Card
          title="Edge — on demand"
          action={
            <Link href="/edge" className="card-link">
              Instances →
            </Link>
          }
        >
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">Serving now</div>
              <div className="row-sub">edge-01 · Lagos · 4 streams</div>
            </div>
            <Badge tone="live">Active</Badge>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Standby</div>
              <div className="row-sub">edge-02 · London · held for 120s of idle</div>
            </div>
            <Badge tone="neutral">Standby</Badge>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Released</div>
              <div className="row-sub">edge-03 · Frankfurt · spun down 18:11</div>
            </div>
            <Badge tone="neutral">Released</Badge>
          </div>
          <div className="note" style={{ marginTop: 12 }}>
            <strong>Why on demand.</strong> A server that serves nobody is burning compute waiting for a
            viewer who may never arrive. The edge spins up when someone connects and is released after
            the grace window — a short break in the stream does not tear it down and rebuild it.
          </div>
        </Card>
      </div>

      <div className="proto-callout section-gap">
        <strong>What you are looking at.</strong> This is a front-end demo of the ServerStream control
        room — a design concept, not a running server. The channel, viewers, bitrates and event log are
        invented. Nothing here is connected to a live feed, and no control changes anything.
      </div>
    </>
  );
}
