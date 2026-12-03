
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

export default function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'
  const hasRating = movie.imdbRating && movie.imdbRating !== 'N/A'

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <div className="poster-wrap">
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="poster-placeholder">
            No poster available
          </div>
        )}

        {hasRating && (
          <span className="rating-pill">
            <Star size={13} fill="currentColor" />
            {movie.imdbRating}
          </span>
        )}
      </div>

      <div className="movie-card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </Link>
  )
}
