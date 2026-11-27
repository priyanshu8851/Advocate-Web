import './Pagination.css'
export default function Pagination({current, total, onChange}) {
  if (total < 2) return null
  return <nav className="pagination" aria-label="Article pages">
    <button type="button" disabled={current === 1} onClick={() => onChange(current-1)}>Previous</button>
    {Array.from({length:total}, (_,i) => i+1).map(page => <button type="button" key={page} aria-label={`Page ${page}`} aria-current={page === current ? 'page' : undefined} onClick={() => onChange(page)}>{page}</button>)}
    <button type="button" disabled={current === total} onClick={() => onChange(current+1)}>Next</button>
  </nav>
}
