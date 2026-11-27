import {useEffect, useState} from 'react'
export function useScrollPosition(threshold) {
  const [scrolled,setScrolled] = useState(() => window.scrollY > threshold)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll',update,{passive:true})
    update()
    return () => window.removeEventListener('scroll',update)
  },[threshold])
  return scrolled
}
