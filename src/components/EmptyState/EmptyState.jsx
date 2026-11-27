import './EmptyState.css'
export default function EmptyState({children = 'No results match your filters.', onClear}) {
  return <div className="empty-state" role="status"><p>{children}</p>{onClear && <button className="icon-button" type="button" onClick={onClear}>Clear filters</button>}</div>
}
