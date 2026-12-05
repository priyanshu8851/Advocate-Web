import './Footer.css'
import {Link} from 'react-router-dom'
import {Logo} from '../Header/Header'
import {advocate} from '../../data/advocateData'
import {navigation} from '../../data/navigationData'
import {practiceAreas} from '../../data/practiceAreasData'
export default function Footer() {
  return <footer className="footer dark"><div className="container">
    <div className="footer__grid">
      <div><Logo/><p>Delhi-based litigation practice led by Advocate Deepak Bhardwaj, focused on criminal law and related court proceedings.</p></div>
      <div><h2>Quick Links</h2>{navigation.map(item => <Link key={item.route} to={item.route}>{item.label}</Link>)}<Link to="/faq">FAQs</Link></div>
      <div><h2>Practice Areas</h2>{practiceAreas.slice(0,5).map(area => <Link key={area.slug} to={`/practice-areas/${area.slug}`}>{area.name}</Link>)}</div>
      <div><h2>Contact Information</h2><span>{advocate.location}</span><a href={`tel:${advocate.international_contact_number}`}>+91 {advocate.contact_number}</a><a href={`mailto:${advocate.email}`}>{advocate.email}</a><Link to="/contact">Make an enquiry</Link></div>
    </div>
    <div className="footer__bottom"><span>Copyright © {new Date().getFullYear()} {advocate.firm_name}. All rights reserved.</span><div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms and Conditions</Link><Link to="/disclaimer">Legal Disclaimer</Link></div></div>
  </div></footer>
}
