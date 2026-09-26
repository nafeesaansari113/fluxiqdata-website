import { industryServices } from "./industryServices";
export const SITE = "https://fluxiqdata.com";
export const services = [
  {
    slug: "web-scraping",
    title: "Web scraping & data extraction",
    short: "Turn the web into structured data.",
    icon: "database",
    description:
      "Custom web scraping services that turn public websites, directories and product pages into clean, structured datasets for your business.",
    intro:
      "Get the information you need without spending your week copying it. We scope the sources, build the extraction workflow and deliver data in a format your team can actually use.",
    deliverables: [
      "A source and field specification agreed before collection",
      "Structured CSV, Excel, JSON or database-ready records",
      "Source URLs, collection dates and a clear exceptions report",
      "Optional scheduled refreshes with monitoring and handover",
    ],
    uses: [
      "Product catalogues and price tracking",
      "Business directories and location data",
      "Public company and industry research",
    ],
    inputs:
      "Share a few source URLs, the fields you need, approximate volume and how often the data should refresh.",
    note: "Source accessibility and permitted use are reviewed during scoping. We flag unavailable fields rather than inventing values.",
    faq: [
      "Can you scrape a website on a recurring schedule?",
      "Yes. Refresh frequency, source changes, duplicate handling and failure alerts are defined in the project scope. A sample run helps establish what is feasible.",
    ],
  },
  {
    slug: "b2b-lead-generation",
    title: "B2B lead research",
    short: "Reach the right companies and people.",
    icon: "users",
    description:
      "Custom B2B lead research and prospect list building, with ICP filters, decision-maker research, source evidence and email verification status.",
    intro:
      "A useful prospect list starts with a precise definition of your buyer. We research companies against your criteria, identify relevant decision makers and document what has been verified.",
    deliverables: [
      "Company profiles matched to your geography, industry and size filters",
      "Decision-maker names, roles and business contact information where available",
      "Email verification status and verification date",
      "Source links, exclusions and notes for uncertain records",
    ],
    uses: [
      "Agency campaign research",
      "Account-based prospecting",
      "Niche and regional market expansion",
    ],
    inputs:
      "Send your ideal customer profile, target roles, exclusions, geography and the number of records you need.",
    note: "Verification describes the result at the time of checking. Catch-all and unknown emails are labelled separately; verification is not a guarantee of delivery.",
    faq: [
      "Can you research a very specific niche?",
      "Yes. We begin with a sample against your inclusion and exclusion rules. The sample establishes source availability and realistic volume before a larger batch.",
    ],
  },
  {
    slug: "crm-data-enrichment",
    title: "CRM enrichment & data cleaning",
    short: "Make every record more useful.",
    icon: "layers",
    description:
      "CRM data enrichment, deduplication and company matching for cleaner HubSpot, Salesforce and spreadsheet records with reviewable changes.",
    intro:
      "Incomplete fields and duplicate accounts create work for everyone. We reconcile records, standardize fields and add supported company information so your team can use its CRM with more confidence.",
    deliverables: [
      "A field-level audit of missing, stale and inconsistent information",
      "Duplicate candidates with matching reasons for review",
      "Standardized company, location and contact fields",
      "An import-ready file and a log of proposed changes",
    ],
    uses: [
      "CRM migration preparation",
      "Account matching across systems",
      "Ongoing database maintenance",
    ],
    inputs:
      "Provide an authorized export, your field definitions and matching rules. Tell us which fields must remain unchanged.",
    note: "Ambiguous matches are flagged for review. Destructive merges or live CRM changes require an agreed workflow.",
    faq: [
      "Will you overwrite our existing CRM records?",
      "The default deliverable is a reviewable file with proposed updates. Direct integrations and merge rules are scoped separately so your team controls what changes.",
    ],
  },
  {
    slug: "workflow-automation",
    title: "Workflow & AI automation",
    short: "Give repetitive work a better system.",
    icon: "workflow",
    description:
      "Custom n8n, API and CRM workflow automation for research, enrichment and reporting, with validation, error handling and clear handover.",
    intro:
      "Connect the tools your team already uses. We turn recurring research, spreadsheet and CRM tasks into repeatable workflows, with checks at the points where mistakes would be costly.",
    deliverables: [
      "A documented workflow with defined inputs and outputs",
      "API, spreadsheet and CRM connections within the agreed scope",
      "Validation, failure alerts and a retry strategy",
      "Setup documentation and a practical handover",
    ],
    uses: [
      "Lead enrichment pipelines",
      "Scheduled data collection and reporting",
      "AI-assisted classification with review steps",
    ],
    inputs:
      "Describe the task, the tools involved, how often it runs and what a successful output looks like.",
    note: "Third-party subscriptions and API usage are identified during scoping. AI output is validated where accuracy matters.",
    faq: [
      "Can you work with our existing tools?",
      "We can assess n8n, Clay, HubSpot, Google Sheets and API-based workflows. Feasibility depends on available integrations, permissions and account limits.",
    ],
  },
  {
    slug: "event-exhibitor-data",
    title: "Event & exhibitor research",
    short: "Build your next event prospect list.",
    icon: "calendar",
    description:
      "Trade show and conference exhibitor research with company profiles, categories, source URLs and decision-maker enrichment where available.",
    intro:
      "Make an event directory useful before the event starts. We organize published exhibitor and sponsor information, resolve company websites and enrich the fields relevant to your campaign.",
    deliverables: [
      "Exhibitor or sponsor names with event and source details",
      "Resolved company websites and industry categories",
      "Location and firmographic fields where supported",
      "Optional business contact research with verification status",
    ],
    uses: [
      "Pre-event account research",
      "Sponsor prospecting",
      "Post-event CRM preparation",
    ],
    inputs:
      "Share the event name, edition or year, directory URL and the fields your team needs.",
    note: "Public exhibitor information is different from a private attendee list. We scope only accessible or authorized sources.",
    faq: [
      "Can you include contact details for exhibitors?",
      "Where available, company records can be enriched with relevant business contacts. Contact availability and verification status are reported transparently.",
    ],
  },
  {
    slug: "market-research",
    title: "Market & competitor intelligence",
    short: "See your market more clearly.",
    icon: "chart",
    description:
      "Custom company research, supplier mapping and competitor monitoring with source-backed datasets, explicit criteria and documented research gaps.",
    intro:
      "Answer a specific business question with a dataset built for it. We research markets, suppliers and competitors against agreed criteria, keeping evidence alongside the findings.",
    deliverables: [
      "An agreed research framework and field definitions",
      "Company, supplier or competitor profiles",
      "Evidence links and dates for important findings",
      "Documented gaps, assumptions and review notes",
    ],
    uses: [
      "Supplier discovery and market mapping",
      "Competitor product and price monitoring",
      "New territory and sector research",
    ],
    inputs:
      "Tell us the decision you are making, the market boundaries and which facts need supporting evidence.",
    note: "An absence of public evidence is labelled as not found, rather than treated as proof that something does not exist.",
    faq: [
      "Can you verify unusual inclusion or exclusion criteria?",
      "We can research criteria against public or authorized sources and document the evidence. If a requirement cannot be reasonably supported, the record is flagged rather than presented as confirmed.",
    ],
  },
];
export const industries = industryServices;
export const guides = [
  {
    slug: "b2b-data-quality-checklist",
    title: "A practical B2B data quality checklist",
    category: "DATA QUALITY",
    description:
      "What to check before importing a prospect list into your CRM or using it in an outreach campaign.",
    sections: [
      [
        "Start with the acceptance criteria",
        "Define geography, company type, size range, target roles and exclusions before research starts. A record can be accurate and still be a poor fit for your campaign. Keep the criteria in the delivery file so reviewers use the same standard.",
      ],
      [
        "Keep facts attached to evidence",
        "Ask for a source URL and research date for important claims. Distinguish a published employee count from a broad platform range or a researcher estimate. Record the meaning of each field in a data dictionary.",
      ],
      [
        "Separate email statuses",
        "Keep valid, catch-all, unknown and invalid results separate. Include the verification provider and date where available. Do not convert a catch-all result into a confirmed mailbox or assume verification guarantees delivery.",
      ],
      [
        "Check duplicates at the right level",
        "Normalize domains and company names, but decide whether your unit is a company, location or contact first. Two locations can legitimately share a domain. Preserve the original record ID so decisions can be audited.",
      ],
      [
        "Review a sample before scaling",
        "Review a sample for fit, evidence, formatting and missing fields. Agree which gaps are acceptable and which should exclude a record. Use the approved sample as the reference for subsequent batches.",
      ],
    ],
  },
  {
    slug: "web-scraping-project-brief",
    title: "How to brief a web scraping project",
    category: "WEB SCRAPING",
    description:
      "A clear source list, field specification and refresh schedule make a data extraction project easier to scope.",
    sections: [
      [
        "Describe the outcome",
        "Explain how the output will be used: a catalogue import, market map, pricing comparison or recurring report. That context helps determine identifiers, formats and which fields need extra validation.",
      ],
      [
        "Supply representative sources",
        "Include examples of different page types, pagination and categories. Mention whether access is public or authorized. A source assessment should happen before a final volume or delivery commitment.",
      ],
      [
        "Specify fields and missing values",
        "List each field, its type and an example. Define units, currencies and date formats. Decide how missing information is represented; a blank value is safer than a fabricated one.",
      ],
      [
        "Define refresh and change rules",
        "For recurring jobs, specify whether the output is a full snapshot or only changes. Agree what counts as a new or removed record and how website changes or failed runs are reported.",
      ],
      [
        "Agree on acceptance and handover",
        "Review a sample, document exclusions and choose a delivery format. Ask for source URLs, collection dates and a handover that explains how to interpret the data.",
      ],
    ],
  },
  {
    slug: "crm-deduplication-guide",
    title: "Clean your CRM without losing context",
    category: "CRM OPERATIONS",
    description:
      "A careful process for matching duplicate accounts and preparing reviewable CRM updates.",
    sections: [
      [
        "Keep an original export",
        "Start with an authorized export and preserve source IDs. Keep an unchanged copy so proposed transformations can be traced back to the original records.",
      ],
      [
        "Standardize before matching",
        "Normalize domain formats, whitespace and country values. Keep original values in separate columns when the transformation might change meaning. Avoid matching on a company name alone.",
      ],
      [
        "Use multiple matching signals",
        "Compare domain, address, phone and other stable identifiers. Shared domains, franchises and parent companies need special handling. A similar name is a candidate for review, not an automatic merge.",
      ],
      [
        "Separate confident and uncertain matches",
        "Give reviewers the match reason and supporting fields. Define how ownership, activity history and populated values survive a merge. Test the agreed rules on a small sample.",
      ],
      [
        "Import in controlled batches",
        "Review proposed changes before updating a live system. Confirm field mapping and record counts, then inspect a sample after import. Document exceptions so the same issue does not return next month.",
      ],
    ],
  },
];
export const faqs = [
  [
    "What does FluxIQ Data help with?",
    "We help teams collect, research, clean and connect business data. Projects range from a focused prospect list to recurring web scraping, CRM enrichment and workflow automation.",
  ],
  [
    "Can we review a sample first?",
    "Yes. We agree on the criteria and sample scope before scaling the work. This helps you assess the fields, source quality and fit for your use case.",
  ],
  [
    "How is a project priced?",
    "Pricing depends on the sources, volume, field complexity, verification requirements and refresh frequency. Share your brief for a scoped proposal with deliverables and exclusions.",
  ],
  [
    "How do you handle missing or uncertain information?",
    "Unavailable fields and uncertain findings are labelled clearly. Important research claims include source evidence where available, and verification statuses remain separate.",
  ],
  [
    "How will we receive the data?",
    "Common options include CSV, Excel, Google Sheets and JSON. CRM integrations, APIs and recurring delivery can be included in an agreed automation scope.",
  ],
];
export const routes = [
  "/",
  "/services",
  ...services.map((x) => "/services/" + x.slug),
  "/industries",
  ...industries.map((x) => "/services/" + x.slug),
  "/about",
  "/projects",
  "/resources",
  ...guides.map((x) => "/resources/" + x.slug),
  "/contact",
];
export function pageMeta(path) {
  const service = services.find((x) => path === "/services/" + x.slug);
  const industry = industries.find((x) => path === "/services/" + x.slug);
  const guide = guides.find((x) => path === "/resources/" + x.slug);
  const standard = {
    "/": [
      "Web Scraping, B2B Data & Automation Services",
      "Source-backed business research, custom web scraping, CRM enrichment and workflow automation. Turn scattered information into data your team can use.",
    ],
    "/services": [
      "Data Research & Automation Services",
      "Explore custom web scraping, B2B lead research, CRM enrichment, event data, market research and workflow automation from FluxIQ Data.",
    ],
    "/industries": [
      "Business Data for Your Industry",
      "Explore industry-specific company research and data services for agencies, SaaS, manufacturing, logistics, events and research teams.",
    ],
    "/about": [
      "About FluxIQ Data",
      "Meet the approach behind FluxIQ Data: clear research criteria, source evidence, quality checks and practical delivery for business data projects.",
    ],
    "/projects": [
      "Example Data Workflows",
      "Explore example project workflows for prospect research, catalogue extraction and CRM cleanup. See the process and deliverables for your use case.",
    ],
    "/resources": [
      "Data Research Guides & Resources",
      "Practical guides to B2B data quality, web scraping briefs and CRM deduplication from FluxIQ Data.",
    ],
    "/contact": [
      "Discuss Your Data Project",
      "Tell FluxIQ Data about your web scraping, B2B research, CRM enrichment or automation project. Share your criteria and request a scoped proposal.",
    ],
  };
  const pair = service
    ? [service.title, service.description]
    : industry
      ? [industry.headline, industry.summary]
      : guide
        ? [guide.title, guide.description]
        : standard[path];
  return {
    title: pair ? pair[0] + " | FluxIQ Data" : "Page not found | FluxIQ Data",
    description:
      pair?.[1] ||
      "This page could not be found. Explore FluxIQ Data services and resources.",
    path,
    noindex: !pair,
  };
}
