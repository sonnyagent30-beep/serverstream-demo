import type { Tone } from "@/data/demo";

export function Badge({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function Meter({
  value,
  tone = "info",
}: {
  value: number;
  tone?: "info" | "live" | "warn" | "bad";
}) {
  return (
    <div
      className={`meter ${tone === "info" ? "" : tone}`}
      role="img"
      aria-label={`${value}%`}
    >
      <i style={{ width: `${value}%` }} />
    </div>
  );
}

export function Spark({ series }: { series: number[] }) {
  const max = Math.max(...series);
  return (
    <div className="spark" role="img" aria-label="Viewer trend over the last twelve intervals">
      {series.map((v, i) => (
        <i
          key={i}
          className={i === series.length - 1 ? "now" : ""}
          style={{ height: `${Math.max(6, Math.round((v / max) * 100))}%` }}
        />
      ))}
    </div>
  );
}

export function PageHead({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <div className="page-head">
      <div className="page-kicker">{kicker}</div>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  pad = true,
  className = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  pad?: boolean;
  className?: string;
}) {
  return (
    <section className={`card${className ? ` ${className}` : ""}`}>
      {title && (
        <div className="card-head">
          <div className="card-title">{title}</div>
          {action}
        </div>
      )}
      <div className={pad ? "card-body" : ""}>{children}</div>
    </section>
  );
}
