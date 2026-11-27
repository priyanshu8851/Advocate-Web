import {useId} from 'react'
import './FilterBar.css'
export default function FilterBar({filters, values, onChange}) {
  const prefix = useId()
  return <div className="filter-bar">{filters.map(({name, label, options}) => {
    const id = `${prefix}-${name}`
    return <div className="filter-bar__field" key={name}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={values[name] ?? ''} onChange={event => onChange(name,event.target.value)}>
        <option value="">All</option>{options.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  })}</div>
}
