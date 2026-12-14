import {useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {ArrowRight, CheckCircle2} from 'lucide-react'
import SEO from './components/SEO'
import {industryServices} from './data/industryServices'

export default function Request(){
  const [params]=useSearchParams()
  const event=params.get('event')||params.get('dataset')
  const market=params.get('market')
  const service=params.get('service')||''
  const options=new Set(['Exhibitor lists','Attendee lists','Sponsor & speaker lists','Exhibitor & attendee lists','Custom B2B Dataset','Lead Generation Data','CRM Data Enrichment','Web Scraping','AI Automation','Data Extraction','API Integration','Data Cleaning','Supplier Intelligence','Healthcare Data','Insurance Data Enrichment','PE / VC Company Intelligence','AI Training / Structured Business Data',...industryServices.map(item=>item.title),'Something else',service])
  const [form,update]=useState({name:'',email:'',company:'',company_website:'',service,message:event?'Please confirm coverage, pricing and a sample for '+event+'.':market?'I need data for '+market+'.':''})
  const [status,setStatus]=useState('idle')
  const [errorMsg,setErrorMsg]=useState('')
  const field=name=>({name,value:form[name],onChange:e=>update({...form,[name]:e.target.value})})
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status==='sending') return
    if (!form.name.trim() || !form.message.trim()) { setErrorMsg('Please include your name and project details.'); setStatus('error'); return }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) {
        setStatus('sent')
      } else {
        setErrorMsg(data.error || 'Something went wrong.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error. Please try again or email us directly.')
      setStatus('error')
    }
  }


  return <section className="fx-wrap fx-section fx-split fx-request">
    <SEO title="Request an event list or quote | FluxIQ Data" path="/contact" description="Ask for a sample exhibitor or attendee list with pricing and field availability for your event."/>
    <div><div className="fx-kicker">Contact FluxIQ Data</div><h1>Request a list<br/>or a quote<span>.</span></h1>
      <p>Share the show name, year and website. Tell us which companies, job titles and public contact fields you need. We’ll check coverage and send pricing and next steps.</p>
      <a href="mailto:hello@fluxiqdata.com">hello@fluxiqdata.com ↗</a>
    </div>
    {status==='sent'?<div role="status"><CheckCircle2 size={42}/><h2>Message sent</h2><p>Thanks for your inquiry. We’ll reply to {form.email}.</p><button className="fx-btn" onClick={()=>{update({...form,message:'',service:''});setStatus('idle')}}>Send another message</button></div>:
    <form onSubmit={handleSubmit}>
      <label>Full name *<input {...field('name')} required autoComplete="name" maxLength={100}/></label>
      <label>Work email *<input {...field('email')} required type="email" autoComplete="email" maxLength={200}/></label>
      <label>Company<input {...field('company')} autoComplete="organization" maxLength={150}/></label>
      <input hidden tabIndex={-1} autoComplete="off" {...field('company_website')}/>
      <label>Service<select {...field('service')}><option value="">Select a service</option>{[...options].filter(Boolean).map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Event or project details *<textarea {...field('message')} required rows={5} maxLength={4000} placeholder="Event name, edition, URL, target roles and fields, or a brief description of another project"/></label>
      {status==='error'&&<p role="alert">{errorMsg}</p>}
      <button disabled={status==='sending'} className="fx-btn">{status==='sending'?'Sending…':'Send inquiry'}<ArrowRight size={18}/></button>
    </form>}
  </section>
}
