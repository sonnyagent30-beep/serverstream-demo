"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, counts, nav, footerNote } from "@/data/demo";
import { NavIcon } from "./Icons";

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const current = pathname.replace(/\/$/, "") || "/";

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span />
          </div>
          <div>
            <div className="brand-name">
              Server<em>Stream</em>
            </div>
            <div className="brand-sub">Control room</div>
          </div>
        </div>

        <div className="nav-label">Workspace</div>
        <nav>
          {nav.slice(0, 5).map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                <NavIcon name={item.icon} className="nav-icon" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-label" style={{ marginTop: 16 }}>
          Demo
        </div>
        {nav.slice(5).map((item) => {
          const active = current === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <NavIcon name={item.icon} className="nav-icon" />
              {item.label}
            </Link>
          );
        })}

        <div className="sidebar-foot">
          <strong>{brand.account}</strong>
          <br />
          {brand.accountMeta}
          <br />
          <span style={{ color: "#4b5566" }}>
            {counts.live} of {counts.destinations} destinations live
          </span>
        </div>
      </aside>

      <div className="main">
        <div className="prototype-strip">
          <b>Prototype</b>
          <span>
            Front-end concept of the control room. No live feed, no real telemetry, no credentials.
            Every number on every screen is invented.
          </span>
        </div>

        <div className="topbar">
          <div className="account">
            <div className="account-mark">DC</div>
            <div>
              <div className="account-name">{brand.account}</div>
              <div className="account-meta">{brand.accountMeta}</div>
            </div>
          </div>

          <div className="topbar-right">
            <span className="chip">
              <span className="live-dot" />
              Live now
            </span>
            <span className="chip">{counts.live} of {counts.destinations} live</span>
          </div>
        </div>

        <div className="content">{children}</div>

        <div className="page-foot">{footerNote}</div>
      </div>
    </div>
  );
}
