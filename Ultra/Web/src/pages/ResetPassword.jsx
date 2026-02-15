import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ResetPassword() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('As senhas não coincidem')
      return
    }
    setSuccess(true)
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-icon" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔑</div>
        <h1>Nova senha</h1>
        <p className="auth-subtitle">Digite sua nova senha abaixo.</p>
        {success ? (
          <p style={{ color: 'var(--accent-light)' }}>Senha alterada! <Link to="/login">Fazer login</Link></p>
        ) : (
          <>
            {error && <p style={{ color: '#f43f5e', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="password">Nova senha</label>
                <input type="password" id="password" className="form-control" placeholder="Mínimo 8 caracteres" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
              </div>
              <div className="form-group">
                <label htmlFor="confirm">Confirmar senha</label>
                <input type="password" id="confirm" className="form-control" placeholder="Repita a senha" value={confirm} onChange={e => setConfirm(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary btn-block btn-lg">Redefinir senha</button>
            </form>
          </>
        )}
        <div className="auth-links">
          <Link to="/login">← Voltar ao login</Link>
        </div>
      </div>
    </div>
  )
}
