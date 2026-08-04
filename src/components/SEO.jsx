import { useEffect } from 'react'

const SITE = 'https://fluxiqdata.com'

export default function SEO({ title, description, path = '/', image }) {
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
  }, [title, description, path, image])

  return null
}
