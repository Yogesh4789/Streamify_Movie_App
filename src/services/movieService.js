import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

const movieApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

const mapMovie = (movie) => ({
  id: movie.id,
  title: movie.title,
  overview: movie.overview,
  posterPath: movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null,
  backdropPath: movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
    : null,
  rating: movie.vote_average,
  releaseDate: movie.release_date,
  genreIds: movie.genre_ids ?? [],
  popularity: movie.popularity,
})

const formatResponse = (data) => ({
  page: data.page ?? 1,
  totalPages: data.total_pages ?? 0,
  totalResults: data.total_results ?? 0,
  results: (data.results ?? []).map(mapMovie),
})

const request = async (endpoint, params = {}) => {
  try {
    const response = await movieApi.get(endpoint, {
      params: {
        api_key: API_KEY,
        ...params,
      },
    })

    return formatResponse(response.data)
  } catch (error) {
    const message =
      error.response?.data?.status_message ||
      error.message ||
      'Failed to fetch movies.'

    throw new Error(message)
  }
}

const resolveGenreId = async (genre) => {
  if (!genre) {
    return null
  }

  if (!Number.isNaN(Number(genre))) {
    return Number(genre)
  }

  try {
    const response = await movieApi.get('/genre/movie/list', {
      params: {
        api_key: API_KEY,
      },
    })

    const matchedGenre = (response.data.genres ?? []).find(
      (item) => item.name?.toLowerCase() === String(genre).toLowerCase(),
    )

    return matchedGenre?.id ?? null
  } catch {
    return null
  }
}

export const searchMovies = async (query) =>
  request('/search/movie', {
    query,
    include_adult: false,
  })

export const getPopularMovies = async () =>
  request('/movie/popular', {
    include_adult: false,
  })

export const filterByGenre = async (genre) => {
  const genreId = await resolveGenreId(genre)

  if (!genreId) {
    return {
      page: 1,
      totalPages: 0,
      totalResults: 0,
      results: [],
    }
  }

  return request('/discover/movie', {
    with_genres: genreId,
    include_adult: false,
    sort_by: 'popularity.desc',
  })
}

export const filterByRating = async (rating) =>
  request('/discover/movie', {
    'vote_average.gte': Number(rating) || 0,
    include_adult: false,
    sort_by: 'vote_average.desc',
    'vote_count.gte': 100,
  })

// Backward-compatible export for existing app usage.
export const fetchMoviesByTitle = async (title) => {
  const data = await searchMovies(title)
  return data.results
}

export { API_KEY }
