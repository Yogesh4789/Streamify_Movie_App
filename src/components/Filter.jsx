function Filter({
  genres,
  ratings,
  selectedGenre,
  selectedRating,
  onGenreChange,
  onRatingChange,
}) {
  return (
    <div className="filter-row">
      <label>
        Genre
        <select
          value={selectedGenre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          {genres.map((genre) => (
            <option key={genre.value} value={genre.value}>
              {genre.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Rating
        <select
          value={selectedRating}
          onChange={(event) => onRatingChange(event.target.value)}
        >
          {ratings.map((rating) => (
            <option key={rating.value} value={rating.value}>
              {rating.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default Filter
