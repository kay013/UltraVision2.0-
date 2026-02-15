import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="page-main">
      <section className="content-section">
        <h1>Sobre o UltraVision</h1>
        <p className="section-desc">Filmes e séries em alta definição</p>
        <p>O UltraVision é a plataforma de streaming que leva o melhor do cinema e da TV direto para você. Milhares de filmes e séries em 4K.</p>
        <h2>Nossa missão</h2>
        <p>Levar entretenimento de qualidade para todos. Oferecemos uma experiência de streaming imersiva.</p>
        <h2>O que oferecemos</h2>
        <ul className="content-list" style={{ margin: '1rem 0 2rem 1.5rem', color: 'var(--text-muted)' }}>
          <li>Streaming em 4K Ultra HD</li>
          <li>Milhares de filmes e séries</li>
          <li>Assista em TV, celular, tablet ou computador</li>
          <li>Download para assistir offline</li>
          <li>Teste grátis por 30 dias</li>
        </ul>
        <div className="cta-block" style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
          <Link to="/signup" className="btn btn-primary">Assinar agora</Link>
        </div>
      </section>
    </div>
  )
}
