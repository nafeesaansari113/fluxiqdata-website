import {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {ArrowUpRight, ArrowRight, ArrowLeft, Download, Globe2, Users, Building2, CalendarDays, Plus} from 'lucide-react'
import SEO from './components/SEO'

// Unsplash sources: https://unsplash.com/photos/crowd-at-an-exhibition-with-booths-and-displays-NXhweP5ShCg
// https://unsplash.com/photos/people-at-technology-trade-show-booth-q4eEj6k2JLw
// https://unsplash.com/photos/people-at-a-business-exhibition-interacting-with-a-booth-BKpOVik79lA
// https://unsplash.com/photos/people-are-attending-an-exposition-or-trade-show-_irwVu-oRXE
const photos=["1761195696518-6384573549ea","1793957347445-fb38c7b98c2f","1761195689615-9469b65dac01","1752155509694-acf7b9c8bf51"]
const photo=(id,w=1100)=>'https://images.unsplash.com/photo-'+photos[id]+'?w='+w+'&q=80&fit=max&fm=jpg'
const slides=[[0,'Exhibition floor'],[3,'International pavilions'],[1,'Technology showcase'],[2,'Business networking']]
const lists=[
  ['Exhibitor lists',3,'See which companies have a stand, where to find them and what they sell. Add public business contacts for the roles you need.'],
  ['Attendee lists',2,'Identify professionals who publicly confirm participation. Filter by role, industry and location, with availability checked for each event.'],
  ['Sponsor & speaker lists',1,'Find sponsors, speakers and their organizations. Connect each profile to a session, topic or partnership where published.']
]
const example=[
 ['Event','Example Industry Expo'],['Edition','2027'],['Event location','London, UK'],['Participation','Exhibitor'],['Hall / booth','Hall 2 / B14'],['Company','Example Components Ltd'],['Website','components.example'],['Industry','Industrial sensors'],['Products','Optical sensors'],['Company size','51–200'],['Headquarters','Bristol, UK'],['Company LinkedIn','linkedin.com/company/[company]'],['Full name','Alex Morgan'],['Job title','Sales Director'],['Department','Sales'],['Work email','alex@components.example'],['Business phone','+44 1632 960123'],['LinkedIn profile','linkedin.com/in/[profile]'],['Source URL','expo.example/exhibitors/B14'],['Last checked','2026-12-13']
]
const csv=[0,1].map(i=>example.map(pair=>'"'+pair[i]+'"').join(',')).join('\r\n')
const questions=[
 ['Where does the information come from?', 'We research public exhibitor directories, event agendas, company websites and professional profiles. Ask for source links and a date for each check.'],
 ['Can I get a complete attendee list?', 'Coverage varies by event. We use publicly disclosed participation and authorized sources. A company exhibiting does not mean every employee attended. We do not offer private registration databases.'],
 ['Which contact details are included?', 'Choose roles, regions and fields. Business emails, phone numbers and LinkedIn profiles are included where publicly available. Missing details are left blank.'],
 ['How much does a list cost?', 'Send the event link, edition and fields you need. We will confirm coverage, a sample, price and timeline before you order. You can request CSV or Excel delivery.']
]
export default function Expo(){
  const [index,slide]=useState(0)
  const [group,select]=useState(0)
  const [event,setEvent]=useState('')
  const navigate=useNavigate()
  const [id,caption]=slides[index]
  return <>
    <SEO title="Exhibitor & Attendee Lists for Trade Shows | FluxIQ Data" description="Request trade show exhibitor lists, publicly confirmed attendees, company profiles, booth numbers and business contacts in CSV or Excel." image={photo(0,1800)} keywords="exhibitor lists, attendee lists, trade show data, exhibitor directory, company research, public business contacts"/>
    <section className="fx-hero">
      <img className="fx-photo" key={id} fetchPriority="high" src={photo(id,id===0?1800:1100)} alt={caption}/>
      <div className="fx-wrap">
        <div className="fx-kicker"><Globe2 size={17}/> Global trade show data</div>
        <h1>Exhibitor &amp;<br/><span>Attendee Lists</span></h1>
        <p>Find the companies exhibiting and the people attending your next trade show. Get booth details, business emails and LinkedIn profiles in one spreadsheet.</p>
        <div className="fx-actions">
          <Link to="/contact" className="fx-btn">Request a list <ArrowUpRight size={21}/></Link>
          <Link to="/#sample" className="fx-btn outline">View sample data <ArrowRight size={18}/></Link>
        </div>
        <div className="fx-slides">
          <span aria-live="polite">0{index+1} <i><b style={{width:(index+1)*25+'%'}}/></i> 04</span>
          <span>{caption}</span>
          <button aria-label="Previous photo" onClick={()=>slide((index+3)%4)}><ArrowLeft size={19}/></button>
          <button aria-label="Next photo" onClick={()=>slide((index+1)%4)}><ArrowRight size={19}/></button>
        </div>
      </div>
    </section>
    <section className="fx-wrap fx-section" id="lists">
      <div className="fx-kicker">Event lists</div>
      <h2>Who do you want to meet?</h2>
      <div className="fx-cards">{lists.map(([title,pic,body])=>
        <Link key={title} to={'/contact?service='+encodeURIComponent(title)}>
          <div><img src={photo(pic)} alt="" loading="lazy"/></div>
          <h3>{title}<ArrowUpRight/></h3><p>{body}</p>
        </Link>)}</div>
      <form className="fx-find" onSubmit={e=>{e.preventDefault();if(event.trim())navigate('/contact?event='+encodeURIComponent(event.trim()))}}>
        <label htmlFor="expo-name"><CalendarDays/>Which event are you targeting?</label>
        <input id="expo-name" value={event} maxLength={180} required pattern=".*\S.*" onChange={e=>setEvent(e.target.value)} placeholder="Event name or website"/>
        <button className="fx-btn dark">Check availability <ArrowRight size={18}/></button>
      </form>
    </section>
    <section id="sample"><div className="fx-wrap fx-section fx-split">
      <div><div className="fx-kicker">Sample data</div><h2>Inside your list</h2>
        <p>Choose the columns that matter to your team. Preview a fictional exhibitor record, then download the full 20-column CSV.</p>
        <div className="fx-tabs">{['Company & booth','Contact details','Event & sources'].map((label,i)=>{
          const Icon=[Building2,Users,Globe2][i]
          return <button key={label} aria-pressed={group===i} onClick={()=>select(i)}><Icon size={19}/>{label}<ArrowRight size={18}/></button>
        })}</div>
        <a className="fx-btn" download="FluxIQ-sample.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}><Download size={18}/>Download sample CSV</a>
      </div>
      <div className="fx-preview"><header><span>Sample record</span><span>CSV / XLSX</span></header>
        <dl key={group}>{[example.slice(4,12),example.slice(12,18),[...example.slice(0,4),...example.slice(18)]][group].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <small>Illustrative data only. Public fields vary by event.</small>
      </div>
    </div></section>
    <section className="fx-wrap fx-section fx-split"><div><div className="fx-kicker">Common questions</div><h2>Before you order</h2></div>
    <div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div></section>
    <section className="fx-more"><div className="fx-wrap fx-row"><div><h2>Beyond exhibitions</h2><p>Explore CRM enrichment, web scraping, lead generation, API integration and automation.</p></div><Link className="fx-btn dark" to="/services">All services <ArrowUpRight size={19}/></Link></div></section>
  </>
}
