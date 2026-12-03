import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="brand footer-brand"><span>Cine<span>Scope</span></span></Link>
      <p>Discover stories worth watching.</p>
      <small>Movie data and images provided by TMDB. This product is not endorsed or certified by TMDB.</small>
    </footer>
  )
}
