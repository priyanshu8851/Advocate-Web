import './PracticeAreaCard.css'
import {Building2, Handshake, House, Landmark, Scale, Shield, ShieldCheck, Users} from 'lucide-react'
import {Link} from 'react-router-dom'
const icons = {Building2, Handshake, House, Landmark, Scale, Shield, ShieldCheck, Users}
export default function PracticeAreaCard({area}) {
  const Icon = icons[area.icon]
  return <article className="practice-card card"><Icon size={25} aria-hidden="true"/><h3><Link to={`/practice-areas/${area.slug}`}>{area.name}</Link></h3><p>{area.summary}</p></article>
}
