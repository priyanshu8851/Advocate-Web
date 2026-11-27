import './Footer.css'
import {Link} from 'react-router-dom'
import {Logo} from '../Header/Header'
import {advocate} from '../../data/advocateData'
import {navigation} from '../../data/navigationData'
import {practiceAreas} from '../../data/practiceAreasData'
import {footer} from '../../data/siteData'
import {config} from '../../config/siteConfig'
export default function Footer() {
  const credit = footer.developer_credit
  return <footer className="footer dark"><div className="container">
    <div className="footer__grid">
      <div><Logo/><p>A legal practice committed to professional integrity, legal knowledge and ethical representation.</p></div>
      <div><h2>Quick Links</h2>{navigation.map(item => <Link key={item.route} to={item.route}>{item.label}</Link>)}<Link to="/faq">FAQs</Link></div>
      <div><h2>Practice Areas</h2>{[0,1,3,4,5].map(index => {const area = practiceAreas[index]; return <Link key={area.slug} to={`/practice-areas/${area.slug}`}>{area.name}</Link>})}</div>
      <div><h2>Contact Information</h2><a href={`tel:${advocate.international_contact_number}`}>+91 {advocate.contact_number}</a><span>{advocate.location}</span>{config.demoMode && <a href={`mailto:${advocate.email}`}>{advocate.email}</a>}</div>
    </div>
    <div className="footer__bottom"><span>{footer.copyright.replace('{currentYear}', new Date().getFullYear())}</span><div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms and Conditions</Link><Link to="/disclaimer">Legal Disclaimer</Link></div><a className="footer__credit" href={credit.url} target={credit.target} rel={credit.rel}>{credit.text}</a></div>
  </div></footer>
}
