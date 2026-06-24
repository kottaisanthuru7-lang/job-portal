import { useEffect } from 'react'
import { X, Bookmark, MapPin, Briefcase, Clock, CheckCircle2 } from 'lucide-react'

export default function JobDetailsModal({ job, isSaved, isApplied, onClose, onToggleSave, onApply }) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!job) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="modal-header">
          <div className="company-avatar" style={{ width: 48, height: 48, fontSize: '1.1rem' }}>
            {job.company.charAt(0)}
          </div>
          <div>
            <div className="modal-title">{job.title}</div>
            <div className="modal-company">{job.company}</div>
          </div>
        </div>

        <div className="modal-meta-grid">
          <div className="modal-meta-item">
            <div className="label"><MapPin size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />Location</div>
            <div className="value">{job.location}</div>
          </div>
          <div className="modal-meta-item">
            <div className="label"><Briefcase size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />Type</div>
            <div className="value">{job.type}</div>
          </div>
          <div className="modal-meta-item">
            <div className="label">Salary</div>
            <div className="value">{job.salary}</div>
          </div>
          <div className="modal-meta-item">
            <div className="label"><Clock size={11} style={{ verticalAlign: '-1px', marginRight: 3 }} />Apply by</div>
            <div className="value">{job.deadline}</div>
          </div>
        </div>

        <div className="modal-section">
          <h4>About the role</h4>
          <p>{job.summary}</p>
        </div>

        <div className="modal-section">
          <h4>Responsibilities</h4>
          <ul>
            {job.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Requirements</h4>
          <ul>
            {job.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Skills</h4>
          <div className="skill-chips">
            {job.skills.map((skill) => (
              <span className="skill-chip" key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={isApplied}
            onClick={() => onApply(job.id)}
          >
            {isApplied ? (
              <>
                <CheckCircle2 size={16} /> Application submitted
              </>
            ) : (
              'Apply now'
            )}
          </button>
          <button
            type="button"
            className={`btn-secondary ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSave(job.id)}
          >
            <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
