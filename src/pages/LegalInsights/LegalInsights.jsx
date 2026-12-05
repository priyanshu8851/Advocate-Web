import './LegalInsights.css'
import {useState} from 'react'
import {articles} from '../../data/articlesData'
import {matches} from '../../utils/validators'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterBar from '../../components/FilterBar/FilterBar'
import ArticleCard from '../../components/ArticleCard/ArticleCard'
import EmptyState from '../../components/EmptyState/EmptyState'

const categories = [...new Set(articles.map(article=>article.category))]
const filters = [{name:'category',label:'Topic',options:categories}]
const description = 'General legal information on criminal, civil, family and cyber proceedings. This material is educational and is not legal advice.'

export default function LegalInsights() {
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('')
  const visible = articles.filter(article=>(!category||article.category===category)&&matches(query,article.title,article.category,article.summary,...article.sections.flat()))
  return <><SEO title="Legal Insights" description={description}/><PageBanner title="Legal Insights" description={description}/>
    <section className="section paper insights-directory"><div className="container">
      <p>These short guides explain general legal processes and records. The law and procedure that apply depend on the circumstances of each matter.</p>
      <div className="filter-row"><SearchBar label="Search legal guides" value={query} onChange={setQuery}/><FilterBar filters={filters} values={{category}} onChange={(_,value)=>setCategory(value)}/></div>
      <p className="metadata" aria-live="polite">{visible.length} {visible.length===1?'guide':'guides'}</p>
      {visible.length?<div className="grid-3">{visible.map(article=><ArticleCard key={article.slug} article={article}/>)}</div>:<EmptyState onClear={()=>{setQuery('');setCategory('')}}/>}
    </div></section>
  </>
}
