import './Header.css'
import {useEffect, useRef, useState} from 'react'
import {Link, NavLink, useLocation} from 'react-router-dom'
import {Menu, Scale, X} from 'lucide-react'
import {navigation} from '../../data/navigationData'
import {advocate} from '../../data/advocateData'
import Button from '../Button/Button'

const primaryNavigation = navigation.filter(item => item.route !== '/contact')
export function Logo({onClick}) {
  return <Link to="/" className="brand" onClick={onClick} aria-label={`${advocate.advocate_name} home`}>
    <span className="brand__mark"><Scale size={25} aria-hidden="true"/></span>
    <span className="brand__name">{advocate.firm_name}<small>Advocates & Solicitors</small></span>
  </Link>
}
export default function Header() {
  const [open, setOpen] = useState(false)
  const drawer = useRef(null)
  const location = useLocation()
  useEffect(() => { setOpen(false) }, [location])
  useEffect(() => {
    if (!open) return
    drawer.current.showModal()
    return () => drawer.current?.close()
  }, [open])
  return <header className="header">
    <div className="header__main">
      <Logo/>
      <nav className="header__nav" aria-label="Main navigation">{primaryNavigation.map(item => <NavLink end={item.route === '/'} key={item.route} to={item.route}>{item.label}</NavLink>)}</nav>
      <Button className="header__action" variant="dark" to="/contact">Contact</Button>
      <button className="header__toggle" type="button" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu/></button>
    </div>
    <dialog ref={drawer} className="header__drawer" aria-label="Navigation menu" onCancel={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) setOpen(false) }}>
      <div className="header__drawer-inner"><div className="header__drawer-head"><Logo onClick={() => setOpen(false)}/><button className="icon-button" aria-label="Close navigation" onClick={() => setOpen(false)}><X/></button></div>
      <nav aria-label="Mobile navigation">{primaryNavigation.map(item => <NavLink key={item.route} end={item.route === '/'} to={item.route} onClick={() => setOpen(false)}>{item.label}</NavLink>)}</nav>
      <Button variant="dark" to="/contact" onClick={() => setOpen(false)}>Contact</Button></div>
    </dialog>
  </header>
}
