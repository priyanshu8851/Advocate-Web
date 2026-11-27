import './PracticeAreasPreview.css'
import {practiceAreas} from '../../data/practiceAreasData'
import PracticeAreaCard from '../PracticeAreaCard/PracticeAreaCard'
import SectionHeading from '../SectionHeading/SectionHeading'
import Button from '../Button/Button'
export default function PracticeAreasPreview() {
  return <section className="section paper practice-preview"><div className="container">
    <SectionHeading center>Areas of Legal Practice</SectionHeading>
    <div className="grid-3">{practiceAreas.slice(0,3).map(area => <PracticeAreaCard key={area.slug} area={area}/>)}</div>
    <div className="section-actions"><Button to="/practice-areas" variant="dark">View All Practice Areas</Button></div>
  </div></section>
}
