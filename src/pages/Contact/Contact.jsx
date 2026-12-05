import './Contact.css'
import {Mail, MapPin, Phone} from 'lucide-react'
import {advocate,office} from '../../data/advocateData'
import {form} from '../../data/siteData'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import EnquiryForm from '../../components/EnquiryForm/EnquiryForm'
const description = `Contact details for ${advocate.advocate_name}.`
const guide = [
  ['Summarize the issue', 'A short description of the subject and the general kind of assistance you are seeking is enough for a first enquiry.'],
  ['Mention upcoming dates', 'Include the date of any scheduled hearing or meeting when it is relevant to your enquiry.'],
  ['Keep documents private', 'Keep documents and sensitive personal details out of a website message. Use the phone number listed above for contact.'],
]

export default function Contact() {
  return <><SEO title="Contact" description={description}/><PageBanner title="Contact" description={description}/>
    <section className="section paper"><div className="container contact-layout">
      <div className="contact-layout__info"><h2>Enquiries</h2><dl>
        <div><dt><Phone size={18}/> Telephone / WhatsApp</dt><dd><a href={`tel:${advocate.international_contact_number}`}>+91 {advocate.contact_number}</a></dd></div>
        <div><dt><Mail size={18}/> Email</dt><dd><a href={`mailto:${advocate.email}`}>{advocate.email}</a></dd></div>
        <div><dt><MapPin size={18}/> Location</dt><dd>{office.address}</dd></div>
        <div><dt>Practice</dt><dd>{advocate.firm_name}<br/>Advocate Deepak Bhardwaj</dd></div>
      </dl>
      <p className="metadata">{form.privacy_notice}</p></div>
      <EnquiryForm/>
    </div></section>
    <ReadingGuide title="Before Making an Enquiry" items={guide}/>
  </>
}
