export default function EmptyState({ onClear }) {
  return (
    <div className="empty-state">
      <h3>No openings match your filters</h3>
      <p>Try a different role, location, or clear your filters to see everything again.</p>
      <button type="button" onClick={onClear}>
        Clear filters
      </button>
    </div>
  )
}
