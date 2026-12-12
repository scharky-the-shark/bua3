import React from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Arena", to: "/" },
  { label: "BUA", to: "/bua" },
  { label: "Regelwerk", to: "/regelwerk" },
  { label: "Teilnahme", to: "/teilnahmebedingungen" },
  { label: "Datenschutz", to: "/datenschutz" },
  { label: "TOS", to: "/tos" },
  { label: "Impressum", to: "/impressum" },
];

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="site-shell min-h-screen flex flex-col overflow-x-hidden">
      <header className="site-header sticky top-0 z-50">
        <div className="site-header-inner">
          <Link to="/" className="brand-lockup">
            <img src="/bua.webp" alt="Brawl Unity Arena Logo" className="brand-logo" />
            <span className="brand-copy">
              <strong>Brawl Unity Arena 3</strong>
            </span>
          </Link>
          <nav className="site-nav" aria-label="Hauptnavigation">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className={pathname === link.to ? "active" : ""}>{link.label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="site-content flex-1 relative z-10">{children}</div>
    </div>
  );
}
