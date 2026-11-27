import './LegalExperience.css'
import {useState} from 'react'
import {config} from '../../config/siteConfig'
import {matters} from '../../data/legalExperienceData'
import {matches} from '../../utils/validators'
import ReadingGuide from '../../components/ReadingGuide/ReadingGuide'
import SEO from '../../components/SEO/SEO'
import PageBanner from '../../components/PageBanner/PageBanner'
import SearchBar from '../../components/SearchBar/SearchBar'
import FilterBar from '../../components/FilterBar/FilterBar'
import LegalExperienceCard from '../../components/LegalExperienceCard/LegalExperienceCard'
import EmptyState from '../../components/EmptyState/EmptyState'
import {advocate} from '../../data/advocateData'
const filters = [['category','Practice area'],['court','Court'],['year','Year']].map(([name,label]) =>
  ({name,label,options:[...new Set(matters.map(matter => String(matter[name])))].sort()}))
const guide = [
  ['Review the record', 'Read the orders, pleadings and correspondence together to understand what has already happened and which issues are open.'],
  ['Research the questions', 'Identify the points that need legal research and assess how the authorities apply to the facts in the record.'],
  ['Prepare for the hearing', 'Organize the relevant documents, refine the issues and trace requests back to the material that supports them.'],
]

export default function LegalExperience() {
  const [query,setQuery] = useState('')
  const [selections,setSelections] = useState({})
  const visible = matters.filter(item => matches(query,item.title,item.summary,item.category,item.court,item.year,...item.issues)
    && Object.entries(selections).every(([key,value]) => !value || String(item[key]) === value))
  const description = `${advocate.experience_years} years of practice, including work on numerous High Court matters.`
  return <><SEO title="Legal Experience" description={description}/><PageBanner title="Legal Experience" description={description}/>
    <section className="section paper experience-page"><div className="container">
      {config.demoMode ? <>
        <h2>Sample Matters</h2>
        <p>Illustrative examples of legal research, document review and court procedure.</p>
        <div className="filter-row"><SearchBar label="Search legal matters" value={query} onChange={setQuery}/><FilterBar filters={filters} values={selections} onChange={(name,value) => setSelections({...selections,[name]:value})}/></div>
        <p className="metadata" aria-live="polite">{visible.length} illustrative {visible.length === 1 ? 'matter' : 'matters'}</p>
        {visible.length ? <div className="grid-3">{visible.map(item => <LegalExperienceCard key={item.slug} matter={item}/>)}</div>
          : <EmptyState onClear={() => {setQuery('');setSelections({})}}/>}
      </> : <p>{advocate.professional_description}</p>}
    </div></section>
    <ReadingGuide title="Work Behind a High Court Matter" items={guide}/>
  </>
}
