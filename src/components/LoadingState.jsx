export default function LoadingState({ count = 6 }) {
  return (
    <div className="skeleton-grid" aria-live="polite" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i} />
      ))}
    </div>
  )
}
