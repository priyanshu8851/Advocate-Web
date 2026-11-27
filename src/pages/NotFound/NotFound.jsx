import './NotFound.css'
import {Scale} from 'lucide-react'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import Button from '../../components/Button/Button'
export default function NotFound() {
  return <><SEO title="Page Not Found" description="The requested page could not be found."/><PageBanner title="Page Not Found"/>
    <section className="section not-found"><div className="container"><div className="not-found__illustration"><Scale size={68} strokeWidth={1.1} aria-hidden="true"/><span>404</span></div>
      <p>The address may have changed, or the page may be unavailable.</p><Button variant="dark" to="/">Back to Home</Button>
    </div></section>
  </>
}
