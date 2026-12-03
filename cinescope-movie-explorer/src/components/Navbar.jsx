import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Clapperboard, Search, X } from 'lucide-react'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const value = query.trim()
    if (value) {
      navigate(`/search?query=${encodeURIComponent(value)}`)
      setExpanded(false)
    }
  }

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="CineScope home">
          <span className="brand-icon"><Clapperboard size={21} /></span>
          <span>Cine<span>Scope</span></span>
        </Link>
        <nav className="desktop-nav">
          <NavLink to="/" end>Discover</NavLink>
          <a href="/#genres">Genres</a>
        </nav>
        <form className="nav-search" onSubmit={handleSubmit}>
          <Search size={17} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies..." aria-label="Search movies" />
          {query && <button type="button" className="icon-button" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
        </form>
        <button className="mobile-search-toggle icon-button" onClick={() => setExpanded(v => !v)} aria-label="Toggle search"><Search size={20} /></button>
      </div>
      {expanded && (
        <form className="mobile-search" onSubmit={handleSubmit}>
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies..." aria-label="Search movies" />
          <button className="primary-button" type="submit">Search</button>
        </form>
      )}
    </header>
  )
}
