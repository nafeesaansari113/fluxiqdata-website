import { Link } from 'react-router-dom'
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa'
import { Mail, Phone, Globe } from 'lucide-react'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const services = [
  'AI Automation',
  'Web Scraping',
  'Data Extraction',
  'Lead Generation',
  'API Integration',
  'OCR & PDF Processing',
]

const socials = [
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#04060f]">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-sm font-bold text-[#050816]">
                F
              </span>
              Flux<span className="text-gradient">IQ</span> Data
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Transforming raw data into intelligent, automated business
              solutions for startups and enterprises worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full glass text-slate-300 transition hover:text-sky-300 hover:border-sky-400/40"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-400 transition hover:text-sky-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Services
            </h4>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-slate-400 transition hover:text-sky-300">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Mail size={16} className="mt-0.5 shrink-0 text-sky-400" />
                <a href="mailto:nafeesaa442@gmail.com" className="hover:text-sky-300">
                  nafeesaa442@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Phone size={16} className="mt-0.5 shrink-0 text-sky-400" />
                <a href="tel:+918770940656" className="hover:text-sky-300">
                  +91 8770940656
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Globe size={16} className="mt-0.5 shrink-0 text-sky-400" />
                <a href="https://fluxiqdata.com" className="hover:text-sky-300">
                  fluxiqdata.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} FluxIQ Data. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
