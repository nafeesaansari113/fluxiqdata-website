import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [
  ["Services", "/services"],
  ["Data Solutions", "/services#industries"],
  ["Our Work", "/projects"],
  ["About", "/about"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header
      className={`editorial-nav ${pathname === "/" && !scrolled && !open ? "over-hero" : ""}`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <nav
        className="editorial-container nav-inner"
        aria-label="Main navigation"
      >
        <Link to="/" className="wordmark" aria-label="FluxIQ Data home">
          flux<span>IQ</span>
          <small>DATA</small>
        </Link>
        <div className="desktop-navigation">
          {links.map(([label, to]) => (
            <Link key={label} to={to}>
              {label}
            </Link>
          ))}
          <Link className="nav-contact" to="/contact">
            Let’s talk <ArrowUpRight size={17} />
          </Link>
        </div>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="mobile-navigation">
          {[...links, ["Contact", "/contact"]].map(([label, to]) => (
            <Link key={label} to={to}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
