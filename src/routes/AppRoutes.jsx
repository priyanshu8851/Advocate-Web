import {lazy, Suspense} from 'react'
import {Navigate, Outlet, Route, Routes} from 'react-router-dom'
import MainLayout from '../layouts/MainLayout/MainLayout'
import Loader from '../components/Loader/Loader'
const Home = lazy(() => import('../pages/Home/Home'))
const About = lazy(() => import('../pages/About/About'))
const PracticeAreas = lazy(() => import('../pages/PracticeAreas/PracticeAreas'))
const PracticeAreaDetails = lazy(() => import('../pages/PracticeAreaDetails/PracticeAreaDetails'))
const LegalExperience = lazy(() => import('../pages/LegalExperience/LegalExperience'))
const LegalExperienceDetails = lazy(() => import('../pages/LegalExperienceDetails/LegalExperienceDetails'))
const LegalInsights = lazy(() => import('../pages/LegalInsights/LegalInsights'))
const ArticleDetails = lazy(() => import('../pages/ArticleDetails/ArticleDetails'))
const FAQ = lazy(() => import('../pages/FAQ/FAQ'))
const Contact = lazy(() => import('../pages/Contact/Contact'))
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy/PrivacyPolicy'))
const TermsConditions = lazy(() => import('../pages/TermsConditions/TermsConditions'))
const Disclaimer = lazy(() => import('../pages/Disclaimer/Disclaimer'))
const NotFound = lazy(() => import('../pages/NotFound/NotFound'))
export default function AppRoutes() {
  return <Routes><Route element={<MainLayout/>}>
    <Route index element={<Suspense fallback={<Loader/>}><Home/></Suspense>}/>
    <Route element={<Suspense fallback={<Loader/>}><Outlet/></Suspense>}>
      <Route path="our-team" element={<Navigate to="/about" replace/>}/>
      {[
        ['about',About],['practice-areas',PracticeAreas],['practice-areas/:slug',PracticeAreaDetails],
        ['legal-experience',LegalExperience],['legal-experience/:slug',LegalExperienceDetails],
        ['legal-insights',LegalInsights],['legal-insights/:slug',ArticleDetails],['faq',FAQ],['contact',Contact],
        ['privacy-policy',PrivacyPolicy],['terms-and-conditions',TermsConditions],['disclaimer',Disclaimer],['*',NotFound],
      ].map(([path,Page]) => <Route key={path} path={path} element={<Page/>}/>)}
    </Route>
  </Route></Routes>
}
