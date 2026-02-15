import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="nav-brand">
        <img src="/logo.svg" alt="UltraVision" className="nav-logo" />
        <span className="brand-text">UltraVision</span>
      </Link>
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/">Início</Link></li>
        <li><Link to="/catalog">Catálogo</Link></li>
        <li><Link to="/#features">Recursos</Link></li>
        <li><Link to="/catalog">Explorar</Link></li>
        {user ? (
          <>
            <li><Link to="/profile">Perfil</Link></li>
            <li><Link to="/logout" className="btn-nav">Sair</Link></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup" className="btn-nav">Assinar Agora</Link></li>
          </>
        )}
      </ul>
      <button className={`nav-toggle ${menuOpen ? 'active' : ''}`} aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
    </nav>
  )
}
