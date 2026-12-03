import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { searchMovies } from '../services/movieApi'
import MovieGrid from '../components/MovieGrid'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import SectionHeading from '../components/SectionHeading'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('query') || ''
  const [input, setInput] = useState(query)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function runSearch(value = query) {
    if (!value.trim()) { setMovies([]); return }
    setLoading(true)
    setError('')
    try {
      const data = await searchMovies(value.trim())
      setMovies(data.results || [])
    } catch (err) {
      setError(err.response?.data?.status_message || err.message || 'Search failed.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { setInput(query); runSearch(query) }, [query])

  function handleSubmit(event) {
    event.preventDefault()
    if (input.trim()) setParams({ query: input.trim() })
  }

  return (
    <div className="page-wrap inner-page">
      <section className="search-intro">
        <p className="eyebrow">YOUR MOVIE SEARCH STARTS HERE</p>
        <h1>Find your next <span>favorite.</span></h1>
        <form className="large-search" onSubmit={handleSubmit}>
          <SearchIcon size={20} />
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Search by movie title..." aria-label="Search by movie title" />
          <button className="primary-button" type="submit">Search</button>
        </form>
      </section>
      <section className="content-section">
        <SectionHeading eyebrow="SEARCH RESULTS" title={query ? `Results for “${query}”` : 'Search movies'} />
        {loading ? <Loader label="Searching the movie database..." /> : error ? <ErrorMessage message={error} onRetry={() => runSearch()} /> : query ? <MovieGrid movies={movies} /> : <div className="empty-state">Enter a movie title above to get started.</div>}
      </section>
    </div>
  )
}
