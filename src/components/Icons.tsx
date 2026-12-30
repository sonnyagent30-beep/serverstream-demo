type P = { className?: string };

const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function GridIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export function BroadcastIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="2" />
      <path d="M7.5 7.5a6.4 6.4 0 0 0 0 9" />
      <path d="M16.5 16.5a6.4 6.4 0 0 0 0-9" />
      <path d="M4.5 4.5a10.6 10.6 0 0 0 0 15" />
      <path d="M19.5 19.5a10.6 10.6 0 0 0 0-15" />
    </svg>
  );
}

export function ShareIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="18" cy="5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="19" r="2.6" />
      <path d="m8.4 10.8 7.2-4.2" />
      <path d="m8.4 13.2 7.2 4.2" />
    </svg>
  );
}

export function ServerIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <rect x="3" y="4" width="18" height="7" rx="1.6" />
      <rect x="3" y="13" width="18" height="7" rx="1.6" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  );
}

export function ListIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <path d="M8 6h13M8 12h13M8 18h13" />
      <path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
    </svg>
  );
}

export function InfoIcon(p: P) {
  return (
    <svg {...base} className={p.className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

const map: Record<string, (p: P) => React.ReactElement> = {
  grid: GridIcon,
  broadcast: BroadcastIcon,
  share: ShareIcon,
  server: ServerIcon,
  list: ListIcon,
  info: InfoIcon,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = map[name] ?? GridIcon;
  return <Cmp className={className} />;
}
