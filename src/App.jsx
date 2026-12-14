import { useEffect, useState } from 'react'
import { Link, Routes, Route, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Expo from './Expo'
import Request from './Request'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import './expo.css'

function Logo(){
  return <Link to="/" className="fx-logo" aria-label="FluxIQ Data home">
    <svg width="35" height="36" viewBox="0 0 36 36" aria-hidden="true" fill="#ff641c">
      <path d="M1 3h35l-5 8H1zM1 15h24l-5 8H1zM1 27h13l-5 8H1z"/>
    </svg>FluxIQ<span>Data</span>
  </Link>
}
const links = [['Event Lists','/#lists'],['Sample Data','/#sample'],['Other Services','/services'],['Our Work','/projects'],['About','/about']]
export default function App(){
  const [open,setOpen]=useState(false)
  const {pathname,hash,key}=useLocation()
  useEffect(()=>{
    setOpen(false)
    const frame=requestAnimationFrame(()=>{
      const el=document.getElementById(hash.slice(1))
      if(el) el.scrollIntoView()
      else window.scrollTo({top:0,behavior:'instant'})
    })
    return ()=>cancelAnimationFrame(frame)
  },[pathname,hash,key])
  const nav=links.map(([text,path])=><Link key={path} to={path}>{text}</Link>)
  return <>
    <a className="fx-skip" href="#main-content">Skip to content</a>
    <header className="fx-head" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
      <div className="fx-wrap fx-row">
        <Logo/>
        <nav id="fx-menu" className={open?'show':''} aria-label="Main">{nav}</nav>
        <Link className="fx-btn dark" to="/contact">Get a quote <ArrowUpRight size={18}/></Link>
        <button className="fx-menu" aria-controls="fx-menu" aria-expanded={open} aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main id="main-content" className={['/','/contact'].includes(pathname)?'fx':'fx-other'}>
      <Routes>
        <Route path="/" element={<Expo/>}/>
        <Route path="/contact" element={<Request key={key}/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/services/:slug" element={<ServiceDetail/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="*" element={<Expo/>}/>
      </Routes>
    </main>
    <footer className="fx-foot"><div className="fx-wrap">
      <div className="fx-row"><Logo/><a href="mailto:hello@fluxiqdata.com">hello@fluxiqdata.com ↗</a></div>
      <nav aria-label="Footer">{nav}<Link to="/contact">Contact</Link></nav>
      <small>© {new Date().getFullYear()} FluxIQ Data. Independent event research. Event names belong to their respective organizers.</small>
    </div></footer>
  </>
}
