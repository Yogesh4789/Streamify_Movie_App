function MovieCard({ movie, genreLabel }) {
  const fallbackPoster = 'https://via.placeholder.com/500x750?text=No+Poster'
  const ratingLabel = Number(movie.rating || 0).toFixed(1)

  return (
    <article className="movie-card">
      <img
        src={movie.posterPath || fallbackPoster}
        alt={movie.title}
        loading="lazy"
      />
      <div className="movie-content">
        <h2>{movie.title}</h2>
        <p className="genre">{genreLabel || 'Unknown Genre'}</p>
        <span className="rating">Rating: {ratingLabel}</span>
      </div>
    </article>
  )
}

export default MovieCard
