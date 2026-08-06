import { useEffect } from 'react'

const SITE = 'https://fluxiqdata.com'
const DEFAULT_KEYWORDS = [
  'web scraping services',
  'data extraction services',
  'B2B lead generation',
  'exhibitor list scraping',
  'firmographic enrichment',
  'CRM data enrichment',
  'LinkedIn lead research',
  'market intelligence data',
  'competitor price monitoring',
  'PDF data extraction',
  'OCR data extraction',
  'AI-ready datasets',
  'LLM dataset creation',
  'decision-maker contacts',
  'custom business datasets',
].join(', ')

export default function SEO({ title, description, path = '/', image, keywords = DEFAULT_KEYWORDS }) {
  useEffect(() => {
    document.title = title
    const setMeta = (name, content, prop = false) => {
      const sel = prop ? `meta[property='${name}']` : `meta[name='${name}']`
      let el = document.querySelector(sel)
      if (!el) {
        el = document.createElement('meta')
        if (prop) {
          el.setAttribute('property', name)
        } else {
          el.setAttribute('name', name)
        }
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    if (description) setMeta('description', description)
    if (keywords) setMeta('keywords', keywords)
    setMeta('og:title', title, true)
    setMeta('og:description', description || '', true)
    setMeta('og:url', `${SITE}${path}`, true)
    setMeta('og:type', 'website', true)
    setMeta('og:site_name', 'FluxIQ Data', true)
    if (image) setMeta('og:image', image, true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', title)
    if (description) setMeta('twitter:description', description)

    let canonical = document.querySelector("link[rel='canonical']")
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `${SITE}${path}`)
  }, [title, description, path, image, keywords])

  return null
}
