import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Database,
  Workflow,
  ScanSearch,
  Check,
  ArrowUpRight,
} from "lucide-react";
import SEO from "../components/SEO";
import { services } from "../data/services";

const solutions = [
  [
    "Lead generation",
    "Find your next opportunity",
    "case-pipeline.jpg",
    "Lead Generation Data",
  ],
  [
    "Data collection",
    "Turn the web into intelligence",
    "hero-office.jpg",
    "Custom B2B Dataset",
  ],
  [
    "Automation",
    "Make busywork history",
    "case-automation.jpg",
    "Custom Automation",
  ],
  [
    "E-commerce",
    "See the bigger market picture",
    "case-ecommerce.jpg",
    "E-commerce Data",
  ],
  [
    "Data enrichment",
    "Give your CRM a fresh start",
    "case-pipeline.jpg",
    "CRM Data Enrichment",
  ],
];
const benefits = [
  [
    ScanSearch,
    "Built around your brief",
    "Your market, your criteria, your required fields. Every project starts with the data you actually need.",
    "/services",
  ],
  [
    Database,
    "Ready for real work",
    "Structured, cleaned and checked datasets that fit into your spreadsheets, CRM and existing tools.",
    "/services#industries",
  ],
  [
    Workflow,
    "Less manual. More possible.",
    "Connect collection, enrichment and delivery in repeatable workflows that keep your team moving.",
    "/contact",
  ],
];
const contact = (service) => `/contact?service=${encodeURIComponent(service)}`;
function TextLink({ to, children }) {
  return (
    <Link className="editorial-link" to={to}>
      {children}
      <ArrowRight size={22} aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  const [service, setService] = useState("Custom B2B Dataset");
  const [market, setMarket] = useState("");
  const navigate = useNavigate();
  function startProject(event) {
    event.preventDefault();
    const params = new URLSearchParams({ service });
    if (market.trim()) params.set("market", market.trim());
    navigate(`/contact?${params}`);
  }
  return (
    <div className="editorial-home">
      <SEO
        title="FluxIQ Data — Discover what better data can do"
        description="Custom business datasets, web scraping and workflow automation. Turn scattered information into your next opportunity with FluxIQ Data."
        path="/"
      />
      <section className="editorial-hero">
        <img
          className="hero-photo"
          src="/hero-office.jpg"
          alt=""
          fetchPriority="high"
        />
        <div className="editorial-container hero-content">
          <p className="editorial-kicker">DATA. INTELLIGENCE. POSSIBILITY.</p>
          <h1>
            Discover what
            <br />
            better data can do.
          </h1>
          <p className="hero-description">
            Your next opportunity is out there. We help you find it with custom
            business data, precise research and automation that puts it all to
            work.
          </p>
          <form className="project-finder" onSubmit={startProject}>
            <label>
              <span className="finder-dot" aria-hidden="true" />
              <span className="sr-only">What do you need?</span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option>Custom B2B Dataset</option>
                <option>Lead Generation Data</option>
                <option>CRM Data Enrichment</option>
                <option>Custom Automation</option>
                <option>Exhibitor / Event Data</option>
              </select>
            </label>
            <label>
              <span className="finder-dot" aria-hidden="true" />
              <span className="sr-only">Target industry or market</span>
              <input
                value={market}
                onChange={(e) => setMarket(e.target.value)}
                placeholder="Your industry or target market"
              />
            </label>
            <button className="editorial-button" type="submit">
              LET’S EXPLORE <ArrowRight size={19} />
            </button>
          </form>
        </div>
      </section>
      <section
        className="editorial-container benefits-panel"
        aria-labelledby="benefits-title"
      >
        <p className="editorial-kicker blue">THE FLUXIQ ADVANTAGE</p>
        <h2 id="benefits-title">A better starting point for your business.</h2>
        <div className="benefits-grid">
          {benefits.map(([Icon, title, body, to]) => (
            <article key={title}>
              <Icon
                className="benefit-icon"
                size={38}
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h3>{title}</h3>
              <p>{body}</p>
              <TextLink to={to}>LEARN MORE</TextLink>
            </article>
          ))}
        </div>
      </section>
      <section
        className="editorial-container editorial-section"
        aria-labelledby="solutions-title"
      >
        <div className="editorial-section-heading">
          <h2 id="solutions-title">Find your next opportunity</h2>
          <TextLink to="/services">VIEW ALL SOLUTIONS</TextLink>
        </div>
        <div className="solution-mosaic">
          {solutions.map(([category, title, img, serviceName], i) => (
            <Link
              to={contact(serviceName)}
              className={`mosaic-tile tile-${i}`}
              key={category}
            >
              <img src={`/${img}`} alt="" loading="lazy" />
              <div>
                <span>{category}</span>
                <h3>{title}</h3>
              </div>
              <ArrowUpRight
                className="tile-arrow"
                size={26}
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
      <section
        className="editorial-container feature-stories"
        aria-label="How we help"
      >
        <article className="feature-story">
          <img
            src="/case-pipeline.jpg"
            loading="lazy"
            alt="Business research and data analysis workspace"
          />
          <div>
            <p className="editorial-kicker blue">RESEARCH WITH DIRECTION</p>
            <h2>
              The right people.
              <br />
              The right opportunities.
            </h2>
            <p>
              Go beyond a list of names. Build a focused prospect dataset around
              your ideal customers, with decision-maker research, company
              context and contact verification.
            </p>
            <TextLink to={contact("Lead Generation Data")}>
              EXPLORE LEAD GENERATION
            </TextLink>
          </div>
        </article>
        <article className="feature-story reverse">
          <img
            src="/case-automation.jpg"
            loading="lazy"
            alt="Technology supporting connected business workflows"
          />
          <div>
            <p className="editorial-kicker blue">FROM INFORMATION TO ACTION</p>
            <h2>
              Let your workflow
              <br />
              do the heavy lifting.
            </h2>
            <p>
              Bring your apps, data sources and day-to-day processes together.
              From scheduled collection to CRM updates, we build automations
              around the way your business works.
            </p>
            <TextLink to={contact("Custom Automation")}>
              EXPLORE AUTOMATION
            </TextLink>
          </div>
        </article>
      </section>
      <section
        className="editorial-container editorial-section"
        aria-labelledby="services-title"
      >
        <div className="editorial-section-heading">
          <h2 id="services-title">Expertise to take you further</h2>
          <TextLink to="/services">ALL SERVICES</TextLink>
        </div>
        <div className="expertise-grid">
          {services.slice(0, 6).map(({ icon: Icon, title, description }, i) => (
            <article className="expertise-card" key={title}>
              <div className="expertise-image">
                <img
                  src={`/${["case-automation.jpg", "hero-office.jpg", "case-ecommerce.jpg", "case-pipeline.jpg", "case-automation.jpg", "case-ecommerce.jpg"][i]}`}
                  alt=""
                  loading="lazy"
                />
                <div>
                  <h3>{title}</h3>
                  <Icon size={22} aria-hidden="true" />
                </div>
              </div>
              <p>{description}</p>
              <Link className="editorial-button small" to={contact(title)}>
                EXPLORE <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="process-band">
        <div className="editorial-container">
          <div>
            <p className="editorial-kicker blue">A CLEAR PATH FORWARD</p>
            <h2>
              From your brief to
              <br />
              business-ready data.
            </h2>
          </div>
          <ol>
            {[
              ["Define", "Tell us your audience, sources and required fields."],
              ["Review", "Check a sample and agree on the delivery scope."],
              ["Deliver", "Receive structured data in the format you need."],
            ].map(([title, body], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="editorial-cta">
        <div className="editorial-container">
          <p className="editorial-kicker">YOUR NEXT CHAPTER STARTS HERE</p>
          <h2>
            What will you build
            <br />
            with better data?
          </h2>
          <p>Bring us your challenge. Let’s find a way forward.</p>
          <Link className="editorial-button" to="/contact">
            LET’S TALK <ArrowRight size={20} />
          </Link>
          <span className="cta-note">
            <Check size={15} /> A conversation built around your needs
          </span>
        </div>
      </section>
    </div>
  );
}
