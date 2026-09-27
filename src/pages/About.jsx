import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, CheckCircle2, Globe, Users, Zap, Shield } from 'lucide-react'
import SEO from '../components/SEO'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }} className={className}>
      {children}
    </motion.div>
  )
}

const team = [
  { name: 'Bilal A.', title: 'Lead Automation Engineer', specialty: 'Python, Playwright, LangChain' },
  { name: 'Aisha K.', title: 'AI Solutions Architect', specialty: 'OpenAI, Claude, Data Pipelines' },
  { name: 'Marcus T.', title: 'Data Engineering Lead', specialty: 'PostgreSQL, AWS, FastAPI' },
  { name: 'Sofia R.', title: 'Client Success Manager', specialty: 'Project Management, QA' },
]

const values = [
  { icon: Zap, title: 'Speed Without Compromise', desc: 'We move fast — 48h samples, weekly sprints — without cutting corners on quality or reliability.' },
  { icon: Shield, title: 'Security First', desc: 'Every engagement begins with an NDA. Enterprise-grade security, encrypted transfers, GDPR compliance.' },
  { icon: Users, title: 'Client Partnership', desc: 'We work like an extension of your team — direct Slack access, weekly updates, full transparency.' },
  { icon: Globe, title: 'Global Reach', desc: 'Remote-first team serving clients across North America, Europe, Middle East, and Southeast Asia.' },
]

export default function About() {
  return (
    <>
      <SEO
        title="About FluxIQ Data — AI Automation & Data Solutions Agency"
        description="Learn about FluxIQ Data — a specialist AI automation and data engineering agency helping startups and enterprises automate their data workflows."
        path="/about"
      />

      {/* Header */}
      <section className="bg-white pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h1 className="mt-6 font-display text-5xl font-bold text-slate-900 sm:text-6xl">
              A Specialist Automation<br />
              <span className="text-gradient">Partner, Not an Agency</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-xl text-slate-600">
              FluxIQ Data was built by engineers who got tired of seeing companies waste weeks on manual data work that could be automated in days.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & story */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">Our Story</span>
              <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">
                Built by engineers,<br />for engineering-grade results
              </h2>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed">
                We started FluxIQ Data after spending years in data engineering and automation consulting — watching businesses struggle with the same problems over and over: fragile scrapers, manual data entry, disconnected systems.
              </p>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                We set out to build something different: a boutique agency that combines the speed of a startup with the rigor of enterprise engineering. Every solution we ship is documented, tested, and built to last.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                {[
                  'Sample-first delivery — see it work before you pay',
                  'Direct access to the engineers building your solution',
                  'No bloated agency overhead or account manager chains',
                  'Long-term partnerships, not one-off transactions',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/ai-analyst-collaboration.webp"
                  alt="AI-generated illustration of analysts collaborating, not an actual team photograph"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {[
                  { n: '120+', l: 'Projects' },
                  { n: '98%', l: 'Success Rate' },
                  { n: '15+', l: 'Industries' },
                ].map(({ n, l }) => (
                  <div key={l} className="card p-5 text-center">
                    <p className="font-display text-2xl font-extrabold text-blue-600">{n}</p>
                    <p className="mt-1 text-xs text-slate-500">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">Our Values</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">What We Stand For</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card p-7 h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-bg-soft">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center">
            <span className="eyebrow">The Team</span>
            <h2 className="mt-5 font-display text-4xl font-bold text-slate-900">Expert Engineers,<br />Not Account Managers</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(({ name, title, specialty }, i) => (
              <Reveal key={name} delay={i * 0.08}>
                <div className="card p-7 text-center">
                  <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                    <span className="font-display text-2xl font-bold text-blue-600">{name[0]}</span>
                  </div>
                  <h3 className="mt-4 font-display font-bold text-slate-900">{name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{title}</p>
                  <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{specialty}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">
              Let's work together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              Tell us about your automation challenge. We'll get back within 24 hours.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Start a Conversation <ArrowRight size={16} />
              </Link>
              <Link to="/projects" className="btn-secondary">
                See Our Work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
