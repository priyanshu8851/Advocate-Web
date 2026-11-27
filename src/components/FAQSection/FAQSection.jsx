import './FAQSection.css'
import {useId, useState} from 'react'
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion'
import {ChevronDown} from 'lucide-react'
import {faqs} from '../../data/faqData'
function FAQItem({item}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const reduceMotion = useReducedMotion()
  return <div className="faq-item"><h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{item.question}<ChevronDown size={19}/></button></h3>
    <div id={id} aria-hidden={!open}><AnimatePresence initial={false}>{open && <motion.div className="faq-item__answer" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduceMotion ? 0 : .28}}><p>{item.answer}</p></motion.div>}</AnimatePresence></div>
  </div>
}
export default function FAQSection({items = faqs}) {
  return <div className="faq-list">{items.map(item => <FAQItem key={item.question} item={item}/>)}</div>
}
