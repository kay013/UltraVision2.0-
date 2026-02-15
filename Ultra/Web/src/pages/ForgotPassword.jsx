import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-icon" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔐</div>
        <h1>Esqueceu sua senha?</h1>
        <p className="auth-subtitle">Digite seu email e enviaremos um link para redefinir sua senha.</p>
        {sent ? (
          <p style={{ color: 'var(--accent-light)', marginBottom: '1rem' }}>Link enviado! Verifique seu email.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" className="form-control" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-primary btn-block btn-lg">Enviar link</button>
          </form>
        )}
        <div className="auth-links">
          <Link to="/login">← Voltar ao login</Link>
        </div>
      </div>
    </div>
  )
}
