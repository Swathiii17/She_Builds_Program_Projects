import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { formatRating, posterUrl, formatDate } from '../utils'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="poster-wrap">
        {movie.poster_path
          ? <img src={posterUrl(movie.poster_path)} alt={`${movie.title || movie.name} poster`} loading="lazy" />
          : <div className="poster-placeholder">No poster available</div>}
        <span className="rating-pill"><Star size={13} fill="currentColor" /> {formatRating(movie.vote_average)}</span>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title || movie.name}</h3>
        <p>{formatDate(movie.release_date || movie.first_air_date)}</p>
      </div>
    </Link>
  )
}
