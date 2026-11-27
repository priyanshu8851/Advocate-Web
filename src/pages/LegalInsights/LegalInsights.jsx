import './LegalInsights.css'
import {useState} from 'react'
import {ArrowUpRight} from 'lucide-react'
import {caseArticles, guides} from '../../data/articlesData'
import {imageUrl} from '../../data/imagesData'
import {matches} from '../../utils/validators'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterBar from '../../components/FilterBar/FilterBar'
import ArticleCard from '../../components/ArticleCard/ArticleCard'
import EmptyState from '../../components/EmptyState/EmptyState'
import Button from '../../components/Button/Button'

const filters = [{name: 'category', label: 'Topic', options: [...new Set(caseArticles.map(article => article.category))]}]
const description = 'Explore fictional Indian case studies on digital disputes, property, consumer issues and public decisions.'
const [featured] = caseArticles

export default function LegalInsights() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const visible = caseArticles.filter(article => (!category || category === article.category)
    && matches(query, article.title, article.category, article.summary, ...article.sections.flat()))

  return <>
    <SEO title="Legal Insights" description={description}/>
    <PageBanner title="Legal Insights" description={description}/>
    <section className="section insights-feature">
      <div className="container">
        <div className="insights-feature__panel dark">
          <div className="insights-feature__copy">
            <p className="eyebrow">Featured fictional case</p>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <Button to={`/legal-insights/${featured.slug}`}>Read the Case <ArrowUpRight size={18} aria-hidden="true"/></Button>
          </div>
          <img src={imageUrl(featured.image)} alt="" width="750" height="450"/>
        </div>
      </div>
    </section>
    <section className="section paper insights-directory" aria-labelledby="case-library-title">
      <div className="container">
        <h2 id="case-library-title">Case Study Library</h2>
        <p>The people, events and disputes in this collection are fictional.</p>
        <div className="filter-row">
          <SearchBar label="Search case studies" value={query} onChange={setQuery}/>
          <FilterBar filters={filters} values={{category}} onChange={(_, value) => setCategory(value)}/>
        </div>
        <p className="metadata" aria-live="polite">{visible.length} {visible.length === 1 ? 'case study' : 'case studies'}</p>
        {visible.length ? <div className="grid-3">{visible.map(article => <ArticleCard key={article.slug} article={article}/>)}</div>
          : <EmptyState onClear={() => {setQuery(''); setCategory('')}}/>}
      </div>
    </section>
    <section className="section">
      <div className="container">
        <details className="insights-guides">
          <summary>Browse legal guides</summary>
          <div className="grid-3">{guides.map(article => <ArticleCard key={article.slug} article={article}/>)}</div>
        </details>
      </div>
    </section>
  </>
}
