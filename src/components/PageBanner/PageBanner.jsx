import './PageBanner.css'
import Breadcrumb from '../Breadcrumb/Breadcrumb'
import Reveal from '../Reveal/Reveal'
export default function PageBanner({title, description, crumbs, eyebrow}) {
  return <section className="page-banner dark"><Reveal className="container">
    <Breadcrumb title={title} crumbs={crumbs}/>{eyebrow && <p className="eyebrow page-banner__eyebrow">{eyebrow}</p>}
    <h1>{title}</h1>{description && <p className="page-banner__description">{description}</p>}
  </Reveal></section>
}
