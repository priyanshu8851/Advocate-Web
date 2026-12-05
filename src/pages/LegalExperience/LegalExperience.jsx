import './LegalExperience.css'
import {FileSearch, NotebookPen, Landmark} from 'lucide-react'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import {advocate,courts} from '../../data/advocateData'

const steps = [
  [FileSearch,'Review the facts','Understand the account of events, the relevant documents and the stage the matter has reached.'],
  [NotebookPen,'Prepare the case','Research the issues, organize the record and prepare the necessary applications and submissions.'],
  [Landmark,'Appear before court','Represent clients before the appropriate court and explain the issues arising from the record.'],
]
export default function LegalExperience() {
  return <><SEO title="How We Work" description={`How ${advocate.firm_name} prepares and conducts litigation.`}/><PageBanner title="How We Work" description="Thoughtful case preparation, clear guidance and professional court representation."/>
    <section className="section paper"><div className="container"><h2>From first review to court</h2><div className="grid-3 experience-steps">{steps.map(([Icon,title,text])=><article className="card" key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <ReadingGuide title="Courts of Practice" items={courts.map((court,index)=>[`0${index+1} · ${court}`,`Representation before the ${court}.`])}/>
  </>
}
