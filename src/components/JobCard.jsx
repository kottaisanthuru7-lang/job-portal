import { Bookmark, MapPin, Clock, CheckCircle2 } from 'lucide-react'

export default function JobCard({ job, isSaved, isApplied, onToggleSave, onOpenDetails }) {
  const initial = job.company.charAt(0)

  return (
    <div className="job-card" onClick={() => onOpenDetails(job.id)}>
      <button
        type="button"
        className={`bookmark-fold ${isSaved ? 'saved' : ''}`}
        aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
        onClick={(e) => {
          e.stopPropagation()
          onToggleSave(job.id)
        }}
      >
        <Bookmark size={14} className="bookmark-icon" fill={isSaved ? 'currentColor' : 'none'} />
      </button>

      <div className="job-card-top">
        <div className="company-avatar">{initial}</div>
        <div>
          <div className="job-title">{job.title}</div>
          <div className="job-company">{job.company}</div>
        </div>
      </div>

      <div className="job-meta-row">
        <span className={`meta-chip type-badge type-${job.type}`}>{job.type}</span>
        <span className="meta-chip">
          <MapPin size={12} /> {job.location}
        </span>
      </div>

      <div className="job-salary">{job.salary}</div>

      <div className="skill-chips">
        {job.skills.slice(0, 3).map((skill) => (
          <span className="skill-chip" key={skill}>{skill}</span>
        ))}
        {job.skills.length > 3 && (
          <span className="skill-chip">+{job.skills.length - 3} more</span>
        )}
      </div>

      <div className="job-card-footer">
        {isApplied ? (
          <span className="applied-tag">
            <CheckCircle2 size={14} /> Applied
          </span>
        ) : (
          <span className="deadline-text">
            <Clock size={12} /> Apply by {job.deadline}
          </span>
        )}
        <button
          type="button"
          className="view-details-btn"
          onClick={(e) => {
            e.stopPropagation()
            onOpenDetails(job.id)
          }}
        >
          View details
        </button>
      </div>
    </div>
  )
}
