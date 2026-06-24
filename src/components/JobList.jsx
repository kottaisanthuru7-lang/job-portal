import JobCard from './JobCard.jsx'

export default function JobList({ jobs, savedIds, appliedIds, onToggleSave, onOpenDetails }) {
  return (
    <div className="job-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isSaved={savedIds.includes(job.id)}
          isApplied={appliedIds.includes(job.id)}
          onToggleSave={onToggleSave}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </div>
  )
}
