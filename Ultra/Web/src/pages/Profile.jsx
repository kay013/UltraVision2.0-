import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, token } = useAuth()
  const [profile, setProfile] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    fetch('/api/users/profile', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(setProfile)
      .catch(() => navigate('/login'))
  }, [token, navigate])

  if (!user) return <div className="page-main" style={{ paddingTop: 80 }}><p>Carregando...</p></div>

  const watchlist = profile?.watchlist?.length || 0
  const watched = profile?.watched?.length || 0

  return (
    <div className="page-main">
      <section className="profile-section" style={{ maxWidth: 700, margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div className="profile-header" style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem', padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <div style={{ width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, background: 'var(--gradient-1)', borderRadius: '50%', color: 'white' }}>UV</div>
          <div>
            <h1>Meu Perfil</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.95rem' }}>{user.email}</p>
            <Link to="/settings" className="btn btn-secondary">Editar perfil</Link>
          </div>
        </div>
        <div className="profile-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '2rem', fontWeight: 700, background: 'var(--gradient-1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{watched}</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Assistidos</span>
          </div>
          <div style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '2rem', fontWeight: 700, background: 'var(--gradient-1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{watchlist}</span>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Na minha lista</span>
          </div>
        </div>
        <Link to="/" className="btn btn-primary">Continuar assistindo</Link>
      </section>
    </div>
  )
}
