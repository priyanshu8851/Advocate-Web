import './PracticeAreaExplorer.css'
import {useEffect, useRef, useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import {ArrowUpRight, Building2, ChevronRight, Handshake, House, Landmark, Scale, Shield, ShieldCheck, Users, X} from 'lucide-react'
import {Link} from 'react-router-dom'
import {practiceAreas} from '../../data/practiceAreasData'
import SectionHeading from '../SectionHeading/SectionHeading'

const icons={Building2,Handshake,House,Landmark,Scale,Shield,ShieldCheck,Users}

export default function PracticeAreaExplorer({areas=practiceAreas,heading='Focused legal services',eyebrow='Areas of practice',showAllLink=false}) {
  const [selected,setSelected]=useState(null)
  const dialog=useRef(null)
  const reduceMotion=useReducedMotion()
  useEffect(()=>{
    if(selected&&!dialog.current.open) dialog.current.showModal()
    if(!selected&&dialog.current.open) dialog.current.close()
  },[selected])
  function close(){setSelected(null)}
  return <section className="section service-explorer" id="practice">
    <div className="container">
      <div className="service-explorer__top"><SectionHeading eyebrow={eyebrow}>{heading}</SectionHeading>{showAllLink&&<Link className="service-explorer__all" to="/practice-areas">All practice areas <ArrowUpRight size={17}/></Link>}</div>
      <motion.div className="service-grid" initial={reduceMotion?false:'hidden'} whileInView={reduceMotion?undefined:'visible'} viewport={{once:true,amount:.12}} variants={{hidden:{opacity:1},visible:{transition:{staggerChildren:.055}}}}>{areas.map((area,index)=>{const Icon=icons[area.icon]||Scale;return <motion.button className="service-tile" key={area.slug} type="button" onClick={()=>setSelected(area)} aria-haspopup="dialog" variants={{hidden:{opacity:0,y:18},visible:{opacity:1,y:0}}} transition={{duration:.42,ease:[.22,.75,.25,1]}} whileHover={reduceMotion?undefined:{y:-4}} whileTap={reduceMotion?undefined:{scale:.99}}>
        <span className="service-tile__top"><span className="service-tile__number">0{index+1}</span><Icon size={21} strokeWidth={1.5}/></span>
        <span className="service-tile__name">{area.name}</span>
        <span className="service-tile__summary">{area.summary}</span>
        <span className="service-tile__open">View service <ChevronRight size={16}/></span>
      </motion.button>})}</motion.div>
    </div>
    <dialog className="service-dialog" ref={dialog} aria-labelledby="service-dialog-title" onCancel={event=>{event.preventDefault();close()}} onClose={close} onClick={event=>{if(event.target===dialog.current)close()}}>
      {selected&&<article className="service-dialog__panel"><button className="service-dialog__close" type="button" onClick={()=>dialog.current.close()} aria-label="Close service details"><X size={20}/></button><div className="service-dialog__image"><img src={`/Assets/${encodeURIComponent(selected.image)}`} alt={`${selected.name} practice at Bhardwaj & Associates`}/><span>Bhardwaj & Associates <i>·</i> Delhi</span></div>
        <div className="service-dialog__body">
          <p className="eyebrow">Practice area</p><h2 id="service-dialog-title">{selected.name}</h2><p className="service-dialog__summary">{selected.overview}</p>
          <h3>How we can assist</h3><p>{selected.serviceIntro}</p>
          <ul>{selected.services.map(item=><li key={item}>{item}</li>)}</ul>
          {selected.sections.map(section=><section className="service-dialog__detail" key={section.title}><h3>{section.title}</h3><p>{section.text}</p></section>)}
          <h3>Our approach</h3><ul>{selected.approach.map(item=><li key={item}>{item}</li>)}</ul>
          <h3>Starting a review</h3><p>{selected.procedure}</p>
          <Link className="button button--dark" to={`/practice-areas/${selected.slug}`} onClick={()=>dialog.current.close()}>Read the full overview <ArrowUpRight size={17}/></Link>
        </div>
      </article>}
    </dialog>
  </section>
}
