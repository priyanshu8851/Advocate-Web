import './HeroSection.css'
import {motion, useReducedMotion} from 'framer-motion'
import {ArrowUpRight, Landmark, MapPin} from 'lucide-react'
import {advocate} from '../../data/advocateData'
import {imageUrl} from '../../data/imagesData'
import Button from '../Button/Button'

export default function HeroSection() {
  const reduceMotion = useReducedMotion()

  return <section className="home-hero dark" aria-labelledby="home-title">
    <div className="container home-hero__grid">
      <motion.div className="home-hero__copy"
        initial={reduceMotion ? false : {opacity: 0, y: 12}}
        animate={{opacity: 1, y: 0}} transition={{duration: .45}}>
        <p className="eyebrow home-hero__eyebrow"><MapPin size={16} aria-hidden="true"/>{advocate.location}</p>
        <h1 id="home-title">{advocate.advocate_name}</h1>
        <p className="home-hero__role">Independent Advocate</p>
        <p className="home-hero__description">Legal research, case preparation and representation, backed by {advocate.experience_years} years in practice and work on numerous High Court matters.</p>
        <div className="home-hero__actions">
          <Button to="/practice-areas">Explore Practice Areas <ArrowUpRight size={17} aria-hidden="true"/></Button>
          <Button to="/contact" variant="outline">Contact</Button>
        </div>
      </motion.div>
      <figure className="home-hero__visual">
        <img src={imageUrl('court')} alt="" width="960" height="1200" fetchPriority="high"/>
        <figcaption>
          <Landmark size={24} aria-hidden="true"/>
          <span><strong>High Court matters</strong><small>Litigation and case preparation</small></span>
        </figcaption>
      </figure>
    </div>
  </section>
}
