
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Sparkles } from 'lucide-react'

import {
  getPopularMovies,
  getTrendingMovies,
  getMoviesByGenre
} from '../services/movieApi'

import MovieGrid from '../components/MovieGrid'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import SectionHeading from '../components/SectionHeading'

const discoveryTerms = [
  'Batman',
  'Avengers',
  'Spider-Man',
  'Harry Potter',
  'Jurassic',
  'Frozen',
  'Titanic',
  'Inception'
]

export default function Home() {
  const [trending, setTrending] = useState([])
  const [popular, setPopular] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [genreMovies, setGenreMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [genreLoading, setGenreLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadHome() {
    setLoading(true)
    setError('')

    try {
      const [trendData, popularData] = await Promise.all([
        getTrendingMovies(),
        getPopularMovies()
      ])

      setTrending(trendData.results || [])
      setPopular(popularData.results || [])
    } catch (err) {
      setError(err.message || 'Unable to load movie data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHome()
  }, [])

  async function chooseGenre(term) {
    setSelectedGenre(term)

    if (!term) {
      setGenreMovies([])
      return
    }

    setGenreLoading(true)
    setError('')

    try {
      const data = await getMoviesByGenre(term)
      setGenreMovies(data.results || [])
    } catch (err) {
      setError(err.message || 'Unable to load movies.')
    } finally {
      setGenreLoading(false)
    }
  }

  const featured = trending[0]
  const hasPoster =
    featured?.Poster && featured.Poster !== 'N/A'

  if (loading) {
    return (
      <div className="page-wrap">
        <Loader />
      </div>
    )
  }

  if (error && !trending.length) {
    return (
      <div className="page-wrap">
        <ErrorMessage
          message={error}
          onRetry={loadHome}
        />
      </div>
    )
  }

  return (
    <>
      {featured && (
        <section
          className="hero"
          style={{
            backgroundImage: `
              linear-gradient(
                90deg,
                rgba(8,10,17,.98) 0%,
                rgba(8,10,17,.82) 48%,
                rgba(8,10,17,.18) 100%
              ),
              linear-gradient(
                0deg,
                #090b12 0%,
                transparent 35%
              ),
              ${hasPoster ? `url("${featured.Poster}")` : 'none'}
            `
          }}
        >
          <div className="hero-content">
            <span className="hero-kicker">
              <Sparkles size={14} />
              FEATURED MOVIE
            </span>

            <h1>
              Stories that
              <br />
              <span>stay with you.</span>
            </h1>

            <p className="hero-description">
              Discover {featured.Title} and explore
              amazing movies from around the world.
            </p>

            <div className="hero-actions">
              <Link
                className="primary-button"
                to={`/movie/${featured.imdbID}`}
              >
                <Play size={16} fill="currentColor" />
                Explore movie
              </Link>

              <Link
                className="ghost-button"
                to="/#popular"
              >
                Browse collection
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="hero-note">
            YOUR NEXT FAVORITE FILM IS WAITING
          </div>
        </section>
      )}

      <div className="page-wrap content-wrap">

        <section className="content-section">
          <SectionHeading
            eyebrow="FEATURED SEARCH RESULTS"
            title="Discover movies"
          />

          <MovieGrid movies={trending.slice(0, 10)} />
        </section>

        <section
          className="content-section"
          id="genres"
        >
          <SectionHeading
            eyebrow="FIND YOUR NEXT WATCH"
            title="Explore collections"
          />

          <div className="genre-chips">
            {discoveryTerms.map(term => (
              <button
                key={term}
                className={
                  selectedGenre === term
                    ? 'genre-chip active'
                    : 'genre-chip'
                }
                onClick={() => chooseGenre(term)}
              >
                {term}
              </button>
            ))}
          </div>

          {genreLoading ? (
            <Loader label="Finding movies..." />
          ) : selectedGenre ? (
            <MovieGrid movies={genreMovies} />
          ) : (
            <p className="helper-text">
              Choose a collection to discover related movie search results.
            </p>
          )}
        </section>

        <section
          className="content-section"
          id="popular"
        >
          <SectionHeading
            eyebrow="MORE TO EXPLORE"
            title="Movie collection"
          />

          <MovieGrid movies={popular} />
        </section>

      </div>
    </>
  )
}
