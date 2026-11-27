import './TermsConditions.css'
import {policies} from '../../data/policiesData'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
const policy = policies.terms
const description = 'Draft terms for using the informational website.'
export default function TermsConditions() {
  return <><SEO title={policy.title} description={description}/><PageBanner title={policy.title} description={description}/>
    <section className="section policy-terms"><div className="container prose">
      {policy.sections.map(([title,body]) => <div key={title}><h2>{title}</h2><p>{body}</p></div>)}
    </div></section>
  </>
}
