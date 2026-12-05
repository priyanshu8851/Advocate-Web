import {MessageCircle, Phone} from 'lucide-react'
import './WhatsAppButton.css'

const phone = '919810376864'
const message = 'Hello, I would like to make a legal enquiry.'

export default function WhatsAppButton() {
  return <a className="whatsapp-float" href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" aria-label="Contact Advocate Deepak Bhardwaj on WhatsApp">
    <span className="whatsapp-float__icon" aria-hidden="true"><MessageCircle size={27}/><Phone size={12}/></span>
  </a>
}
