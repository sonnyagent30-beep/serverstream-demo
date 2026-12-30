import { edge } from "@/data/demo";
import { Badge, Card, Meter, PageHead } from "@/components/ui";

export const metadata = { title: "Edge" };

export default function Edge() {
  return (
    <>
      <PageHead
        kicker="Delivery"
        title="Edge instances"
        lede="The edge serves viewers and is spun up only when someone is actually watching. Standby holds it warm for a grace window so a short break in the stream does not cost a cold start."
      />

      <div className="grid g-3">
        <div className="card kpi">
          <div className="kpi-label">Mode</div>
          <div className="kpi-value" style={{ fontSize: 20 }}>
            {edge.mode}
          </div>
          <div className="kpi-delta">viewer-driven, not scheduled</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Grace window</div>
          <div className="kpi-value num">{edge.graceSeconds}s</div>
          <div className="kpi-delta">idle time before release</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Serving now</div>
          <div className="kpi-value num">
            {edge.instances.filter((i) => i.state === "Serving").length}
          </div>
          <div className="kpi-delta">{edge.instances.filter((i) => i.state === "Serving").length === 1 ? "active instance" : "active instances"}</div>
        </div>
      </div>

      <div className="stack section-gap">
        {edge.instances.map((i) => (
          <section className="card" key={i.id}>
            <div className="card-head">
              <div className="inline">
                <span className="card-title">{i.id}</span>
                <span className="mono">{i.region}</span>
              </div>
              <Badge tone={i.tone}>{i.state}</Badge>
            </div>
            <div className="card-body">
              <div className="spread" style={{ marginBottom: 10 }}>
                <div className="inline" style={{ gap: 22 }}>
                  <div>
                    <div className="kpi-label">Streams</div>
                    <div className="num" style={{ fontSize: 15, color: "var(--text)" }}>
                      {i.streams}
                    </div>
                  </div>
                  <div>
                    <div className="kpi-label">Memory</div>
                    <div className="num" style={{ fontSize: 15, color: "var(--text)" }}>
                      {i.memory > 0 ? (i.memory >= 1024 ? `${(i.memory / 1024).toFixed(1)} GB` : `${i.memory} MB`) : "—"}
                    </div>
                  </div>
                  {i.releasesIn && (
                    <div>
                      <div className="kpi-label">Releases in</div>
                      <div className="num" style={{ fontSize: 15, color: "var(--warn)" }}>
                        {i.releasesIn}
                      </div>
                    </div>
                  )}
                  <div>
                    <div className="kpi-label">{i.spunLabel ?? "Spun up"}</div>
                    <div className="num" style={{ fontSize: 13, color: "var(--text-2)" }}>
                      {i.spunUp}
                    </div>
                  </div>
                </div>
                <div style={{ minWidth: 120 }}>
                  <div className="kpi-label" style={{ marginBottom: 4 }}>
                    CPU
                  </div>
                  {i.cpu === null ? (
                    <span className="num muted" style={{ fontSize: 13 }}>
                      —
                    </span>
                  ) : (
                    <div className="inline">
                      <Meter value={i.cpu} tone={i.cpu > 80 ? "warn" : i.cpu > 0 ? "live" : "info"} />
                      <span className="num muted" style={{ fontSize: 11 }}>
                        {i.cpu}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="note">
                <strong>Note.</strong> {i.note}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="two-col section-gap">
        <Card title="Why on demand, with a grace window">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A permanent edge costs money while nobody watches. A purely on-demand one tears down the
            moment the count hits zero — which means a two-minute break for a drink rebuilds the
            instance and every viewer reconnects cold. A {edge.graceSeconds}-second grace window gets
            both: idle capacity is released, but a short gap does not.
          </p>
        </Card>
        <Card title="What the control room needs to show">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            Three states, not two: serving, standby, released. An operator needs to tell
            &ldquo;spinning up&rdquo; from &ldquo;failed to spin up&rdquo;, and needs the reason an
            instance went away. A single green dot hides the only question worth asking.
          </p>
        </Card>
      </div>
    </>
  );
}
