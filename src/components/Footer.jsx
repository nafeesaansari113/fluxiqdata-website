import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

const footerLinks = {
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Work', to: '/projects' },
    { label: 'Case Studies', to: '/projects' },
    { label: 'Contact', to: '/contact' },
  ],
  Services: [
    { label: 'AI Automation', to: '/services' },
    { label: 'Web Scraping', to: '/services' },
    { label: 'Data Extraction', to: '/services' },
    { label: 'API Integration', to: '/services' },
    { label: 'OCR Solutions', to: '/services' },
    { label: 'Business Automation', to: '/services' },
  ],
  Solutions: [
    { label: 'E-Commerce Data', to: '/services' },
    { label: 'Lead Generation', to: '/services' },
    { label: 'Market Intelligence', to: '/services' },
    { label: 'Process Automation', to: '/services' },
  ],
}

const socials = [
  { icon: FaLinkedinIn, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FaXTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Top CTA strip */}
      <div className="border-b border-slate-800 bg-blue-600">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
          <div>
            <p className="font-display text-xl font-bold text-white">Ready to automate your business?</p>
            <p className="mt-1 text-sm text-blue-100">Get a free consultation — no commitment required.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 shrink-0"
          >
            Schedule Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.5 4.5-1.35 8-6.25 8-11.5V6l-8-4z" fill="white" opacity="0.9"/>
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-display text-xl font-bold text-white">
                FluxIQ <span className="text-blue-400">Data</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              We help startups and enterprises automate data extraction, AI workflows, web scraping, API integration, and intelligent automation systems.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm">
              <a href="mailto:hello@fluxiqdata.com" className="flex items-center gap-2.5 transition hover:text-white">
                <Mail size={15} className="text-blue-400" />
                hello@fluxiqdata.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2.5 transition hover:text-white">
                <Phone size={15} className="text-blue-400" />
                +1 (234) 567-890
              </a>
              <span className="flex items-center gap-2.5">
                <MapPin size={15} className="text-blue-400" />
                Global · Remote-First
              </span>
            </div>
            <div className="mt-7 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-widest text-white">{group}</h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} FluxIQ Data. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="transition hover:text-white">Privacy Policy</a>
            <a href="#" className="transition hover:text-white">Terms of Service</a>
            <a href="#" className="transition hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
