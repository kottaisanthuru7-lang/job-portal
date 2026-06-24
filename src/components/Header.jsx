export default function Header({ totalJobs, savedCount }) {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-mark">CB</div>
        <div>
          <div className="brand-name">CampusBoard</div>
          <div className="brand-tagline">Job &amp; internship listings for the placement cell</div>
        </div>
      </div>

      <div className="header-stats">
        <div className="stat">
          <div className="stat-value">{totalJobs}</div>
          <div className="stat-label">Open roles</div>
        </div>
        <div className="stat">
          <div className="stat-value">{savedCount}</div>
          <div className="stat-label">Saved</div>
        </div>
      </div>
    </header>
  )
}
