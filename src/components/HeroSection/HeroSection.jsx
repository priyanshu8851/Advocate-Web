import './HeroSection.css'
import {ArrowDownRight, ArrowUpRight, MapPin} from 'lucide-react'
import {motion, useReducedMotion} from 'framer-motion'
import {advocate} from '../../data/advocateData'
import Button from '../Button/Button'

export default function HeroSection() {
  const reduceMotion = useReducedMotion()
  return <section className="home-hero" aria-labelledby="home-title">
    <div className="home-hero__frame">
      <motion.div className="home-hero__copy" initial={reduceMotion ? false : {opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
        <p className="eyebrow home-hero__eyebrow"><MapPin size={15}/>{advocate.firm_name} <span>·</span> {advocate.location}</p>
        <p className="home-hero__overline">Litigation, with purpose.</p>
        <h1 id="home-title">Prepared for<br/><em>the moments</em><br/>that matter.</h1>
        <p className="home-hero__role">Advocate Deepak Bhardwaj</p>
        <p className="home-hero__description">Clear legal guidance and careful representation in criminal law and related proceedings before the Supreme Court of India, Delhi High Court and District Courts across Delhi and NCR.</p>
        <div className="home-hero__actions">
          <Button to="/practice-areas">Explore our services <ArrowUpRight size={17}/></Button>
          <Button to="/about" variant="outline">About the firm</Button>
        </div>
      </motion.div>
      <motion.div className="home-hero__visual" initial={reduceMotion?false:{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.12,ease:[.22,.75,.25,1]}}>
        <img className="home-hero__portrait" src="/Assets/supremecourt.jpeg" alt="Advocate Deepak Bhardwaj outside the Supreme Court of India" width="737" height="1310" fetchPriority="high"/>
        <div className="home-hero__image-shade"/>
        <figure className="home-hero__inset"><img src="/Assets/bombaycourt-optimized.jpg" alt="Advocate Deepak Bhardwaj at the Bombay High Court" width="1400" height="1866"/><figcaption>At the Bombay High Court</figcaption></figure>
        <div className="home-hero__caption"><span>01 / 03</span><span>Delhi · Supreme Court · High Court</span></div>
      </motion.div>
      <a className="home-hero__scroll" href="#practice"><span>Explore the firm</span><ArrowDownRight size={17}/></a>
    </div>
  </section>
}
