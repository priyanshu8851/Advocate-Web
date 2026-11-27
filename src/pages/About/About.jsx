import './About.css'
import {imageUrl} from '../../data/imagesData'
import {advocate} from '../../data/advocateData'
import {config} from '../../config/siteConfig'
import PageBanner from '../../components/PageBanner/PageBanner'
import Button from '../../components/Button/Button'
import LegalApproach from '../../components/LegalApproach/LegalApproach'
import ContactBanner from '../../components/ContactBanner/ContactBanner'
import SEO from '../../components/SEO/SEO'

const description = `${advocate.experience_years} years of legal practice and experience with High Court matters.`

export default function About() {
  return <>
    <SEO title="About" description={description}/>
    <PageBanner title="About the Advocate" description={description}/>
    <section className="section">
      <div className={`container about-page${config.demoMode ? ' split' : ''}`}>
        {config.demoMode && <figure>
          <img src={imageUrl('advocate')} alt="Illustrative portrait for the advocate profile" width="960" height="1200"/>
          <figcaption className="metadata">Illustrative portrait</figcaption>
        </figure>}
        <div className="about-page__copy">
          <h2>{advocate.advocate_name}</h2>
          <p className="metadata">Independent advocate · {advocate.location}</p>
          <p>{advocate.professional_description}</p>
          <Button to="/legal-experience" variant="dark">Legal Experience</Button>
        </div>
      </div>
    </section>
    <LegalApproach/>
    <ContactBanner/>
  </>
}
