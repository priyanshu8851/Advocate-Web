import './Breadcrumb.css'
import {Link} from 'react-router-dom'
import {ChevronRight} from 'lucide-react'
export default function Breadcrumb({crumbs = [], title}) {
  return <nav className="breadcrumb" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li>{crumbs.map(crumb => <li key={crumb.to}><ChevronRight size={13} aria-hidden="true"/><Link to={crumb.to}>{crumb.label}</Link></li>)}<li><ChevronRight size={13} aria-hidden="true"/><span aria-current="page">{title}</span></li></ol></nav>
}
