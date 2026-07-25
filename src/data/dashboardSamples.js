// Illustrative sample output for the homepage dashboard preview.
// These are example payloads showing the DATA FORMAT clients receive \u2014
// not live or real client data.

export const dashboardSamples = [
  {
    title: 'Competitor Intelligence',
    sample: {
      competitor: 'Sample Brand Co.',
      sku: 'SKU-2291',
      price_change: { old: 1499, new: 1349, currency: 'INR' },
      stock_status: 'In Stock',
      new_review: { rating: 4, summary: 'Positive sentiment; 2 mentions of shipping delay' },
      detected_at: '2026-07-24T09:15:00Z',
    },
  },
  {
    title: 'Government Data',
    sample: {
      source: 'Government Tender Portal',
      tender_id: 'TND/2026/B/459213',
      department: 'Ministry of Road Transport',
      value_estimate: '\u20b942,00,000',
      closing_date: '2026-08-10',
      status: 'Open',
    },
  },
  {
    title: 'AI-Ready Data API',
    sample: {
      document_type: 'invoice',
      source_format: 'scanned_pdf',
      extracted: {
        invoice_no: 'INV-88213',
        vendor: 'Sample Vendor Pvt Ltd',
        amount: 18450.0,
        due_date: '2026-08-05',
      },
      confidence: 0.97,
    },
  },
  {
    title: 'Real Estate',
    sample: {
      locality: 'Sample Sector, Sample City',
      listing_type: '2BHK Apartment',
      price: '\u20b978,50,000',
      price_trend_30d: '+2.3%',
      builder: 'Sample Builders Ltd',
      listed_at: '2026-07-23',
    },
  },
  {
    title: 'Lead Intelligence',
    sample: {
      company: 'Sample Tech Pvt Ltd',
      decision_maker_role: 'VP of Sales',
      email_status: 'verified',
      hiring_signal: '3 open roles in Sales',
      funding_news: 'Series A closed \u2014 June 2026',
    },
  },
  {
    title: 'Product Data',
    sample: {
      marketplace: 'Sample Marketplace',
      product: 'Sample Product Listing',
      price: '\u20b92,199',
      seller_change: 'New seller detected',
      inventory_trend: 'Low stock (12 units)',
    },
  },
]
