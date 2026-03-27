function SearchBar({ query, onQueryChange, onSearch }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by movie title"
        aria-label="Search movies"
      />
      <button type="submit">Search</button>
    </form>
  )
}

export default SearchBar
