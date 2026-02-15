import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="page-main">
      <section className="content-section">
        <h1>Entre em contato</h1>
        <p className="section-desc">Estamos aqui para ajudar</p>
        {sent ? (
          <p style={{ color: 'var(--accent-light)' }}>Mensagem enviada! Entraremos em contato em breve.</p>
        ) : (
          <form onSubmit={handleSubmit} style={{ maxWidth: 500, margin: '2rem 0' }}>
            <div className="form-group">
              <label>Nome</label>
              <input type="text" className="form-control" placeholder="Seu nome" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-control" placeholder="seu@email.com" required />
            </div>
            <div className="form-group">
              <label>Assunto</label>
              <select className="form-control">
                <option value="support">Suporte técnico</option>
                <option value="sales">Vendas</option>
                <option value="other">Outro</option>
              </select>
            </div>
            <div className="form-group">
              <label>Mensagem</label>
              <textarea className="form-control" rows={5} placeholder="Sua mensagem..." required style={{ resize: 'vertical', minHeight: 120 }} />
            </div>
            <button type="submit" className="btn btn-primary btn-lg">Enviar mensagem</button>
          </form>
        )}
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <p><strong>Email:</strong> contato@ultravision.com</p>
          <p><strong>Suporte:</strong> suporte@ultravision.com</p>
        </div>
      </section>
    </div>
  )
}
