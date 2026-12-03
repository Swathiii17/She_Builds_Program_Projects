import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock3, Star } from 'lucide-react'
import { getMovieDetails } from '../services/movieApi'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import MovieGrid from '../components/MovieGrid'
import { formatDate, formatRating, formatRuntime, posterUrl } from '../utils'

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
      setError(err.response?.data?.status_message || err.message || 'Unable to load movie details.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadMovie() }, [id])

  if (loading) return <div className="page-wrap"><Loader label="Loading movie details..." /></div>
  if (error) return <div className="page-wrap"><ErrorMessage message={error} onRetry={loadMovie} /></div>
  if (!movie) return null

  const trailer = movie.videos?.results?.find(video => video.site === 'YouTube' && video.type === 'Trailer')

  return (
    <div className="details-page">
      <section className="details-backdrop" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,11,18,.98), rgba(9,11,18,.75)), linear-gradient(0deg, #090b12, transparent), url(${posterUrl(movie.backdrop_path || movie.poster_path, 'original')})` }}>
        <div className="page-wrap details-content">
          <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to discover</Link>
          <div className="details-layout">
            <div className="details-poster">{movie.poster_path ? <img src={posterUrl(movie.poster_path, 'w500')} alt={`${movie.title} poster`} /> : <div className="poster-placeholder">No poster available</div>}</div>
            <div className="details-copy">
              <p className="eyebrow">MOVIE OVERVIEW</p>
              <h1>{movie.title}</h1>
              {movie.tagline && <p className="tagline">“{movie.tagline}”</p>}
              <div className="meta-row">
                <span className="rating-large"><Star size={17} fill="currentColor" /> {formatRating(movie.vote_average)} <small>/ 10</small></span>
                <span><CalendarDays size={16} /> {formatDate(movie.release_date)}</span>
                <span><Clock3 size={16} /> {formatRuntime(movie.runtime)}</span>
              </div>
              <div className="detail-genres">{movie.genres?.map(genre => <span key={genre.id}>{genre.name}</span>)}</div>
              <h2>Overview</h2>
              <p className="overview">{movie.overview || 'No overview is available for this movie.'}</p>
              {movie.credits?.crew?.find(person => person.job === 'Director') && <p className="director"><strong>Director:</strong> {movie.credits.crew.find(person => person.job === 'Director').name}</p>}
              {trailer && <a className="primary-button trailer-button" href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer">Watch trailer</a>}
            </div>
          </div>
        </div>
      </section>
      {movie.credits?.cast?.length > 0 && (
        <section className="page-wrap content-section cast-section">
          <p className="eyebrow">THE PEOPLE BEHIND THE STORY</p>
          <h2>Top cast</h2>
          <div className="cast-list">{movie.credits.cast.slice(0, 8).map(person => <div className="cast-person" key={person.id}><strong>{person.name}</strong><span>{person.character || 'Cast'}</span></div>)}</div>
        </section>
      )}
    </div>
  )
}
