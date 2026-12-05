import {motion,useReducedMotion} from 'framer-motion'

export default function Reveal({children,className,delay=0,amount=.16,once=true}){
  const reduceMotion=useReducedMotion()
  return <motion.div className={className} initial={reduceMotion?false:{opacity:0,y:18}} whileInView={reduceMotion?undefined:{opacity:1,y:0}} viewport={{once,amount}} transition={{duration:.52,delay,ease:[.22,.75,.25,1]}}>
    {children}
  </motion.div>
}
