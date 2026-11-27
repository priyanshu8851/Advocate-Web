import './ContactBanner.css'
import Button from '../Button/Button'
export default function ContactBanner() {
  return <section className="contact-banner dark"><div className="container contact-banner__inner">
    <div><h2>Contact the Advocate</h2></div><Button to="/contact">Contact Information</Button>
  </div></section>
}
