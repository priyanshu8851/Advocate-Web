import './LegalExperienceCard.css'
import {Link} from 'react-router-dom'
export default function LegalExperienceCard({matter}) {
  return <article className="card matter-card"><p className="eyebrow">Fictional example · {matter.year}</p><h3><Link to={`/legal-experience/${matter.slug}`}>{matter.title}</Link></h3><p>{matter.summary}</p><p className="metadata">{matter.category} · {matter.court}</p></article>
}
