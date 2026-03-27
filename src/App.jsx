import { useCallback, useEffect, useMemo, useState } from 'react'
import ErrorMessage from './components/ErrorMessage'
import Filter from './components/Filter'
import Loader from './components/Loader'
import MovieList from './components/MovieList'
import SearchBar from './components/SearchBar'
import useDebounce from './hooks/useDebounce'
import { getPopularMovies, searchMovies } from './services/movieService'
import './styles/App.css'

const GENRE_OPTIONS = [
  { label: 'All Genres', value: 'all', id: null },
  { label: 'Action', value: 'action', id: 28 },
  { label: 'Adventure', value: 'adventure', id: 12 },
  { label: 'Comedy', value: 'comedy', id: 35 },
  { label: 'Drama', value: 'drama', id: 18 },
  { label: 'Horror', value: 'horror', id: 27 },
  { label: 'Sci-Fi', value: 'science fiction', id: 878 },
  { label: 'Thriller', value: 'thriller', id: 53 },
]

const RATING_OPTIONS = [
  { label: 'All Ratings', value: '0' },
  { label: '7.0+', value: '7' },
  { label: '8.0+', value: '8' },
  { label: '9.0+', value: '9' },
]

function App() {
  const [movies, setMovies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [selectedRating, setSelectedRating] = useState('0')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const debouncedSearchQuery = useDebounce(searchQuery, 500)
  const selectedGenreConfig = useMemo(
    () => GENRE_OPTIONS.find((option) => option.value === selectedGenre),
    [selectedGenre],
  )

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true)
      setError('')

      try {
        const query = debouncedSearchQuery.trim()
        const response = query
          ? await searchMovies(query)
          : await getPopularMovies()

        if (!response || !Array.isArray(response.results)) {
          throw new Error('Invalid API response. Please try again later.')
        }

        setMovies(response.results)
      } catch (error) {
        setMovies([])
        setError(error.message || 'Unable to load movies right now. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadMovies()
  }, [debouncedSearchQuery])

  const filteredMovies = useMemo(() => {
    const minimumRating = Number(selectedRating)

    return movies.filter((movie) => {
      const matchesGenre =
        selectedGenre === 'all' ||
        (selectedGenreConfig?.id && movie.genreIds.includes(selectedGenreConfig.id))
      const matchesRating = Number(movie.rating) >= minimumRating

      return matchesGenre && matchesRating
    })
  }, [movies, selectedGenre, selectedGenreConfig, selectedRating])

  const handleSearch = useCallback((value) => {
    const trimmedValue = value.trim()

    if (!trimmedValue) {
      setSearchQuery('')
      setError('')
      return
    }

    if (trimmedValue === searchQuery.trim()) {
      return
    }

    setError('')
    setSearchQuery(trimmedValue)
  }, [searchQuery])

  const handleQueryChange = useCallback((value) => {
    setSearchQuery(value)
    setError('')
  }, [])

  const handleGenreChange = useCallback((genre) => {
    setSelectedGenre((previousGenre) =>
      previousGenre === genre ? previousGenre : genre,
    )
  }, [])

  const handleRatingChange = useCallback((rating) => {
    setSelectedRating((previousRating) =>
      previousRating === rating ? previousRating : rating,
    )
  }, [])

  return (
    <main className="app">
      <section className="hero">
        <h1>Streamify Movie App</h1>
        <p>Search movies and discover your next watch.</p>
        <SearchBar
          query={searchQuery}
          onQueryChange={handleQueryChange}
          onSearch={handleSearch}
        />
        <Filter
          genres={GENRE_OPTIONS}
          ratings={RATING_OPTIONS}
          selectedGenre={selectedGenre}
          selectedRating={selectedRating}
          onGenreChange={handleGenreChange}
          onRatingChange={handleRatingChange}
        />
      </section>

      <section className="results">
        {loading && <Loader />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && filteredMovies.length > 0 && (
          <MovieList movies={filteredMovies} genres={GENRE_OPTIONS} />
        )}
        {!loading && !error && filteredMovies.length === 0 && <p className="status">No results found.</p>}
      </section>
    </main>
  )
}

export default App
