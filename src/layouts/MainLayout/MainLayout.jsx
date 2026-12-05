import {Outlet} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop'
import DisclaimerModal from '../../components/DisclaimerModal/DisclaimerModal'
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton'
import {config} from '../../config/siteConfig'
import {useScrollToTop} from '../../hooks/useScrollToTop'
import './MainLayout.css'
export default function MainLayout() {
  useScrollToTop()
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Header/>
    {config.showDemoBanner && <div className="demo-banner"><div className="container"><strong>Demonstration website</strong><span>Portrait and sample matters are illustrative.</span></div></div>}
    <main id="main-content" tabIndex={-1}><Outlet/></main>
    <Footer/><ScrollToTop/><WhatsAppButton/><DisclaimerModal/><Toaster position="top-center"/>
  </>
}
