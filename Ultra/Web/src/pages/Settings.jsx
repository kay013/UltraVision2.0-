import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [msg, setMsg] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setMsg('Configurações salvas!')
  }

  return (
    <div className="page-main">
      <section className="content-section" style={{ maxWidth: 600 }}>
        <h1>Configurações</h1>
        <p className="section-desc">Gerencie sua conta e preferências</p>
        {msg && <p style={{ color: 'var(--accent-light)', marginBottom: '1rem' }}>{msg}</p>}
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '2.5rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
            <h2>Informações pessoais</h2>
            <div className="form-group">
              <label>Nome</label>
              <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2>Notificações</h2>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: 18, height: 18, accentColor: 'var(--accent)' }} />
              <span>Receber notificações por email</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: 18, height: 18, accentColor: 'var(--accent)' }} />
              <span>Alertas de novidades</span>
            </label>
          </div>
          <button type="submit" className="btn btn-primary btn-lg">Salvar alterações</button>
        </form>
      </section>
    </div>
  )
}
