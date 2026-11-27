import './Contact.css'
import {Clock3, Mail, MapPin, Phone} from 'lucide-react'
import {advocate,office} from '../../data/advocateData'
import {form} from '../../data/siteData'
import {config} from '../../config/siteConfig'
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
      <div className="contact-layout__info"><h2>Office information</h2><dl>
        <div><dt><Phone size={18}/> Telephone</dt><dd><a href={`tel:${advocate.international_contact_number}`}>+91 {advocate.contact_number}</a></dd></div>
        {config.demoMode && <div><dt><Mail size={18}/> Demo email</dt><dd><a href={`mailto:${advocate.email}`}>{advocate.email}</a></dd></div>}
        <div><dt><MapPin size={18}/> {config.demoMode ? 'Demo office address' : 'Location'}</dt><dd>{config.demoMode ? office.address : advocate.location}</dd></div>
        {config.demoMode && <div><dt><Clock3 size={18}/> Opening hours</dt><dd>{office.hours}</dd></div>}
      </dl>
      <p className="metadata">{form.privacy_notice}</p></div>
      {config.enableDemoEnquiryForm && <EnquiryForm/>}
    </div></section>
    <ReadingGuide title="Before Making an Enquiry" items={guide}/>
  </>
}
