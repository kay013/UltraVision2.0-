import { Link } from 'react-router-dom'

const faqs = [
  { q: 'Em quais dispositivos posso assistir?', a: 'O UltraVision funciona em Smart TVs, computadores, celulares, tablets e videogames.' },
  { q: 'Posso fazer download para assistir offline?', a: 'Sim! Baixe filmes e episódios no app para celular ou tablet.' },
  { q: 'Quantas pessoas podem usar a mesma conta?', a: 'Você pode criar até 5 perfis na sua conta.' },
  { q: 'Como cancelar minha assinatura?', a: 'Em Configurações > Assinatura, você pode cancelar a qualquer momento.' }
]

export default function Help() {
  return (
    <div className="page-main">
      <section className="content-section">
        <h1>Central de Ajuda</h1>
        <p className="section-desc">Encontre respostas para suas dúvidas</p>
        <div className="faq-grid" style={{ display: 'grid', gap: '1.5rem', margin: '2rem 0' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ padding: '1.5rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--accent-light)' }}>{faq.q}</h3>
              <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text-muted)' }}>{faq.a}</p>
            </div>
          ))}
        </div>
        <div className="cta-block" style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem' }}>Não encontrou o que procurava?</p>
          <Link to="/contact" className="btn btn-primary">Entre em contato</Link>
        </div>
      </section>
    </div>
  )
}
