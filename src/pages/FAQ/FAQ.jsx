import './FAQ.css'
import {useState} from 'react'
import {faqs,faqCategories} from '../../data/faqData'
import {config} from '../../config/siteConfig'
import {matches} from '../../utils/validators'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterBar from '../../components/FilterBar/FilterBar'
import FAQSection from '../../components/FAQSection/FAQSection'
import EmptyState from '../../components/EmptyState/EmptyState'
const filters = [{name:'category',label:'Category',options:faqCategories}]
const description = 'Common questions about legal documents, procedures and contacting the advocate.'
const guide = [
  ['Write a short chronology', 'List the key events in date order so the background is easy to follow.'],
  ['Identify the main question', 'Write down what you want to understand or resolve and any dates that affect the discussion.'],
  ['Note the available records', 'Keep a private list of notices, agreements or earlier orders related to the issue.'],
]

export default function FAQ() {
  const [query,setQuery] = useState('')
  const [category,setCategory] = useState('')
  const visible = faqs.filter(item => (config.demoMode || !item.demoOnly)
    && (!category || item.category === category) && matches(query,item.question,item.answer,item.category))
  return <><SEO title="Frequently Asked Questions" description={description}/><PageBanner title="Frequently Asked Questions" description={description}/>
    <section className="section faq-page"><div className="container">
      <div className="filter-row"><SearchBar label="Search questions" value={query} onChange={setQuery}/><FilterBar filters={filters} values={{category}} onChange={(_,value) => setCategory(value)}/></div>
      <p className="metadata" aria-live="polite">{visible.length} {visible.length === 1 ? 'question' : 'questions'}</p>
      {visible.length ? <FAQSection items={visible}/> : <EmptyState onClear={() => {setQuery('');setCategory('')}}/>}
    </div></section>
    <ReadingGuide title="Preparing for an Initial Discussion" items={guide}/>
  </>
}
