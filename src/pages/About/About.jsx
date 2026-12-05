import './About.css'
import {ArrowUpRight, Landmark} from 'lucide-react'
import {advocate, courts} from '../../data/advocateData'
import PageBanner from '../../components/PageBanner/PageBanner'
import Button from '../../components/Button/Button'
import Reveal from '../../components/Reveal/Reveal'
import PracticeAreaExplorer from '../../components/PracticeAreaExplorer/PracticeAreaExplorer'
import LegalApproach from '../../components/LegalApproach/LegalApproach'
import ContactBanner from '../../components/ContactBanner/ContactBanner'
import SEO from '../../components/SEO/SEO'

export default function About() {
  return <>
    <SEO title="About Bhardwaj & Associates" description="Learn about Bhardwaj & Associates, a Delhi firm led by Advocate Deepak Bhardwaj with a primary focus on criminal law and related court proceedings."/>
    <PageBanner title="A Delhi Litigation Firm with a Criminal Law Focus" description="Bhardwaj & Associates · Advocates & Solicitors"/>
    <section className="section about-story dark"><div className="container about-page split">
      <Reveal><figure className="about-page__portrait"><img src="/Assets/supremecourt.jpeg" alt="Advocate Deepak Bhardwaj in court attire" width="737" height="1310"/><figcaption className="metadata">Advocate Deepak Bhardwaj</figcaption></figure></Reveal>
      <Reveal delay={.12}><div className="about-page__copy"><p className="eyebrow">The firm</p><h2>{advocate.firm_name}</h2><p className="metadata">Advocates & Solicitors · Delhi, India</p>
        <p>{advocate.professional_description}</p><p>The firm begins by understanding the client’s concerns and reviewing the available facts and records. Clear advice and representation are then shaped around the needs and procedural stage of each matter.</p>
        <Button to="/practice-areas" variant="primary">Explore practice areas <ArrowUpRight size={17}/></Button>
      </div></Reveal>
    </div></section>
    <section className="section paper about-courts-section"><div className="container"><Reveal><p className="eyebrow">Where we appear</p><h2>Representation across courts</h2></Reveal><div className="grid-3 about-courts">{courts.map((court,index)=><Reveal key={court} delay={index*.1}><article className="about-court-card"><span>0{index+1}</span><Landmark size={23}/><h3>{court}</h3><p>Advocacy and representation</p></article></Reveal>)}</div></div></section>
    <section className="section about-team-promo"><Reveal className="container about-team-promo__layout"><div><p className="eyebrow">The people behind your matter</p><h2>Meet the advocates of our firm</h2><p>A collaborative team led by Advocate Deepak Bhardwaj, with a shared focus on careful preparation and professional representation.</p><Button to="/our-team" variant="dark">Meet the team <ArrowUpRight size={17}/></Button></div><img src="/Assets/bombaycourt2-optimized.jpg" alt="The team at Bhardwaj & Associates outside the Bombay High Court" loading="lazy" width="1400" height="1866"/></Reveal></section>
    <PracticeAreaExplorer eyebrow="Our work" heading="Practice areas"/>
    <LegalApproach/><ContactBanner/>
  </>
}
