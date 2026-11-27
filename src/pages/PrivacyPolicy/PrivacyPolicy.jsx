import './PrivacyPolicy.css'
import {policies} from '../../data/policiesData'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
const policy = policies.privacy
const description = 'Draft information about the demo enquiry, browser storage and external requests.'
export default function PrivacyPolicy() {
  return <><SEO title={policy.title} description={description}/><PageBanner title={policy.title} description={description}/>
    <section className="section policy-privacy"><div className="container prose">
      {policy.sections.map(([title,body]) => <div key={title}><h2>{title}</h2><p>{body}</p></div>)}
    </div></section>
  </>
}
