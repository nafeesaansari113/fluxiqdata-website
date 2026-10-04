import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="wordmark">
              flux<span>IQ</span>
              <small>DATA</small>
            </Link>
            <p>
              Better data. Clearer decisions.
              <br />
              More possibilities.
            </p>
          </div>
          <div>
            <h2>Company</h2>
            <Link to="/about">About us</Link>
            <Link to="/projects">Our work</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h2>Explore</h2>
            <Link to="/services">Our services</Link>
            <Link to="/services#industries">Industry solutions</Link>
            <Link to="/contact?service=Custom%20B2B%20Dataset">
              Request a dataset
            </Link>
          </div>
          <div>
            <h2>Let’s connect</h2>
            <a href="mailto:hello@fluxiqdata.com">hello@fluxiqdata.com</a>
            <p>Global · Remote-first</p>
            <Link to="/contact">Start a conversation →</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} FluxIQ Data. All rights reserved.
          </span>
          <span>Data with direction.</span>
        </div>
      </div>
    </footer>
  );
}
