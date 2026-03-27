import MovieCard from './MovieCard'

function MovieList({ movies, genres }) {
  if (!movies.length) {
    return <p className="status">No movies found. Try another title or filter.</p>
  }

  const genreMap = genres.reduce((accumulator, genre) => {
    if (genre.id) {
      accumulator[genre.id] = genre.label
    }

    return accumulator
  }, {})

  return (
    <div className="movie-grid">
      {movies.map((movie) => {
        const genreLabel =
          movie.genreIds?.map((id) => genreMap[id]).filter(Boolean).join(', ') || ''

        return <MovieCard key={movie.id} movie={movie} genreLabel={genreLabel} />
      })}
    </div>
  )
}

export default MovieList
