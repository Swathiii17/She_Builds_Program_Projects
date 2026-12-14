
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Search from './pages/Search'
import MovieDetails from './pages/MovieDetails'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetails />} />

          <Route
            path="*"
            element={
              <div className="page-wrap">
                <h2>Page not found</h2>
                <a href="/" className="text-link">
                  Back to home
                </a>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
