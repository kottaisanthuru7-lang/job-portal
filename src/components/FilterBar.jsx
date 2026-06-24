import { Search } from 'lucide-react'

export default function FilterBar({
  filters,
  onFilterChange,
  categories,
  locations,
  types,
  onClear,
  resultCount,
}) {
  const hasActiveFilters =
    filters.search ||
    filters.category !== 'All' ||
    filters.location !== 'All' ||
    filters.type !== 'All' ||
    filters.savedOnly

  return (
    <>
      <div className="filter-bar">
        <div className="filter-field search-field">
          <label htmlFor="job-search">Search</label>
          <div className="input-with-icon">
            <Search size={16} />
            <input
              id="job-search"
              type="text"
              placeholder="Job title or company"
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-field">
          <label htmlFor="job-role">Role</label>
          <select
            id="job-role"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
          >
            <option value="All">All roles</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="job-location">Location</label>
          <select
            id="job-location"
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
          >
            <option value="All">All locations</option>
            {locations.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="job-type">Type</label>
          <select
            id="job-type"
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
          >
            <option value="All">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div
          className={`toggle-field ${filters.savedOnly ? 'active' : ''}`}
          onClick={() => onFilterChange('savedOnly', !filters.savedOnly)}
          role="checkbox"
          aria-checked={filters.savedOnly}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onFilterChange('savedOnly', !filters.savedOnly)
            }
          }}
        >
          <span className="toggle-switch" />
          <span className="toggle-label">Saved only</span>
        </div>

        {hasActiveFilters && (
          <button className="clear-btn" onClick={onClear} type="button">
            Clear filters
          </button>
        )}
      </div>

      <div className="results-count">
        {resultCount} {resultCount === 1 ? 'opening' : 'openings'} match your filters
      </div>
    </>
  )
}
