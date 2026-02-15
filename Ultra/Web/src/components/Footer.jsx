import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand"><img src="/logo.svg" alt="" style={{ width: 24, height: 24, verticalAlign: 'middle', marginRight: 4 }} /> UltraVision</div>
        <div className="footer-links">
          <Link to="/login">Login</Link>
          <Link to="/catalog">Catálogo</Link>
          <Link to="/contact">Contato</Link>
          <Link to="/help">Ajuda</Link>
          <Link to="/plans">Planos</Link>
          <Link to="/about">Sobre</Link>
        </div>
        <p className="footer-copy">© 2025 UltraVision. Feito com ♥ para amantes de cinema.</p>
      </div>
    </footer>
  )
}
