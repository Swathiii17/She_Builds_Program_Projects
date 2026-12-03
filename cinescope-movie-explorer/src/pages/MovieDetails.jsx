
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Star,
  ExternalLink
} from 'lucide-react'

import { getMovieDetails } from '../services/movieApi'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

export default function MovieDetails() {
  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadMovie() {
    setLoading(true)
    setError('')

    try {
      const data = await getMovieDetails(id)
      setMovie(data)
    } catch (err) {
      setError(
        err.message || 'Unable to load movie details.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMovie()
  }, [id])

  if (loading) {
    return (
      <div className="page-wrap">
        <Loader label="Loading movie details..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-wrap">
        <ErrorMessage
          message={error}
          onRetry={loadMovie}
        />
      </div>
    )
  }

  if (!movie) return null

  const hasPoster =
    movie.Poster && movie.Poster !== 'N/A'

  const genres = movie.Genre && movie.Genre !== 'N/A'
    ? movie.Genre.split(', ')
    : []

  return (
    <div className="details-page">
      <section
        className="details-backdrop"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(9,11,18,.98),
              rgba(9,11,18,.75)
            ),
            linear-gradient(
              0deg,
              #090b12,
              transparent
            ),
            ${hasPoster ? `url("${movie.Poster}")` : 'none'}
          `
        }}
      >
        <div className="page-wrap details-content">

          <Link to="/" className="back-link">
            <ArrowLeft size={16} />
            Back to discover
          </Link>

          <div className="details-layout">

            <div className="details-poster">
              {hasPoster ? (
                <img
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                />
              ) : (
                <div className="poster-placeholder">
                  No poster available
                </div>
              )}
            </div>

            <div className="details-copy">

              <p className="eyebrow">
                MOVIE OVERVIEW
              </p>

              <h1>{movie.Title}</h1>

              {movie.Rated && movie.Rated !== 'N/A' && (
                <p className="tagline">
                  Rated: {movie.Rated}
                </p>
              )}

              <div className="meta-row">

                {movie.imdbRating !== 'N/A' && (
                  <span className="rating-large">
                    <Star size={17} fill="currentColor" />
                    {movie.imdbRating}
                    <small>/ 10</small>
                  </span>
                )}

                <span>
                  <CalendarDays size={16} />
                  {movie.Year}
                </span>

                <span>
                  <Clock3 size={16} />
                  {movie.Runtime}
                </span>

              </div>

              <div className="detail-genres">
                {genres.map(genre => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>

              <h2>Overview</h2>

              <p className="overview">
                {movie.Plot && movie.Plot !== 'N/A'
                  ? movie.Plot
                  : 'No overview is available for this movie.'}
              </p>

              {movie.Director !== 'N/A' && (
                <p className="director">
                  <strong>Director:</strong> {movie.Director}
                </p>
              )}

              {movie.Actors !== 'N/A' && (
                <p className="director">
                  <strong>Cast:</strong> {movie.Actors}
                </p>
              )}

              <a
                className="primary-button trailer-button"
                href={`https://www.imdb.com/title/${movie.imdbID}/`}
                target="_blank"
                rel="noreferrer"
              >
                View on IMDb
                <ExternalLink size={16} />
              </a>

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
