import './LegalInsightsPreview.css'
import {useId, useState} from 'react'
import {Swiper, SwiperSlide} from 'swiper/react'
import 'swiper/css'
import {articles} from '../../data/articlesData'
import ArticleCard from '../ArticleCard/ArticleCard'
import SectionHeading from '../SectionHeading/SectionHeading'
import Button from '../Button/Button'
export default function LegalInsightsPreview() {
  const [slider, setSlider] = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [locked, setLocked] = useState(true)
  const id = useId()
  return <section className="section insights-preview"><div className="container">
    <SectionHeading>Legal Insights</SectionHeading>
    <Swiper id={id} onSwiper={setSlider} onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} onSlideChange={instance => setActiveSlide(instance.activeIndex)}
      spaceBetween={24} slidesPerView={1} breakpoints={{640:{slidesPerView:2},1000:{slidesPerView:3}}}>
      {articles.slice(0,3).map(article => <SwiperSlide key={article.slug}><ArticleCard article={article}/></SwiperSlide>)}
    </Swiper>
    <div className="insights-preview__actions"><Button to="/legal-insights" variant="dark">Explore Legal Insights</Button>
      {!locked && slider && <div className="insights-preview__controls"><button className="icon-button" aria-controls={id} disabled={activeSlide === 0} onClick={() => slider.slidePrev()}>Previous</button><button className="icon-button" aria-controls={id} disabled={slider.isEnd} onClick={() => slider.slideNext()}>Next</button></div>}
    </div>
  </div></section>
}
