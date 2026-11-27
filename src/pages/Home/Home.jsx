import './Home.css'
import {ArrowUpRight, FileText, Landmark, MapPin, Phone, Scale} from 'lucide-react'
import {Link} from 'react-router-dom'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import HeroSection from '../../components/HeroSection/HeroSection'
import AboutPreview from '../../components/AboutPreview/AboutPreview'
import PracticeAreasPreview from '../../components/PracticeAreasPreview/PracticeAreasPreview'
import LegalApproach from '../../components/LegalApproach/LegalApproach'
import LegalInsightsPreview from '../../components/LegalInsightsPreview/LegalInsightsPreview'
import FAQSection from '../../components/FAQSection/FAQSection'
import SectionHeading from '../../components/SectionHeading/SectionHeading'
import Button from '../../components/Button/Button'
import SEO from '../../components/SEO/SEO'
import {advocate} from '../../data/advocateData'
import {faqs} from '../../data/faqData'

const startingPoints = [
  {icon: FileText, title: 'Received a legal notice?', description: 'Find out what details to look for and which records to keep.', to: '/legal-insights/receiving-a-legal-notice'},
  {icon: Landmark, title: 'Dealing with a property dispute?', description: 'See which ownership, possession and payment records can help explain the issue.', to: '/practice-areas/property-law'},
  {icon: Scale, title: 'Preparing for a civil dispute?', description: 'Read how pleadings, documents and hearings fit together.', to: '/legal-insights/civil-litigation-process'},
]

const preparation = [
  ['List key dates', 'A short chronology makes it easier to follow what happened and when.'],
  ['Gather relevant records', 'Keep copies of notices, orders and correspondence together for private review.'],
  ['Write down your questions', 'Note what you want to understand and any upcoming dates that may matter.'],
]
const commonQuestions = faqs.filter(item => !item.demoOnly)

export default function Home() {
  return <>
    <SEO description={`Practice areas and legal experience of ${advocate.advocate_name}, an independent advocate in Delhi.`}/>
    <HeroSection/>
    <PracticeAreasPreview/>
    <section className="section home-start" aria-labelledby="home-start-title">
      <div className="container">
        <h2 id="home-start-title">Start With Your Situation</h2>
        <div className="grid-3">
          {startingPoints.map(({icon: Icon, title, description, to}) => <Link className="home-start__card card" key={to} to={to}>
            <span className="home-start__icon"><Icon size={22} aria-hidden="true"/></span>
            <h3>{title} <ArrowUpRight size={18} aria-hidden="true"/></h3>
            <p>{description}</p>
          </Link>)}
        </div>
      </div>
    </section>
    <AboutPreview/>
    <section className="section home-experience" aria-labelledby="home-experience-title">
      <div className="container split">
        <div>
          <h2 id="home-experience-title">High Court Experience</h2>
          <p>In {advocate.experience_years} years of practice, {advocate.advocate_name} has worked on numerous High Court matters. That work includes reviewing case records, researching procedural questions and preparing arguments.</p>
          <Button to="/legal-experience" variant="dark">View Legal Experience <ArrowUpRight size={17} aria-hidden="true"/></Button>
        </div>
        <dl className="home-experience__facts">
          <div><dt>Reading the case record</dt><dd>Organize pleadings, orders and correspondence around the issues still in dispute.</dd></div>
          <div><dt>Preparing for a hearing</dt><dd>Identify the questions the court may need to address and the documents that support each point.</dd></div>
        </dl>
      </div>
    </section>
    <LegalApproach/>
    <LegalInsightsPreview/>
    <section className="section paper home-faq" aria-label="Frequently asked questions">
      <div className="container home-faq__layout">
        <div>
          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <Button to="/faq" variant="dark">View All FAQs</Button>
        </div>
        <FAQSection items={commonQuestions}/>
      </div>
    </section>
    <ReadingGuide title="How to Prepare for a Legal Discussion" items={preparation}/>
    <section className="section home-contact dark" aria-labelledby="home-contact-title">
      <div className="container home-contact__layout">
        <div>
          <h2 id="home-contact-title">Contact the Advocate</h2>
          <p><MapPin size={17} aria-hidden="true"/> {advocate.location}</p>
        </div>
        <div className="home-contact__actions">
          <a className="button button--primary" href={`tel:${advocate.international_contact_number}`}><Phone size={17} aria-hidden="true"/> +91 {advocate.contact_number}</a>
          <Button to="/contact" variant="outline">Contact Details</Button>
        </div>
      </div>
    </section>
  </>
}
