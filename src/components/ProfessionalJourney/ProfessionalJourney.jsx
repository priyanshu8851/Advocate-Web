import './ProfessionalJourney.css'
import {motion, useReducedMotion} from 'framer-motion'
import {timeline} from '../../data/timelineData'
import {config} from '../../config/siteConfig'
import SectionHeading from '../SectionHeading/SectionHeading'
export default function ProfessionalJourney() {
  const reduceMotion = useReducedMotion()
  if (!config.demoMode) return null
  return <section className="section journey"><div className="container">
    <SectionHeading eyebrow="Illustrative timeline">Professional Journey</SectionHeading>
    <motion.ol className="journey__list" initial={reduceMotion ? false : {opacity: 0, y: 8}} whileInView={{opacity: 1, y: 0}} viewport={{once:true}} transition={{duration:.4}}>
      {timeline.map(item => <li key={item.year}><span>{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
    </motion.ol>
  </div></section>
}
