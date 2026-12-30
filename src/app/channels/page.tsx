import { stream } from "@/data/demo";
import { Badge, Card, PageHead } from "@/components/ui";

export const metadata = { title: "Channels" };

export default function Channels() {
  return (
    <>
      <PageHead
        kicker="Ingest"
        title="Channels"
        lede="The single feed coming in, and what the manager does with it. One OBS output feeds every destination — the encoder never knows where it ends up."
      />

      <div className="grid g-2">
        <Card title="Ingest endpoint">
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">Channel</div>
              <div className="row-sub">{stream.name}</div>
            </div>
            <Badge tone="live">Live</Badge>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">RTMP URL</div>
              <div className="mono" style={{ marginTop: 2 }}>
                {stream.ingest}
              </div>
            </div>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Stream key</div>
              <div className="row-sub">Held in environment configuration, never in a page</div>
            </div>
            <span className="mono">••••••••••</span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Started</div>
              <div className="row-sub">Today</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.started}
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Uptime</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.uptime}
            </span>
          </div>
        </Card>

        <Card title="Encoding profile">
          <div className="row" style={{ paddingTop: 0 }}>
            <div className="row-main">
              <div className="row-title">Video</div>
              <div className="row-sub">{stream.codec}</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.resolution}
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Bitrate</div>
              <div className="row-sub">Target for the primary destinations</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              {stream.bitrate}
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Keyframe interval</div>
              <div className="row-sub">Kept at 2s so a platform restart rejoins quickly</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              2s
            </span>
          </div>
          <div className="row">
            <div className="row-main">
              <div className="row-title">Audio</div>
              <div className="row-sub">Stereo, normalised</div>
            </div>
            <span className="num" style={{ fontSize: 12 }}>
              160 kbps
            </span>
          </div>
        </Card>
      </div>

      <Card title="How one feed reaches four platforms" className="section-gap" pad={false}>
        <div className="card-body">
          <div className="two-col">
            <div>
              <div className="row-title" style={{ marginBottom: 6 }}>
                What the manager does
              </div>
              <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
                The encoder pushes once to the ingest endpoint. The manager fans that single stream out
                to each destination in its own connection, so platforms negotiate separately — one can
                throttle without taking the others down. Each destination keeps its own bitrate,
                reconnect policy and health score.
              </p>
            </div>
            <div>
              <div className="row-title" style={{ marginBottom: 6 }}>
                What it does not do
              </div>
              <p style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
                It does not transcode. If one platform needs a different resolution, that is the
                platform&apos;s own transcode, not this server&apos;s job. Keeping the fan-out dumb is
                what makes it cheap enough to run on a single box.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="proto-callout section-gap">
        <strong>Note.</strong> The stream key is shown masked and every figure here is invented. A real
        deployment keeps keys in environment configuration on the server, not in the interface.
      </div>
    </>
  );
}
