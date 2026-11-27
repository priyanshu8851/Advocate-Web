import './SearchBar.css'
import {Search} from 'lucide-react'
export default function SearchBar({label, value, onChange}) {
  return <label className="search-bar"><span>{label}</span><span className="search-bar__field"><Search size={18} aria-hidden="true"/><input type="search" value={value} placeholder="Type to search" onChange={event => onChange(event.target.value)}/></span></label>
}
