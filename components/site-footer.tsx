import Link from "next/link";
import { navLinks, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Aashri</p>
          <h2 className="section-title" style={{ marginTop: "0.5rem", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
            Pure veg dining & banquet
          </h2>
        </div>

        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem" }}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="muted" style={{ fontSize: "0.82rem", letterSpacing: "0.04em" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="muted" style={{ fontSize: "0.88rem" }}>{site.address}</p>
          <p className="muted" style={{ fontSize: "0.88rem", marginTop: "0.35rem" }}>{site.phone}</p>
        </div>
      </div>

      <div className="container" style={{ marginTop: "2rem" }}>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  );
}
