import MovieCard from './MovieCard'

export default function MovieGrid({ movies }) {
  if (!movies?.length) return <div className="empty-state">No movies found. Try another search or category.</div>
  return <div className="movie-grid">{movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</div>
}
