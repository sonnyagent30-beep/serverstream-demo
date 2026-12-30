/**
 * Demo data for the ServerStream control-room prototype.
 *
 * Every channel, viewer count, bitrate and log line is invented. It exists so
 * the screens have something believable to render. Nothing here comes from a
 * running server, and none of it should be read as real telemetry.
 */

export const brand = {
  product: "ServerStream",
  tagline: "Stream once. Restream everywhere.",
  account: "Demo channel",
  accountMeta: "Sample data · 4 destinations",
  prototypeNote:
    "Prototype — a front-end concept of the control room. No live feed, no real telemetry, no credentials. Every number is invented.",
};

export const nav = [
  { href: "/", label: "Overview", icon: "grid" },
  { href: "/channels", label: "Channels", icon: "broadcast" },
  { href: "/destinations", label: "Destinations", icon: "share" },
  { href: "/edge", label: "Edge", icon: "server" },
  { href: "/events", label: "Event log", icon: "list" },
  { href: "/about", label: "About this demo", icon: "info" },
];

export type Tone = "neutral" | "good" | "warn" | "bad" | "info" | "live";

/* ── The stream ─────────────────────────────────────────── */

export const stream = {
  name: "Thursday studio session",
  state: "Live" as const,
  tone: "live" as Tone,
  started: "19:02",
  uptime: "1h 43m",
  ingest: "rtmp://ingest.streamdemo.local/live",
  bitrate: "5,940 kbps",
  resolution: "1920×1080 @ 60fps",
  codec: "H.264 · AAC 160k",
  dropped: "0.02%",
  latency: "2.4s",
  viewers: 1_284,
  peakViewers: 1_912,
  viewerSeries: [420, 510, 604, 700, 655, 620, 840, 980, 940, 1_120, 1_284, 1_210],
};

export const destinations = [
  {
    name: "YouTube",
    handle: "@demochannel",
    status: "Live",
    tone: "live" as Tone,
    bitrate: "5,940 kbps",
    viewers: 742,
    health: 99.8,
    note: "Primary destination. No reconnects this session.",
  },
  {
    name: "Twitch",
    handle: "/demochannel",
    status: "Live",
    tone: "live" as Tone,
    bitrate: "5,940 kbps",
    viewers: 318,
    health: 99.4,
    note: "Transcode enabled by the platform. Chat bridged to the mod panel.",
  },
  {
    name: "Facebook",
    handle: "Demo Channel",
    status: "Degraded",
    tone: "warn" as Tone,
    bitrate: "3,120 kbps",
    viewers: 186,
    health: 94.1,
    note: "Server-side throttling detected. Bitrate lowered automatically to hold the connection.",
  },
  {
    name: "Custom RTMP",
    handle: "rtmp://edge.example.net/live",
    status: "Live",
    tone: "live" as Tone,
    bitrate: "5,940 kbps",
    viewers: 38,
    health: 100,
    note: "Client's own relay. Ring-fenced so a failure here never affects the public destinations.",
  },
];

/* ── Edge ───────────────────────────────────────────────── */

export const edge = {
  mode: "On demand",
  graceSeconds: 120,
  idleSince: "18:11",
  instances: [
    {
      id: "edge-01",
      region: "Lagos",
      state: "Serving",
      tone: "live" as Tone,
      streams: 4,
      cpu: 38,
      memory: 2_140,
      spunUp: "19:01",
      spunLabel: "Spun up",
      note: "Warm from the previous session. Reused instead of rebuilt.",
    },
    {
      id: "edge-02",
      region: "London",
      state: "Standby",
      tone: "warn" as Tone,
      streams: 0,
      cpu: 3,
      memory: 420,
      spunUp: "18:11",
      spunLabel: "Idle since",
      releasesIn: "84s",
      note: "Held warm during the grace window. Memory is retained so a returning viewer gets an instant stream; the instance is released if idle after 120 seconds.",
    },
    {
      id: "edge-03",
      region: "Frankfurt",
      state: "Released",
      tone: "neutral" as Tone,
      streams: 0,
      cpu: null,
      memory: 0,
      spunUp: "18:11",
      spunLabel: "Released at",
      note: "Released at 18:11 after the grace window expired with no viewers. Spinning up again would cost a cold start, so it stays down.",
    },
  ],
};

/* ── Events ─────────────────────────────────────────────── */

export const events = [
  { time: "19:02:14", kind: "Start", tone: "live" as Tone, text: "Ingest accepted — stream key matched, session opened", who: "manager" },
  { time: "19:02:19", kind: "Fan-out", tone: "info" as Tone, text: "Pushed to 4 destinations in parallel", who: "manager" },
  { time: "19:02:26", kind: "Edge", tone: "info" as Tone, text: "edge-01 spun up on viewer arrival", who: "edge" },
  { time: "19:41:03", kind: "Warn", tone: "warn" as Tone, text: "Facebook throttling — bitrate lowered from 5,940 to 3,120", who: "manager" },
  { time: "19:41:06", kind: "Recover", tone: "good" as Tone, text: "Connection stable at the lower bitrate, no dropped frames", who: "manager" },
  { time: "20:12:44", kind: "Viewer peak", tone: "neutral" as Tone, text: "1,912 concurrent viewers across all destinations", who: "edge" },
  { time: "20:45:02", kind: "Note", tone: "neutral" as Tone, text: "edge-02 held in standby, grace window 120s", who: "edge" },
];

export const footerNote =
  "ServerStream demo — a design concept. The account, channels, destinations and telemetry are fictional.";

/* ── Derived counts ─────────────────────────────────────── */

export const counts = {
  destinations: destinations.length,
  live: destinations.filter((d) => d.status === "Live").length,
  degraded: destinations.filter((d) => d.status === "Degraded").length,
  viewers: destinations.reduce((n, d) => n + d.viewers, 0),
  edgeActive: edge.instances.filter((i) => i.state === "Serving").length,
  edgeStandby: edge.instances.filter((i) => i.state === "Standby").length,
  edgeDown: edge.instances.filter((i) => i.state === "Spun down").length,
  warnings: events.filter((e) => e.tone === "warn").length,
};
