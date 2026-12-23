import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin } from "lucide-react";
import { pages, paths } from "../data/content";
export const links = pages.map((p, i) => (
  <NavLink key={p} to={paths[i]}>
    {p}
  </NavLink>
));
export function Logo() {
  return (
    <Link className="logo" to="/">
      <svg viewBox="0 0 50 60" fill="currentColor">
        <path d="M3 59Q17 30 45 5Q19 32 6 59M11 44Q0 18 32 9Q15 20 11 44M24 30Q28 9 49 2Q43 20 24 30M14 43Q23 26 46 26Q35 40 14 43M10 49Q21 40 40 43Q27 55 10 49" />
      </svg>
      Olive
      <br />
      Branch
    </Link>
  );
}
export function Btn({ to = "/contact", children = "Let’s Talk" }) {
  return (
    <Link className="btn" to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          document.querySelector<HTMLButtonElement>(".menu")?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) set(false);
      }}
    >
      <Logo />
      <nav id="site-nav" aria-label="Main" className={open ? "open" : ""}>
        {links}
      </nav>
      <Btn />
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-controls="site-nav"
        aria-expanded={open}
        onClick={() => {
          set(!open);
          if (!open)
            requestAnimationFrame(() =>
              document.querySelector<HTMLAnchorElement>("nav a")?.focus(),
            );
        }}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
export const info = (
  <>
    <a href="mailto:hello@olivebranch.africa">
      <Mail /> hello@olivebranch.africa
    </a>
    <a href="tel:+251911123456">
      <Phone /> +251 911 123 456
    </a>
    <a href="https://wa.me/251911123456">WhatsApp ↗</a>
    <span>
      <MapPin /> Addis Ababa, Ethiopia
    </span>
  </>
);
export function Footer() {
  return (
    <footer>
      <div>
        <Logo />
        <p>
          <em>
            Rooted in purpose.
            <br />
            Growing through creativity.
          </em>
        </p>
      </div>
      <div>{links}</div>
      <div>{info}</div>
      <div>
        © 2026 Olive Branch<Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
      </div>
    </footer>
  );
}
