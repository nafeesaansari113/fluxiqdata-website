import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Database,
  Users,
  Layers,
  Workflow,
  CalendarDays,
  ChartNoAxesCombined,
  Menu,
  X,
  Search,
  Mail,
  Globe,
  FileCheck2,
  ChevronRight,
} from "lucide-react";
import { services, industries, guides, faqs, pageMeta } from "./data/site";
import SEO from "./components/SEO";

const icons = {
  database: Database,
  users: Users,
  layers: Layers,
  workflow: Workflow,
  calendar: CalendarDays,
  chart: ChartNoAxesCombined,
};
const Arrow = () => <ArrowUpRight size={18} aria-hidden="true" />;
function Brand() {
  return (
    <Link className="brand" to="/" aria-label="FluxIQ Data home">
      <img src="/favicon.svg" width="36" height="36" alt="" />
      <span>
        fluxiq<span className="brand-data">data</span>
        <span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
function Button({
  to = "/contact",
  children = "Let’s talk data",
  secondary = false,
}) {
  return (
    <Link className={`button ${secondary ? "button-outline" : ""}`} to={to}>
      {children}
      <Arrow />
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggle = useRef(null);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="header">
      <div className="container nav">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={open ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              toggle.current?.focus();
            }
          }}
        >
          {[
            ["/services", "Services"],
            ["/industries", "Industries"],
            ["/about", "About us"],
            ["/resources", "Resources"],
          ].map(([to, label]) => (
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
          <Button>Discuss a project</Button>
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>
            Clarity in your data.
            <br />
            Momentum in your business.
          </p>
          <a className="text-link" href="mailto:hello@fluxiqdata.com">
            hello@fluxiqdata.com <Arrow />
          </a>
        </div>
        <div>
          <h2>What we do</h2>
          {services.slice(0, 4).map((s) => (
            <Link key={s.slug} to={"/services/" + s.slug}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h2>Explore</h2>
          <Link to="/industries">Industries</Link>
          <Link to="/projects">Example workflows</Link>
          <Link to="/about">Our approach</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Built around your brief</h2>
          <p>
            One-time research.
            <br />
            Recurring data delivery.
            <br />
            Connected workflows.
          </p>
          <span className="availability">
            <i /> Working across time zones
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} FluxIQ Data</span>
        <span>Research carefully. Build thoughtfully.</span>
        <a href="#main">Back to top ↑</a>
      </div>
    </footer>
  );
}
function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function Intro({ label, title, description }) {
  return (
    <section className="page-intro container">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
    </section>
  );
}
function SectionHead({ label, title, description, link }) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && (
        <Link className="text-link" to={link.to}>
          {link.label}
          <Arrow />
        </Link>
      )}
    </div>
  );
}
function ServiceCards({ limit = 6 }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <Link
            className="service-card"
            to={"/services/" + s.slug}
            key={s.slug}
          >
            <div className="card-top">
              <span className="icon-box">
                <Icon size={24} />
              </span>
              <span className="card-number">0{i + 1}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <span className="card-link">
              Explore service <Arrow />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
function DataVisual() {
  return (
    <div
      className="data-visual"
      aria-label="Illustration of a data workflow, from sources to structured delivery"
    >
      <div className="visual-heading">
        <span>
          <i /> THE DATA, CONNECTED.
        </span>
        <span>01 — 04</span>
      </div>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="source-chip chip-one">
        <Globe size={18} /> Public sources
      </div>
      <div className="source-chip chip-two">
        <Layers size={18} /> Your CRM
      </div>
      <div className="visual-core">
        <img src="/favicon.svg" width="70" height="70" alt="" />
        <strong>
          From scattered.
          <br />
          To structured.
        </strong>
      </div>
      <div className="data-output">
        <div className="output-head">
          <span>
            <Database size={17} /> Your next dataset
          </span>
          <span className="tiny-pill">ILLUSTRATIVE</span>
        </div>
        <div className="data-row">
          <span>Company</span>
          <span>Source</span>
          <span>Status</span>
        </div>
        {[
          ["Northline Co.", "Website", "Reviewed"],
          ["Atlas Studio", "Directory", "Reviewed"],
          ["Fieldwork Inc.", "Research", "Check needed"],
        ].map(([a, b, c]) => (
          <div className="data-row" key={a}>
            <span>{a}</span>
            <span>{b}</span>
            <span
              className={c === "Reviewed" ? "status-good" : "status-review"}
            >
              {c}
            </span>
          </div>
        ))}
        <div className="output-foot">
          <span>Source → Validate → Enrich → Deliver</span>
          <ArrowRight size={16} />
        </div>
      </div>
      <div className="floating-check">
        <FileCheck2 size={20} />
        <span>
          Quality checks.
          <br />
          <strong>At every handoff.</strong>
        </span>
      </div>
    </div>
  );
}
function Process() {
  return (
    <section className="section container">
      <SectionHead
        label="A CLEAR WAY FORWARD"
        title="From your brief to your next move."
        description="Small enough to stay flexible. Structured enough to scale."
      />
      <div className="process-grid">
        {[
          [
            "Define",
            "We agree on your sources, fields, criteria and what a useful result looks like.",
          ],
          [
            "Prove",
            "Review a sample, resolve the edge cases and refine the acceptance criteria.",
          ],
          [
            "Build",
            "We collect, enrich and validate, with exceptions clearly documented.",
          ],
          [
            "Deliver",
            "Get a usable dataset or workflow, with the context your team needs.",
          ],
        ].map(([title, copy], i) => (
          <div className="process-step" key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
function CTA() {
  return (
    <section className="container cta-wrap">
      <div className="cta">
        <div>
          <Eyebrow>LET’S MAKE IT USEFUL</Eyebrow>
          <h2>
            Your next project
            <br />
            starts with better data.
          </h2>
          <p>
            Bring us your brief, your spreadsheet, or the task you wish took
            less time.
          </p>
        </div>
        <Button>Tell us what you need</Button>
        <div className="cta-decoration" aria-hidden="true">
          ↗
        </div>
      </div>
    </section>
  );
}
function FAQ({ items = faqs }) {
  return (
    <div className="faq-list">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function GuideCards() {
  return (
    <div className="guide-grid">
      {guides.map((g, i) => (
        <Link className="guide-card" key={g.slug} to={"/resources/" + g.slug}>
          <div className={"guide-art art-" + i} aria-hidden="true">
            {i === 0 ? <FileCheck2 /> : i === 1 ? <Database /> : <Layers />}
            <span>FIELD NOTES / 0{i + 1}</span>
          </div>
          <span className="eyebrow">{g.category}</span>
          <h3>{g.title}</h3>
          <p>{g.description}</p>
          <span className="text-link">
            Read the guide <Arrow />
          </span>
        </Link>
      ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <Eyebrow>YOUR DATA & AUTOMATION PARTNER</Eyebrow>
          <h1>
            Better data.
            <br />
            Less busywork.
            <br />
            <em>More possibility.</em>
          </h1>
          <p>
            Web scraping, B2B research and automation that turn scattered
            information into your next business advantage.
          </p>
          <div className="button-row">
            <Button>Discuss your project</Button>
            <Button to="/services" secondary>
              Explore our services
            </Button>
          </div>
          <div className="hero-note">
            <span>
              <Check size={15} /> Custom to your brief
            </span>
            <span>
              <Check size={15} /> Built for real workflows
            </span>
          </div>
        </div>
        <DataVisual />
      </section>
      <section className="tool-strip">
        <div className="container">
          <span>
            WORKING WITH
            <br />
            <strong>THE TOOLS YOU USE</strong>
          </span>
          <div className="tool-names">
            <span>
              n8n<span className="tool-accent"> ⠿</span>
            </span>
            <span>Clay</span>
            <span>HubSpot</span>
            <span>
              Python<span className="tool-accent">_</span>
            </span>
            <span>Google Sheets</span>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHead
          label="WHAT WE DO"
          title={
            <>
              Good data is a starting point.
              <br />
              We help you put it to work.
            </>
          }
          description="A focused set of services, shaped around the way your business works."
          link={{ to: "/services", label: "All services" }}
        />
        <ServiceCards />
      </section>
      <section className="quality-section">
        <div className="container quality-grid">
          <div className="quality-board">
            <div className="board-label">
              <span>THE FLUXIQ APPROACH</span>
              <FileCheck2 size={20} />
            </div>
            <h3>
              Useful data has
              <br />a clear paper trail.
            </h3>
            {[
              ["01", "Clear acceptance criteria"],
              ["02", "Sources you can check"],
              ["03", "Uncertainty, labelled"],
              ["04", "Delivery you can use"],
            ].map(([n, t]) => (
              <div className="board-row" key={n}>
                <span>{n}</span>
                <strong>{t}</strong>
                <Check size={18} />
              </div>
            ))}
            <p>No mystery fields. No silent assumptions.</p>
          </div>
          <div className="quality-copy">
            <Eyebrow>BUILT ON CLARITY</Eyebrow>
            <h2>
              More than a file.
              <br />A foundation
              <br />
              you can work with.
            </h2>
            <p>
              A long list of records is only useful when it fits your criteria.
              We make the research process visible, from the first sample to the
              final handoff.
            </p>
            <ul className="check-list">
              <li>
                <Check />
                Sample-first scoping and clear deliverables
              </li>
              <li>
                <Check />
                Source evidence and verification notes
              </li>
              <li>
                <Check />
                Human review where context matters
              </li>
            </ul>
            <Link className="text-link" to="/about">
              Get to know our approach <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <Process />
      <section className="industry-band">
        <div className="container">
          <SectionHead
            label="MADE FOR YOUR MARKET"
            title="Different industries. One thoughtful approach."
            link={{ to: "/industries", label: "Explore industries" }}
          />
          <div className="industry-pills">
            {industries.slice(0, 6).map((i) => (
              <Link key={i.slug} to={"/services/" + i.slug}>
                {i.title}
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHead
          label="FIELD NOTES"
          title="A little clarity goes a long way."
          link={{ to: "/resources", label: "All resources" }}
        />
        <GuideCards />
      </section>
      <section className="section container faq-section">
        <div>
          <Eyebrow>BEFORE WE BEGIN</Eyebrow>
          <h2>
            Good questions.
            <br />
            Straight answers.
          </h2>
          <p>Have something more specific in mind?</p>
          <Link className="text-link" to="/contact">
            Let’s talk it through <Arrow />
          </Link>
        </div>
        <FAQ />
      </section>
      <CTA />
    </>
  );
}
function Services() {
  return (
    <>
      <Intro
        label="OUR SERVICES"
        title={
          <>
            From raw information
            <br />
            to ready-to-use data.
          </>
        }
        description="Research, extraction, enrichment and automation. Choose the support you need, or connect the pieces into one workflow."
      />
      <section className="container section compact-top">
        <ServiceCards />
      </section>
      <Process />
      <section className="container section faq-section">
        <div>
          <Eyebrow>PROJECT ESSENTIALS</Eyebrow>
          <h2>
            A clear scope.
            <br />A useful result.
          </h2>
        </div>
        <FAQ />
      </section>
      <CTA />
    </>
  );
}
function Detail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  const industry = industries.find((s) => s.slug === slug);
  if (!service && !industry) return <NotFound />;
  const title = service?.title || industry.headline;
  return (
    <>
      <section className="container detail-intro">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={service ? "/services" : "/industries"}>
            {service ? "Services" : "Industries"}
          </Link>
          <ChevronRight size={14} />
          <span>{service?.title || industry.title}</span>
        </nav>
        <Eyebrow>
          {service ? "BUILT AROUND YOUR BRIEF" : industry.title}
        </Eyebrow>
        <h1>{title}</h1>
        <p className="lead">{service?.intro || industry.summary}</p>
        <Button
          to={
            "/contact?service=" +
            encodeURIComponent(service?.title || industry.title)
          }
        >
          Discuss this project
        </Button>
      </section>
      <section className="container section detail-grid">
        <article>
          <h2>
            {service ? "What you receive" : "Research shaped for your team"}
          </h2>
          <ul className="deliverables">
            {(service?.deliverables || industry.needs).map((d) => (
              <li key={d}>
                <Check size={19} />
                {d}
              </li>
            ))}
          </ul>
          <h2>Where it helps</h2>
          <div className="use-cases">
            {(service?.uses || industry.useCases).map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          {industry && (
            <>
              <h2>Example research briefs</h2>
              <ul className="plain-list">
                {industry.datasets.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p>
                These are possible research scopes, not a catalogue of pre-built
                datasets. Availability and field coverage are assessed against
                your brief.
              </p>
            </>
          )}
          <h2>Quality, with context</h2>
          <p>
            {service?.note ||
              "We agree on source availability, field definitions and acceptance criteria before collection. Unavailable information and uncertain matches are flagged for review, with evidence links where available."}
          </p>
          <FAQ
            items={
              service
                ? [service.faq]
                : [
                    [
                      "How do we start?",
                      "Share your target market, fields, exclusions and preferred output. We review the sources and agree on a sample before a larger research batch.",
                    ],
                  ]
            }
          />
        </article>
        <aside className="brief-card">
          <Eyebrow>A GOOD PLACE TO START</Eyebrow>
          <h2>What’s in your brief?</h2>
          <p>
            {service?.inputs ||
              "Share your target geography, company criteria, required fields, source preferences and desired number of records."}
          </p>
          <div className="brief-divider" />
          <strong>Delivery, your way</strong>
          <p>
            CSV · Excel · Google Sheets · JSON
            <br />
            Integrations scoped to your workflow.
          </p>
          <Button
            to={
              "/contact?service=" +
              encodeURIComponent(service?.title || industry.title)
            }
          >
            Request a proposal
          </Button>
        </aside>
      </section>
      <section className="container section">
        <SectionHead
          label="CONNECT THE PIECES"
          title="Build a more complete workflow."
        />
        <ServiceCards limit={3} />
      </section>
      <CTA />
    </>
  );
}
function Industries() {
  const [query, setQuery] = useState("");
  const shown = industries.filter((x) =>
    (x.title + " " + x.summary).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <Intro
        label="INDUSTRIES"
        title="Your market has its own details. We pay attention."
        description="Company research and structured data tailored to the signals, people and organizations that matter to your team."
      />
      <section className="container section compact-top">
        <label className="search-field">
          <Search size={20} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find your industry"
            aria-label="Search industries"
          />
        </label>
        <p className="result-count" aria-live="polite">
          {shown.length} industries
        </p>
        <div className="industry-grid">
          {shown.map((i) => (
            <Link key={i.slug} to={"/services/" + i.slug}>
              <span className="eyebrow">{i.category}</span>
              <h2>{i.title}</h2>
              <p>{i.summary}</p>
              <span className="text-link">
                Explore the possibilities <Arrow />
              </span>
            </Link>
          ))}
        </div>
        {!shown.length && (
          <div className="empty-state">
            <h2>No exact match?</h2>
            <p>We can scope a custom research brief for your market.</p>
            <Button>Tell us about your industry</Button>
          </div>
        )}
      </section>
      <CTA />
    </>
  );
}
function About() {
  return (
    <>
      <Intro
        label="ABOUT FLUXIQ DATA"
        title={
          <>
            Careful research.
            <br />
            Practical systems.
            <br />
            <em>Useful outcomes.</em>
          </>
        }
        description="FluxIQ Data is a data research and automation partner for teams that need clearer information and fewer repetitive tasks."
      />
      <section className="container section about-grid">
        <div>
          <Eyebrow>HOW WE THINK</Eyebrow>
          <h2>
            Better inputs.
            <br />
            Better next steps.
          </h2>
        </div>
        <div className="prose">
          <p>
            Business data rarely arrives in the shape you need. It lives across
            websites, directories, spreadsheets and disconnected tools. Turning
            it into something useful takes both technical work and careful
            judgment.
          </p>
          <p>
            We bring those pieces together: custom extraction, focused research,
            data quality checks and practical automation. The goal is a result
            your team can inspect, understand and put to work.
          </p>
          <p>
            Every engagement begins with the brief. We define what belongs in
            the dataset, what does not, and how uncertain information should be
            handled. A sample makes those decisions concrete before the work
            scales.
          </p>
        </div>
      </section>
      <section className="container section">
        <SectionHead
          label="OUR WORKING PRINCIPLES"
          title="Clarity is part of the deliverable."
        />
        <div className="principles">
          {[
            [
              "Evidence over assumptions",
              "Important findings should have a traceable source. Uncertain or unavailable fields stay visibly uncertain.",
            ],
            [
              "Fit before volume",
              "We prioritize your inclusion and exclusion criteria, then establish what volume the sources can support.",
            ],
            [
              "A handoff that makes sense",
              "Field definitions, status labels and clear delivery formats help your team use the output without guesswork.",
            ],
          ].map(([a, b]) => (
            <div key={a}>
              <FileCheck2 />
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>
      <Process />
      <CTA />
    </>
  );
}
function Projects() {
  return (
    <>
      <Intro
        label="EXAMPLE WORKFLOWS"
        title="What better data can look like in practice."
        description="Illustrative project scopes showing how a brief becomes a usable deliverable. These are examples, not claims of client results."
      />
      <section className="container section compact-top">
        {[
          [
            "A focused prospect list",
            "B2B LEAD RESEARCH",
            "Identify companies that match a precise market and research the people responsible for a relevant buying decision.",
            "Agree on geography, size, roles and exclusions. Review a sample, research each record and keep evidence alongside qualification decisions.",
            "A company and contact file with source links, verification statuses and exception notes.",
            "b2b-lead-generation",
          ],
          [
            "A catalogue that stays structured",
            "WEB SCRAPING",
            "Collect product information from agreed sources for comparison, cataloguing or recurring monitoring.",
            "Define identifiers, units and categories. Test extraction across page types, validate missing fields and plan refresh handling.",
            "A structured product dataset with collection dates, source URLs and documented coverage.",
            "web-scraping",
          ],
          [
            "A cleaner CRM import",
            "CRM ENRICHMENT",
            "Prepare inconsistent company records for a controlled cleanup or migration.",
            "Preserve original IDs, standardize fields and compare matching signals. Separate review candidates from confident matches.",
            "An import-ready file and a review log showing proposed changes and unresolved records.",
            "crm-data-enrichment",
          ],
        ].map(([title, tag, brief, process, output, slug], i) => (
          <article className="example-project" key={slug}>
            <div className="example-number">
              0{i + 1}
              <span>EXAMPLE SCOPE</span>
            </div>
            <div>
              <Eyebrow>{tag}</Eyebrow>
              <h2>{title}</h2>
              <p>{brief}</p>
              <div className="example-columns">
                <div>
                  <h3>The process</h3>
                  <p>{process}</p>
                </div>
                <div>
                  <h3>The deliverable</h3>
                  <p>{output}</p>
                </div>
              </div>
              <Link className="text-link" to={"/services/" + slug}>
                Explore this service <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
function Resources() {
  return (
    <>
      <Intro
        label="FIELD NOTES"
        title="Make your next data project a better one."
        description="Practical checklists and guides for clearer briefs, stronger data quality and more useful workflows."
      />
      <section className="container section compact-top">
        <GuideCards />
      </section>
      <CTA />
    </>
  );
}
function Article() {
  const { slug } = useParams();
  const g = guides.find((x) => x.slug === slug);
  if (!g) return <NotFound />;
  return (
    <>
      <article className="container article">
        <Link className="text-link" to="/resources">
          ← All resources
        </Link>
        <Eyebrow>{g.category}</Eyebrow>
        <h1>{g.title}</h1>
        <p className="lead">{g.description}</p>
        <p className="byline">FluxIQ Data · Practical guide</p>
        <div className="article-body">
          {g.sections.map(([h, p], i) => (
            <section key={h}>
              <h2>
                <span>0{i + 1}</span>
                {h}
              </h2>
              <p>{p}</p>
            </section>
          ))}
        </div>
        <div className="article-end">
          <h2>Have a project in mind?</h2>
          <p>
            Use these points in your brief and tell us where you need support.
          </p>
          <Button>Discuss your requirements</Button>
        </div>
      </article>
    </>
  );
}
function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
    company_website: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const notice = useRef(null);
  useEffect(() => {
    const service = params.get("service");
    const dataset = params.get("dataset");
    if (service || dataset)
      setForm((current) => ({
        ...current,
        service: service || current.service,
        message: dataset
          ? `I’m interested in ${dataset} data.`
          : current.message,
      }));
  }, [params]);
  useEffect(() => {
    if (status === "sent" || status === "error") notice.current?.focus();
  }, [status]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true)
        throw new Error(
          data.error ||
            "Your message could not be confirmed. Please try again or email us directly.",
        );
      setStatus("sent");
    } catch (err) {
      setError(
        err.name === "AbortError"
          ? "The request timed out. Please try again or email us directly."
          : err.message || "Connection error. Please email us directly.",
      );
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  }
  const options = [
    ...new Set(
      [
        ...services.map((x) => x.title),
        ...industries.map((x) => x.title),
        form.service,
      ].filter(Boolean),
    ),
  ];
  return (
    <>
      <Intro
        label="LET’S TALK DATA"
        title={
          <>
            What would you like
            <br />
            to make possible?
          </>
        }
        description="Tell us what you need, where the data lives and how you plan to use it. We’ll take it from there."
      />
      <section className="container section contact-layout compact-top">
        <aside>
          <h2>
            A useful conversation
            <br />
            starts with your brief.
          </h2>
          <p>
            Include your target market, sources, required fields, volume and
            timeline. An existing sample or field list is a great starting
            point.
          </p>
          <a className="contact-email" href="mailto:hello@fluxiqdata.com">
            <Mail size={20} />
            hello@fluxiqdata.com
          </a>
          <div className="contact-next">
            <Eyebrow>WHAT HAPPENS NEXT</Eyebrow>
            <ol>
              <li>We review your requirements.</li>
              <li>We clarify sources, scope and feasibility.</li>
              <li>You receive proposed deliverables and next steps.</li>
            </ol>
          </div>
        </aside>
        <div className="contact-form-card">
          {status === "sent" ? (
            <div
              ref={notice}
              tabIndex={-1}
              className="success-state"
              role="status"
            >
              <span className="icon-box">
                <Check />
              </span>
              <h2>Your message is on its way.</h2>
              <p>Thanks for sharing your brief. We’ll reply to {form.email}.</p>
              <button
                className="button"
                onClick={() => {
                  setForm({ ...form, message: "" });
                  setStatus("idle");
                }}
              >
                Send another message <Arrow />
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2>Tell us about your project</h2>
              <div className="form-grid">
                <label>
                  Your name <span>*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    maxLength={120}
                    required
                    value={form.name}
                    onChange={change}
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Email address <span>*</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={180}
                    required
                    value={form.email}
                    onChange={change}
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  Company
                  <input
                    name="company"
                    autoComplete="organization"
                    maxLength={180}
                    value={form.company}
                    onChange={change}
                    placeholder="Company name"
                  />
                </label>
                <label>
                  What do you need?
                  <select name="service" value={form.service} onChange={change}>
                    <option value="">Select a service</option>
                    {options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                    <option>Help me decide</option>
                  </select>
                </label>
                <label className="full-width">
                  Your project brief <span>*</span>
                  <textarea
                    name="message"
                    rows={6}
                    maxLength={4000}
                    required
                    value={form.message}
                    onChange={change}
                    placeholder="What data or workflow do you need? Include your sources, fields, volume and timeline if known."
                  />
                </label>
              </div>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Leave this field empty
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    name="company_website"
                    value={form.company_website}
                    onChange={change}
                  />
                </label>
              </div>
              <p className="form-note">
                Your details will be used to respond to this enquiry. Please
                don’t include passwords or sensitive datasets.
              </p>
              {status === "error" && (
                <div
                  ref={notice}
                  tabIndex={-1}
                  className="form-error"
                  role="alert"
                >
                  {error}{" "}
                  <a href="mailto:hello@fluxiqdata.com">Email us instead</a>.
                </div>
              )}
              <button
                className="button"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? "Sending your brief…"
                  : "Send project brief"}
                <Arrow />
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="container not-found">
      <Eyebrow>404 / A SMALL DETOUR</Eyebrow>
      <h1>This page isn’t here.</h1>
      <p>Let’s get you back to something useful.</p>
      <Button to="/">Back to home</Button>
    </section>
  );
}
export default function App() {
  const location = useLocation();
  const meta = pageMeta(location.pathname);
  useEffect(() => {
    if (location.hash) {
      document
        .getElementById(decodeURIComponent(location.hash.slice(1)))
        ?.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return (
    <>
      <SEO {...meta} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Detail />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Article />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
