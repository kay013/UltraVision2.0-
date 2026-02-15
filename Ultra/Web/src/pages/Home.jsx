import { Link } from 'react-router-dom'
import StatCounter from '../components/StatCounter'

export default function Home() {
  return (
    <>
      <section id="hero" className="hero">
        <div className="hero-bg">
          <div className="gradient-orb orb-1" />
          <div className="gradient-orb orb-2" />
          <div className="gradient-orb orb-3" />
        </div>
        <div className="hero-content">
          <span className="hero-badge">🎬 Streaming em 4K</span>
          <h1 className="hero-title">
            Filmes e séries na <span className="gradient-text">melhor qualidade</span>
          </h1>
          <p className="hero-description">
            Milhares de títulos para assistir quando quiser. O melhor do cinema e da TV direto na sua tela.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary">
              <span>Assistir Grátis por 30 dias</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </Link>
            <a href="#catalog" className="btn btn-secondary">Ver catálogo</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <StatCounter target={5000} suffix="+" />
              <span className="stat-label">Filmes</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <StatCounter target={300} suffix="+" />
              <span className="stat-label">Séries</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <StatCounter target={4} />
              <span className="stat-label">K Ultra HD</span>
            </div>
          </div>
        </div>
      </section>

      <section id="catalog" className="content-rows">
        <div className="content-row">
          <h2 className="row-title">Em destaque</h2>
          <div className="poster-scroll">
            <Link to="/content/1" className="poster-card featured">
              <div className="poster-placeholder" style={{ '--hue': 260 }}>Ação</div>
              <span className="poster-title">Destaque do Mês</span>
              <span className="poster-badge">NOVIDADE</span>
            </Link>
            <Link to="/content/2" className="poster-card">
              <div className="poster-placeholder" style={{ '--hue': 200 }}>Série</div>
              <span className="poster-title">Série Original</span>
            </Link>
            <Link to="/content/3" className="poster-card">
              <div className="poster-placeholder" style={{ '--hue': 320 }}>Drama</div>
              <span className="poster-title">Drama Premium</span>
            </Link>
            <Link to="/content/4" className="poster-card">
              <div className="poster-placeholder" style={{ '--hue': 40 }}>Comédia</div>
              <span className="poster-title">Risos Garantidos</span>
            </Link>
            <Link to="/content/5" className="poster-card">
              <div className="poster-placeholder" style={{ '--hue': 160 }}>Suspense</div>
              <span className="poster-title">Suspense</span>
            </Link>
          </div>
        </div>
        <div className="content-row">
          <h2 className="row-title">Continue assistindo</h2>
          <div className="poster-scroll">
            <Link to="/content/1" className="poster-card">
              <div className="poster-placeholder progress" style={{ '--hue': 280, '--progress': '65%' }}>65%</div>
              <span className="poster-title">Em andamento</span>
            </Link>
            <Link to="/content/2" className="poster-card">
              <div className="poster-placeholder progress" style={{ '--hue': 180, '--progress': '30%' }}>Ep 3</div>
              <span className="poster-title">Série favorita</span>
            </Link>
            <Link to="/content/3" className="poster-card">
              <div className="poster-placeholder" style={{ '--hue': 220 }}>Novo</div>
              <span className="poster-title">Recém adicionado</span>
            </Link>
          </div>
        </div>
        <div className="content-row">
          <h2 className="row-title">Em alta esta semana</h2>
          <div className="poster-scroll">
            {[0, 25, 45, 270, 140].map((hue, i) => (
              <Link key={i} to={`/content/${i + 1}`} className="poster-card">
                <div className="poster-placeholder" style={{ '--hue': hue }}>#{i + 1}</div>
                <span className="poster-title">Top {i + 1}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <h2 className="section-title">Por que UltraVision?</h2>
        <div className="features-grid">
          <article className="feature-card">
            <div className="feature-icon">📺</div>
            <h3>4K Ultra HD</h3>
            <p>Qualidade de imagem impecável. Assista em resolução 4K.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Assista em qualquer lugar</h3>
            <p>TV, celular, tablet ou computador. Seu conteúdo acompanha você.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">📥</div>
            <h3>Download offline</h3>
            <p>Baixe seus favoritos e assista sem internet. Perfeito para viagens.</p>
          </article>
        </div>
      </section>

      <section id="about" className="cta">
        <div className="cta-content">
          <h2>Pronto para assistir?</h2>
          <p>Teste grátis por 30 dias. Cancele quando quiser. Sem compromisso.</p>
          <Link to="/plans" className="btn btn-primary btn-lg">Ver planos</Link>
        </div>
      </section>
    </>
  )
}
