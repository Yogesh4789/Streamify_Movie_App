function Loader() {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <span className="loader" />
      <p className="status">Loading movies...</p>
    </div>
  )
}

export default Loader
