import './ProfessionalOverview.css'
import {advocate} from '../../data/advocateData'
import {config} from '../../config/siteConfig'
export default function ProfessionalOverview() {
  if (!config.showExperienceStatistics) return null
  const stats = [[advocate.experience_years, 'Years of experience'], [advocate.practice_areas_count, 'Areas of legal practice']]
  return <section className="overview" aria-label="Illustrative practice figures"><div className="container overview__row">
    <div className="overview__intro"><p className="eyebrow">Practice overview</p><strong>Illustrative figures</strong></div>
    {stats.map(([number,label]) => <div className="overview__stat" key={label}><strong>{number}</strong><span>{label}</span></div>)}
  </div></section>
}
