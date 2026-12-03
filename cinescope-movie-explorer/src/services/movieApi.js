import axios from 'axios'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
})

function ensureApiKey() {
  if (!API_KEY || API_KEY === 'replace_with_your_tmdb_api_key') {
    throw new Error('TMDB API key is missing. Add VITE_TMDB_API_KEY to your .env file, then restart the development server.')
  }
}

export async function getPopularMovies(page = 1) {
  ensureApiKey()
  const { data } = await api.get('/movie/popular', { params: { page } })
  return data
}

export async function getTrendingMovies() {
  ensureApiKey()
  const { data } = await api.get('/trending/movie/week')
  return data
}

export async function searchMovies(query, page = 1) {
  ensureApiKey()
  const { data } = await api.get('/search/movie', { params: { query, page, include_adult: false } })
  return data
}

export async function getGenres() {
  ensureApiKey()
  const { data } = await api.get('/genre/movie/list')
  return data.genres
}

export async function getMoviesByGenre(genreId, page = 1) {
  ensureApiKey()
  const { data } = await api.get('/discover/movie', {
    params: { with_genres: genreId, sort_by: 'popularity.desc', page },
  })
  return data
}

export async function getMovieDetails(id) {
  ensureApiKey()
  const { data } = await api.get(`/movie/${id}`, { params: { append_to_response: 'credits,videos' } })
  return data
}
