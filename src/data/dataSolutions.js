import {
  Radar, Landmark, Cpu, Building2, Target, Package,
} from 'lucide-react'

export const dataSolutions = [
  {
    icon: Radar,
    title: 'Competitor Intelligence Platform',
    tagline: 'Daily competitive monitoring, fully automated',
    description:
      'We track your competitors around the clock so you don\u2019t have to. Every day, our system automatically monitors pricing changes, new product launches, stock availability, customer reviews, hiring activity, and social media updates \u2014 and delivers it all to you as clean, actionable intelligence.',
    features: [
      'Daily competitor price tracking across every SKU',
      'New product & catalog change alerts',
      'Stock availability monitoring',
      'Customer review & sentiment tracking',
      'Job posting & hiring signal tracking',
      'Social media activity monitoring',
    ],
    idealFor: ['E-commerce Brands', 'Manufacturers', 'D2C Companies'],
    pricing: '\u20b910,000 \u2013 \u20b91,00,000 / month per client',
  },
  {
    icon: Landmark,
    title: 'Government Data Intelligence',
    tagline: 'One searchable dashboard for India\u2019s scattered public data',
    description:
      'Critical public data in India \u2014 tenders, GST notices, court cases, MCA filings, import-export records \u2014 is scattered across dozens of disconnected government portals. We collect, clean, and structure all of it into a single, searchable dashboard your team can actually use.',
    features: [
      'Government tender tracking across portals',
      'GST notice monitoring',
      'Court case record aggregation',
      'MCA company filing data',
      'Import-export trade data',
    ],
    idealFor: ['CAs & Accountants', 'Lawyers & Law Firms', 'Procurement Teams', 'Investors'],
  },
  {
    icon: Cpu,
    title: 'AI-Ready Data API',
    tagline: 'Turn unstructured documents into a clean, structured API',
    description:
      'Most companies sit on mountains of unusable data \u2014 PDFs, spreadsheets, emails, scanned invoices, images. We convert all of it into structured JSON or database-ready formats and deliver it through a reliable API, ready for your internal systems and AI models to consume directly.',
    features: [
      'PDF, Excel, email & scanned document parsing',
      'OCR for scanned invoices and images',
      'Structured JSON / database output',
      'Custom API delivery built for your stack',
    ],
    idealFor: ['B2B Companies', 'SaaS Platforms', 'Enterprise Data Teams'],
  },
  {
    icon: Building2,
    title: 'Real Estate Intelligence',
    tagline: 'Daily property market signals, delivered as a feed',
    description:
      'We scrape property prices, rental trends, new listings, and builder launches every single day \u2014 turning a fragmented, hard-to-track real estate market into a clear, subscription-based data feed for the people who need to act on it fastest.',
    features: [
      'Daily property price tracking',
      'Rental trend monitoring',
      'New listing alerts',
      'Builder & project launch tracking',
    ],
    idealFor: ['Banks', 'Brokers', 'Real Estate Investors'],
  },
  {
    icon: Target,
    title: 'Lead Intelligence Platform',
    tagline: 'Qualified leads, delivered automatically',
    description:
      'We automatically extract company details, decision-maker information, verified emails from public and legal sources, hiring activity, and funding news \u2014 so your sales team always has a pipeline of qualified, sales-ready leads instead of a cold list.',
    features: [
      'Company & decision-maker data extraction',
      'Verified email sourcing from public, legal sources',
      'Hiring activity signals',
      'Funding & news-based sales triggers',
    ],
    idealFor: ['Sales Teams', 'Growth Agencies', 'B2B Companies'],
  },
  {
    icon: Package,
    title: 'Product Data Infrastructure',
    tagline: 'Marketplace intelligence at scale',
    description:
      'We continuously track product catalogs, price changes, seller activity, and inventory trends across marketplaces like Amazon, Flipkart, IndiaMART, and Alibaba \u2014 delivered as a live analytics dashboard built for brands and retailers who need to react fast.',
    features: [
      'Product catalog monitoring',
      'Price change tracking',
      'Seller & listing change alerts',
      'Inventory trend analysis',
    ],
    idealFor: ['Brands', 'Retailers', 'Marketplace Sellers'],
  },
]
