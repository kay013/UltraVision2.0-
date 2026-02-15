import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Logout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    logout()
    const t = setTimeout(() => navigate('/login'), 2000)
    return () => clearTimeout(t)
  }, [logout, navigate])

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-icon" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👋</div>
        <h1>Até logo!</h1>
        <p className="auth-subtitle">Você saiu da sua conta com sucesso.</p>
        <Link to="/login" className="btn btn-primary btn-lg">Fazer login novamente</Link>
        <div className="auth-links" style={{ marginTop: '1.5rem' }}>
          <Link to="/">← Voltar ao início</Link>
        </div>
      </div>
    </div>
  )
}
