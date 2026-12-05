import './Home.css'
import {ArrowUpRight, BookOpenCheck, FileSearch, Landmark, ShieldCheck} from 'lucide-react'
import {Link} from 'react-router-dom'
import HeroSection from '../../components/HeroSection/HeroSection'
import AboutPreview from '../../components/AboutPreview/AboutPreview'
import PracticeAreasPreview from '../../components/PracticeAreasPreview/PracticeAreasPreview'
import LegalApproach from '../../components/LegalApproach/LegalApproach'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Button from '../../components/Button/Button'
import SEO from '../../components/SEO/SEO'
import {advocate,courts} from '../../data/advocateData'
import {faqs} from '../../data/faqData'
import FAQSection from '../../components/FAQSection/FAQSection'
import ContactBanner from '../../components/ContactBanner/ContactBanner'
import Reveal from '../../components/Reveal/Reveal'

const pillars = [
  [FileSearch,'Understand the record','We start with the facts, documents and the stage the matter has reached.'],
  [BookOpenCheck,'Prepare with care','Research, drafting and case preparation are tailored to the questions before the court.'],
  [ShieldCheck,'Represent responsibly','Clients receive clear guidance and professional representation throughout the process.'],
]

export default function Home() {
  return <>
    <SEO description={`${advocate.firm_name} is a Delhi law firm led by Advocate Deepak Bhardwaj, primarily focused on criminal law and appearing before the Supreme Court of India, Delhi High Court and District Courts across Delhi and NCR.`}/>
    <HeroSection/>
    <section className="section paper"><div className="container"><Reveal><SectionHeading eyebrow="A considered approach">Good representation begins with careful preparation.</SectionHeading></Reveal><div className="grid-3 home-pillars">{pillars.map(([Icon,title,text],index)=><Reveal key={title} delay={index*.08}><article className="card"><Icon size={26}/><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>
    <PracticeAreasPreview/>
    <AboutPreview/>
      <section className="section home-courts dark"><div className="container home-courts__layout"><Reveal><div><p className="eyebrow">Courts of practice</p><h2>Representation across Delhi and NCR</h2><p>{advocate.firm_name} appears before the Supreme Court of India, the Delhi High Court and District Courts across Delhi and NCR.</p></div></Reveal><ul>{courts.map((court,index)=><li key={court}><Reveal delay={index*.09}><span className="home-courts__item"><Landmark size={19}/><span>{court}</span></span></Reveal></li>)}</ul></div></section>
    <LegalApproach/>
    <section className="section paper home-team"><div className="container home-team__layout"><img src="/Assets/bombaycourt2-optimized.jpg" alt="Advocate Deepak Bhardwaj with fellow advocates outside the Bombay High Court" loading="lazy"/><div><p className="eyebrow">People and preparation</p><h2>A team working around your matter</h2><p>Advocate Deepak Bhardwaj leads a collaborative team of advocates, bringing care to case review, preparation and court representation.</p><Button to="/our-team" variant="dark">Meet the team <ArrowUpRight size={17}/></Button></div></div></section>
    <section className="section home-faq"><div className="container home-faq__layout"><div><SectionHeading>Common questions</SectionHeading><Button to="/faq" variant="dark">All FAQs</Button></div><FAQSection items={faqs.filter(item=>!item.demoOnly).slice(0,4)}/></div></section>
    <ContactBanner/>
  </>
}
