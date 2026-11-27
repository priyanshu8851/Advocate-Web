import {imageUrl} from '../../data/imagesData'
import './AboutPreview.css'
import {advocate} from '../../data/advocateData'
import SectionHeading from '../SectionHeading/SectionHeading'
import Button from '../Button/Button'
export default function AboutPreview() {
  return <section className="section about-preview"><div className="container split">
    <img className="about-preview__image" src={imageUrl('library')} alt="Illustrative law library with walnut shelving" width="750" height="530" loading="lazy"/>
    <div><SectionHeading>About the Advocate</SectionHeading>
    <p>{advocate.professional_description}</p>
    <Button to="/about" variant="dark">Read the Profile</Button></div>
  </div></section>
}
