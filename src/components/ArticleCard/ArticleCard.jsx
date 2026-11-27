import {imageUrl} from '../../data/imagesData'
import './ArticleCard.css'
import {ArrowUpRight} from 'lucide-react'
import {Link} from 'react-router-dom'
import {formatDate} from '../../utils/formatDate'
export default function ArticleCard({article}) {
  return <article className="article-card card">
    <Link to={`/legal-insights/${article.slug}`} tabIndex={-1} aria-hidden="true"><img src={imageUrl(article.image)} alt="" width="750" height="450" loading="lazy"/></Link>
    <div className="article-card__body">
      <p className="eyebrow">{article.category}{article.fictional && ' · Fictional case'}</p>
      <h3><Link to={`/legal-insights/${article.slug}`}>{article.title}</Link></h3>
      <p>{article.summary}</p>
      <p className="metadata">{article.date && <><time dateTime={article.date}>{formatDate(article.date)}</time> · </>}{article.minutes} min read<ArrowUpRight size={17} aria-hidden="true"/></p>
    </div>
  </article>
}
