import './PracticeAreas.css'
import {practiceAreas} from '../../data/practiceAreasData'
import PageBanner from '../../components/PageBanner/PageBanner'
import PracticeAreaCard from '../../components/PracticeAreaCard/PracticeAreaCard'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import SEO from '../../components/SEO/SEO'
const description = 'Explore eight areas of law, with examples of common matters and the records they may involve.'
const guide = [
  ['The issue', 'Start with the concern that brought you here, such as a disputed agreement, a notice or a question about property.'],
  ['The forum', 'The type of matter and the decision being challenged can help explain which court or forum may be relevant.'],
  ['The records', 'Each practice-area page describes the documents and questions that commonly help clarify the issue.'],
]

export default function PracticeAreas() {
  return <><SEO title="Practice Areas" description={description}/><PageBanner title="Practice Areas" description={description}/>
    <section className="section paper practice-directory" aria-label="Practice area directory"><div className="container grid-3">{practiceAreas.map(area => <PracticeAreaCard key={area.slug} area={area}/>)}</div></section>
    <ReadingGuide title="What to Look For in a Practice Area" items={guide}/>
  </>
}
