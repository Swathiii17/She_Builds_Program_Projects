
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = 'https://www.omdbapi.com/'

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
})

function ensureApiKey() {
  if (!API_KEY) {
    throw new Error(
      'OMDb API key is missing. Add VITE_OMDB_API_KEY to your .env file and restart the development server.'
    )
  }
}

export async function getPopularMovies(page = 1) {
  ensureApiKey()

  const { data } = await api.get('', {
    params: {
      s: 'movie',
      type: 'movie',
      page,
    },
  })

  if (data.Response === 'False') {
    throw new Error(data.Error)
  }

  return {
    results: data.Search || [],
    page,
    total_pages: Math.ceil(Number(data.totalResults || 0) / 10),
    total_results: Number(data.totalResults || 0),
  }
}

export async function getTrendingMovies() {
  return getPopularMovies(1)
}

export async function searchMovies(query, page = 1) {
  ensureApiKey()

  const { data } = await api.get('', {
    params: {
      s: query,
      type: 'movie',
      page,
    },
  })

  if (data.Response === 'False') {
    return {
      results: [],
      page,
      total_pages: 0,
      total_results: 0,
    }
  }

  return {
    results: data.Search || [],
    page,
    total_pages: Math.ceil(Number(data.totalResults || 0) / 10),
    total_results: Number(data.totalResults || 0),
  }
}

export async function getGenres() {
  return [
    { id: 'action', name: 'Action' },
    { id: 'comedy', name: 'Comedy' },
    { id: 'drama', name: 'Drama' },
    { id: 'horror', name: 'Horror' },
    { id: 'romance', name: 'Romance' },
    { id: 'thriller', name: 'Thriller' },
    { id: 'animation', name: 'Animation' },
    { id: 'sci-fi', name: 'Sci-Fi' },
  ]
}

export async function getMoviesByGenre(genre, page = 1) {
  return searchMovies(genre, page)
}

export async function getMovieDetails(id) {
  ensureApiKey()

  const { data } = await api.get('', {
    params: {
      i: id,
      plot: 'full',
    },
  })

  if (data.Response === 'False') {
    throw new Error(data.Error)
  }

  return data
}
