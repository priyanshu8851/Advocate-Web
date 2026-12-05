import './AboutPreview.css'
import {advocate} from '../../data/advocateData'
import SectionHeading from '../SectionHeading/SectionHeading'
import Button from '../Button/Button'
import Reveal from '../Reveal/Reveal'
export default function AboutPreview() {
  return <section className="section about-preview"><Reveal className="container split">
    <img className="about-preview__image" src="/Assets/bombaycourt-optimized.jpg" alt="Advocate Deepak Bhardwaj outside a High Court building with fellow advocates" width="1400" height="1866" loading="lazy"/>
    <div><SectionHeading>About the Advocate</SectionHeading>
    <p>{advocate.professional_description}</p>
    <Button to="/about" variant="dark">Read the Profile</Button></div>
  </Reveal></section>
}
