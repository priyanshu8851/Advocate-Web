import './Team.css'
import {ArrowUpRight, Scale} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'
import {advocate,team} from '../../data/advocateData'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import Button from '../../components/Button/Button'

export default function Team(){
  const reduceMotion=useReducedMotion()
  return <><SEO title="Our Team" description="Meet the advocates at Bhardwaj & Associates, led by Deepak Bhardwaj."/>
    <PageBanner title="The Advocates" eyebrow="Our team" description="A close-knit team bringing care and preparation to every matter."/>
    <section className="team-intro"><motion.div className="team-intro__image" initial={reduceMotion?false:{opacity:0,scale:1.025}} animate={{opacity:1,scale:1}} transition={{duration:.65}}><img src="/Assets/bombaycourt2-optimized.jpg" alt="Advocate Deepak Bhardwaj with fellow advocates outside the Bombay High Court"/><span>Bhardwaj & Associates · Advocates & Solicitors</span></motion.div><motion.div className="team-intro__copy" initial={reduceMotion?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5,delay:.1}}><p className="eyebrow">One chamber. A shared commitment.</p><h2>Thoughtful preparation, together.</h2><p>The advocates at {advocate.firm_name} work together across case review, legal research, drafting and court preparation. We value clear communication, careful attention to the record and respect for each client’s privacy.</p><Button to="/contact" variant="dark">Contact the firm <ArrowUpRight size={17}/></Button></motion.div></section>
    <section className="section team-list"><div className="container"><div className="team-list__heading"><p className="eyebrow">The people</p><h2>Meet our advocates</h2></div><div className="team-grid">{team.map((person,index)=><motion.article className={`team-card${index===0?' team-card--lead':''}`} key={person.name} initial={reduceMotion?false:{opacity:0,y:20}} whileInView={reduceMotion?undefined:{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.48,delay:index*.08}} whileHover={reduceMotion?undefined:{y:-4}}>
      <div className="team-card__monogram"><span>{person.initials}</span><Scale size={19} aria-hidden="true"/></div>
      <div className="team-card__content"><p className="eyebrow">{person.title}</p><h3>{person.name}</h3><p>{person.bio}</p></div>
      <span className="team-card__index">0{index+1}</span>
    </motion.article>)}</div></div></section>
    <section className="team-courts"><div className="container"><p className="eyebrow">Where we appear</p><h2>Ready for the work before the court.</h2><p>Supreme Court of India <span>·</span> Delhi High Court <span>·</span> District Courts across Delhi and NCR</p><Button to="/practice-areas">Explore practice areas</Button></div></section>
  </>
}
