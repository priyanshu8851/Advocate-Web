import './DisclaimerModal.css'
import {useEffect, useRef, useState} from 'react'
import {Scale} from 'lucide-react'
import {disclaimer} from '../../data/siteData'
import {config} from '../../config/siteConfig'
import Button from '../Button/Button'
const storageKey = 'chambers-disclaimer-v1'
export default function DisclaimerModal() {
  const dialog = useRef(null)
  const [declined, setDeclined] = useState(false)
  useEffect(() => {
    if (!disclaimer.enabled) return
    try { if (sessionStorage.getItem(storageKey)) return } catch {}
    dialog.current.showModal()
  }, [])
  function accept() {
    try {sessionStorage.setItem(storageKey,'accepted')} catch {}
    setDeclined(false)
    dialog.current.close()
    document.getElementById('main-content')?.focus({preventScroll:true})
  }
  return <dialog className="disclaimer-dialog" ref={dialog} aria-labelledby="disclaimer-title" aria-describedby="disclaimer-description" onCancel={event => {event.preventDefault();setDeclined(true)}}>
    <div className="disclaimer-dialog__inner"><Scale size={26} aria-hidden="true"/>
    <h2 id="disclaimer-title">{declined ? 'Website access declined' : disclaimer.heading}</h2>
    <p id="disclaimer-description">{declined ? 'The website will remain closed. You can close this tab or return to the disclaimer.' : disclaimer.content}</p>
    {!declined && config.demoMode && <p className="metadata">This demonstration contains fictional professional information and illustrative portraits.</p>}
    <div className="disclaimer-dialog__actions">{declined ? <Button type="button" variant="outline" onClick={() => setDeclined(false)}>Return to disclaimer</Button> : <>
      <Button type="button" autoFocus onClick={accept}>{disclaimer.accept_button}</Button>
      <Button type="button" variant="outline" onClick={() => setDeclined(true)}>{disclaimer.decline_button}</Button></>}</div></div>
  </dialog>
}
