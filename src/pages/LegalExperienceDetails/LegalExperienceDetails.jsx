import './LegalExperienceDetails.css'
import {useParams} from 'react-router-dom'
import {config} from '../../config/siteConfig'
import {matters} from '../../data/legalExperienceData'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import LegalExperienceCard from '../../components/LegalExperienceCard/LegalExperienceCard'
import NotFound from '../NotFound/NotFound'
const crumbs = [{label:'Legal Experience',to:'/legal-experience'}]
export default function LegalExperienceDetails() {
  const {slug} = useParams()
  const matter = matters.find(item => item.slug === slug)
  if (!matter || !config.demoMode) return <NotFound/>
  return <><SEO title={matter.title} description={matter.summary}/><PageBanner title={matter.title} description={matter.summary} eyebrow="Fictional representative matter" crumbs={crumbs}/>
    <section className="section matter-detail"><div className="container">
      <article className="prose"><p className="metadata">{matter.category} · {matter.court} (illustrative) · {matter.year}</p>
        <h2>Illustrative background</h2><p>{matter.summary}</p><h2>Legal questions involved</h2><ul>{matter.issues.map(issue => <li key={issue}>{issue}</li>)}</ul>
        <h2>General legal approach</h2><p>{matter.approach}</p>
        {config.showIllustrativeCaseOutcomes && <><h2>Illustrative resolution</h2><p>{matter.outcome}</p></>}
        <h2>Educational takeaway</h2><p>{matter.takeaway}</p>
        <aside className="notice">This entirely fictional example is provided for educational purposes. It describes no actual client, proceeding or judgment.</aside>
      </article>
      <div className="related-section"><h2>Related legal matters</h2><div className="grid-3">{matters.filter(item => item !== matter).sort((a,b) => Number(b.category === matter.category) - Number(a.category === matter.category)).slice(0,3).map(item => <LegalExperienceCard key={item.slug} matter={item}/>)}</div></div>
    </div></section>
  </>
}
