import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { content as contentApi } from '../api/client'

function getImageUrl(item) {
  if (!item) return ''
  if (item.image?.startsWith('http')) return item.image
  if (item.image) return item.image
  return 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'
}

function getEmbedUrl(url) {
  if (!url) return ''
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/)
  return m ? `https://www.youtube.com/embed/${m[1]}` : url
}

export default function Content() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [related, setRelated] = useState([])
  const [inList, setInList] = useState(false)
  useEffect(() => {
    contentApi.get(id)
      .then(data => {
        setItem(data)
        return contentApi.list({})
      })
      .then(list => setRelated(list.filter(c => c.id !== id).slice(0, 5)))
      .catch(() => setItem(null))
  }, [id])

  if (!item) return <div className="page-main content-detail" style={{ paddingTop: 80 }}><p>Carregando...</p></div>

  const trailerEmbed = getEmbedUrl(item.trailerUrl)
  const backdropUrl = getImageUrl(item)

  return (
    <div className="page-main content-detail" style={{ paddingTop: 80 }}>
      <div className="content-hero" style={{ position: 'relative', padding: '2rem 1.5rem 3rem', maxWidth: 1000, margin: '0 auto' }}>
        <div className="content-backdrop" style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, #0a0a0f 0%, transparent 50%), url(${backdropUrl}) center/cover`, borderRadius: 'var(--radius)', opacity: 1 }} />
        <div className="content-hero-info" style={{ position: 'relative', zIndex: 1 }}>
          <span className="content-badge" style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: 'var(--gradient-1)', borderRadius: 100, fontSize: '0.75rem', fontWeight: 600, marginBottom: '1rem' }}>4K Ultra HD</span>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{item.title}</h1>
          <div className="content-meta" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
            <span>{item.year}</span>
            <span>•</span>
            <span>{item.duration || `${item.seasons} temporadas`}</span>
            <span>•</span>
            <span>{item.genre}</span>
            {item.director && <><span>•</span><span>Dir: {item.director}</span></>}
          </div>
          <p className="content-synopsis" style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1rem', maxWidth: 600 }}>
            {item.description}
          </p>
          {item.cast?.length > 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <strong>Elenco:</strong> {item.cast.join(', ')}
            </p>
          )}
          <div className="content-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/login" className="btn btn-primary btn-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              Assistir agora
            </Link>
            <button className="btn btn-secondary btn-lg" onClick={() => setInList(!inList)}>
              {inList ? '✓ Na minha lista' : '+ Minha lista'}
            </button>
          </div>
        </div>
      </div>

      {trailerEmbed && (
        <section className="content-section" style={{ paddingTop: 0 }}>
          <h2>Trailer</h2>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: 'var(--radius)', background: '#000', marginTop: '0.5rem' }}>
            <iframe
              src={trailerEmbed}
              title="Trailer"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      <section className="content-section">
        <h2>Mais como este</h2>
        <div className="related-scroll" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '0.5rem 0 2rem' }}>
          {related.map(r => (
            <Link key={r.id} to={`/content/${r.id}`} style={{ flex: '0 0 150px', textDecoration: 'none', color: 'inherit' }}>
              <div style={{ aspectRatio: '2/3', borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '0.5rem', background: 'var(--bg-card)' }}>
                <img src={getImageUrl(r)} alt={r.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display = 'none' }} />
              </div>
              <span style={{ fontSize: '0.85rem' }}>{r.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
