import './Disclaimer.css'
import {policies} from '../../data/policiesData'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
const policy = policies.disclaimer
const description = 'The scope and limitations of the website’s general educational information.'
export default function Disclaimer() {
  return <><SEO title={policy.title} description={description}/><PageBanner title={policy.title} description={description}/>
    <section className="section policy-disclaimer"><div className="container prose">
      {policy.sections.map(([title,body]) => <div key={title}><h2>{title}</h2><p>{body}</p></div>)}
    </div></section>
  </>
}
