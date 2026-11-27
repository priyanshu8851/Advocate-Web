import {imageUrl} from '../../data/imagesData'
import './ArticleDetails.css'
import {useParams} from 'react-router-dom'
import {articles} from '../../data/articlesData'
import {formatDate} from '../../utils/formatDate'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import ArticleCard from '../../components/ArticleCard/ArticleCard'
import NotFound from '../NotFound/NotFound'
const crumbs = [{label:'Legal Insights',to:'/legal-insights'}]
export default function ArticleDetails() {
  const {slug} = useParams()
  const article = articles.find(item => item.slug === slug)
  if (!article) return <NotFound/>
  return <><SEO title={article.title} description={article.summary}/><PageBanner title={article.title} description={article.summary} eyebrow={article.fictional ? `${article.category} · Fictional case` : article.category} crumbs={crumbs}/>
    <section className="section article-detail"><div className="container">
      <article className="prose">
        <p className="metadata">{article.author}{article.date && <> · <time dateTime={article.date}>{formatDate(article.date)}</time></>} · {article.minutes} min read</p>
        {article.fictional && <p className="notice">The people and events in this case study are fictional.</p>}
        <img className="detail-cover" src={imageUrl(article.image)} alt="" width="780" height="500"/>
        <nav className="notice" aria-label="Table of contents"><strong>In this article</strong><ol>{article.sections.map(([title],index) => <li key={title}><a href={`#section-${index+1}`}>{title}</a></li>)}</ol></nav>
        {article.sections.map(([title,body],index) => <section key={title}><h2 id={`section-${index+1}`}>{title}</h2><p>{body}</p></section>)}
        <aside className="notice">This article is for general educational information and does not constitute legal advice.</aside>
      </article>
      <div className="related-section"><h2>Related articles</h2><div className="grid-3">{articles.filter(item => item !== article && item.fictional === article.fictional).sort((a,b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0,3).map(item => <ArticleCard key={item.slug} article={item}/>)}</div></div>
    </div></section>
  </>
}
