import './LegalApproach.css'
import {values} from '../../data/timelineData'
import SectionHeading from '../SectionHeading/SectionHeading'
export default function LegalApproach() {
  return <section className="section approach dark"><div className="container"><SectionHeading>Approach to Legal Practice</SectionHeading>
    <div className="grid-3">{values.map(([title,text]) => <div key={title} className="approach__item"><h3>{title}</h3><p>{text}</p></div>)}</div>
  </div></section>
}
