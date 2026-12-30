import { counts, destinations } from "@/data/demo";
import { Badge, Card, Meter, PageHead } from "@/components/ui";

export const metadata = { title: "Destinations" };

export default function Destinations() {
  return (
    <>
      <PageHead
        kicker="Fan-out"
        title="Destinations"
        lede="Every platform this session is being pushed to, with its own bitrate and health. A destination that is struggling is degraded, not dropped."
      />

      <div className="grid g-4">
        <div className="card kpi">
          <div className="kpi-label">Configured</div>
          <div className="kpi-value num">{counts.destinations}</div>
          <div className="kpi-delta">for this session</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Live</div>
          <div className="kpi-value num">{counts.live}</div>
          <div className="kpi-delta">pushing without errors</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Degraded</div>
          <div className="kpi-value num">{counts.degraded}</div>
          <div className="kpi-delta">running at reduced bitrate</div>
        </div>
        <div className="card kpi">
          <div className="kpi-label">Viewers</div>
          <div className="kpi-value num">{counts.viewers.toLocaleString()}</div>
          <div className="kpi-delta">across all destinations</div>
        </div>
      </div>

      <div className="stack section-gap">
        {destinations.map((d) => (
          <section className="card" key={d.name}>
            <div className="card-head">
              <div className="inline">
                <span className="card-title">{d.name}</span>
                <span className="mono">{d.handle}</span>
              </div>
              <Badge tone={d.tone}>{d.status}</Badge>
            </div>
            <div className="card-body">
              <div className="spread" style={{ marginBottom: 10 }}>
                <div className="inline" style={{ gap: 20 }}>
                  <div>
                    <div className="kpi-label">Viewers</div>
                    <div className="num" style={{ fontSize: 15, color: "var(--text)" }}>
                      {d.viewers.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="kpi-label">Bitrate</div>
                    <div className="num" style={{ fontSize: 15, color: "var(--text)" }}>
                      {d.bitrate}
                    </div>
                  </div>
                </div>
                <div style={{ minWidth: 140 }}>
                  <div className="kpi-label" style={{ marginBottom: 4 }}>
                    Connection health
                  </div>
                  <div className="inline">
                    <Meter
                      value={d.health}
                      tone={d.health > 98 ? "live" : d.health > 95 ? "info" : "warn"}
                    />
                    <span className="num muted" style={{ fontSize: 11 }}>
                      {d.health}%
                    </span>
                  </div>
                </div>
              </div>
              <div className="note">
                <strong>Note.</strong> {d.note}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="two-col section-gap">
        <Card title="Why degrade instead of drop">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A destination that cannot hold 6 Mbps can usually hold 3. Dropping it turns a bad ten
            minutes into a dead stream with an audience still watching elsewhere. Lowering the bitrate
            keeps the connection and costs some sharpness — the trade most people want, made
            automatically rather than by someone staring at a graph.
          </p>
        </Card>
        <Card title="The relay is ring-fenced">
          <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
            A client&apos;s private relay sits in the same fan-out as the public platforms, but its
            failure is contained: it never pauses the public destinations, and its reconnect attempts
            back off independently. Sharing an encoder is fine. Sharing a failure is not.
          </p>
        </Card>
      </div>
    </>
  );
}
