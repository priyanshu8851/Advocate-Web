import './ScrollToTop.css'
import {ChevronUp} from 'lucide-react'
import {useScrollPosition} from '../../hooks/useScrollPosition'
export default function ScrollToTop() {
  const scrolled = useScrollPosition(600)
  if (!scrolled) return null
  return <button type="button" className="scroll-top" aria-label="Back to top" onClick={() => window.scrollTo({top:0})}><ChevronUp/></button>
}
