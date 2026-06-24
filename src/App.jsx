import { useState, useEffect, useMemo } from 'react'
import { JOBS, CATEGORIES, JOB_TYPES } from './data/jobs.js'
import { loadState, persistState } from './utils/storage.js'
import Header from './components/Header.jsx'
import FilterBar from './components/FilterBar.jsx'
import JobList from './components/JobList.jsx'
import EmptyState from './components/EmptyState.jsx'
import LoadingState from './components/LoadingState.jsx'
import JobDetailsModal from './components/JobDetailsModal.jsx'
import './App.css'

const DEFAULT_FILTERS = {
  search: '',
  category: 'All',
  location: 'All',
  type: 'All',
  savedOnly: false,
}

export default function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [selectedJobId, setSelectedJobId] = useState(null)

  // saved + applied job ids, restored from localStorage once on mount
  const [persisted, setPersisted] = useState(() => loadState())

  // ---- FETCH JOBS -------------------------------------------------------
  // Simulates a network request. To wire up a real API, replace the
  // setTimeout block below with something like:
  //   fetch('https://your-api.com/jobs')
  //     .then((res) => res.json())
  //     .then((data) => setJobs(data))
  //     .finally(() => setLoading(false))
  useEffect(() => {
    let isMounted = true
    setLoading(true)
    const timer = setTimeout(() => {
      if (isMounted) {
        setJobs(JOBS)
        setLoading(false)
      }
    }, 600)
    return () => {
      isMounted = false
      clearTimeout(timer)
    }
  }, [])

  // persist saved/applied jobs whenever they change
  useEffect(() => {
    persistState(persisted)
  }, [persisted])

  const locations = useMemo(
    () => [...new Set(jobs.map((j) => j.location))].sort(),
    [jobs]
  )

  const filteredJobs = useMemo(() => {
    const search = filters.search.trim().toLowerCase()
    return jobs.filter((job) => {
      if (filters.savedOnly && !persisted.saved.includes(job.id)) return false
      if (filters.category !== 'All' && job.category !== filters.category) return false
      if (filters.location !== 'All' && job.location !== filters.location) return false
      if (filters.type !== 'All' && job.type !== filters.type) return false
      if (search) {
        const haystack = `${job.title} ${job.company}`.toLowerCase()
        if (!haystack.includes(search)) return false
      }
      return true
    })
  }, [jobs, filters, persisted.saved])

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS)
  }

  function handleToggleSave(jobId) {
    setPersisted((prev) => {
      const isSaved = prev.saved.includes(jobId)
      return {
        ...prev,
        saved: isSaved ? prev.saved.filter((id) => id !== jobId) : [...prev.saved, jobId],
      }
    })
  }

  function handleApply(jobId) {
    setPersisted((prev) =>
      prev.applied.includes(jobId) ? prev : { ...prev, applied: [...prev.applied, jobId] }
    )
  }

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || null

  return (
    <div className="app-shell">
      <Header totalJobs={jobs.length} savedCount={persisted.saved.length} />

      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        categories={CATEGORIES}
        locations={locations}
        types={JOB_TYPES}
        onClear={handleClearFilters}
        resultCount={loading ? 0 : filteredJobs.length}
      />

      {loading ? (
        <LoadingState />
      ) : filteredJobs.length === 0 ? (
        <EmptyState onClear={handleClearFilters} />
      ) : (
        <JobList
          jobs={filteredJobs}
          savedIds={persisted.saved}
          appliedIds={persisted.applied}
          onToggleSave={handleToggleSave}
          onOpenDetails={setSelectedJobId}
        />
      )}

      {selectedJob && (
        <JobDetailsModal
          job={selectedJob}
          isSaved={persisted.saved.includes(selectedJob.id)}
          isApplied={persisted.applied.includes(selectedJob.id)}
          onClose={() => setSelectedJobId(null)}
          onToggleSave={handleToggleSave}
          onApply={handleApply}
        />
      )}

      <footer className="site-footer">CampusBoard — built with React &amp; Vite</footer>
    </div>
  )
}
