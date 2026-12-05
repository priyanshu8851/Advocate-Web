import './PracticeAreaDetails.css'
import {useParams} from 'react-router-dom'
import {practiceAreas} from '../../data/practiceAreasData'
import FAQSection from '../../components/FAQSection/FAQSection'
import PageBanner from '../../components/PageBanner/PageBanner'
import PracticeAreaCard from '../../components/PracticeAreaCard/PracticeAreaCard'
import ContactBanner from '../../components/ContactBanner/ContactBanner'
import SEO from '../../components/SEO/SEO'
import NotFound from '../NotFound/NotFound'
const crumbs = [{label:'Practice Areas',to:'/practice-areas'}]
export default function PracticeAreaDetails() {
  const {slug} = useParams()
  const area = practiceAreas.find(item => item.slug === slug)
  if (!area) return <NotFound/>
  const questions = [
    {question:'What kinds of matters may arise in this area?',answer:area.matters.join(', ') + '.'},
    {question:'What is a useful starting point for organizing records?',answer:area.procedure},
  ]
  return <><SEO title={area.name} description={area.summary}/><PageBanner crumbs={crumbs} title={area.name} description={area.summary}/>
    <section className="section practice-detail"><div className="container">
      <img className="detail-cover" src="/Assets/court.jpeg" alt="Advocate Deepak Bhardwaj in court attire" width="786" height="982"/>
      <div className="prose"><h2>What this area covers</h2><p>{area.overview}</p><h2>Our legal services</h2><p>{area.serviceIntro}</p><ul>{area.services.map(item => <li key={item}>{item}</li>)}</ul>
        {area.sections.map(section=><section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
        <h2>Our approach</h2><ul>{area.approach.map(item=><li key={item}>{item}</li>)}</ul>
        <h2>Starting a review</h2><p>{area.procedure} Individual proceedings depend on the facts and the forum.</p>
        <h2>Frequently Asked Questions</h2><FAQSection items={questions}/></div>
      <div className="related-section"><h2>Related practice areas</h2><div className="grid-3">{practiceAreas.filter(item => item !== area).slice(0,3).map(item => <PracticeAreaCard key={item.slug} area={item}/>)}</div></div>
    </div></section><ContactBanner/>
  </>
}
