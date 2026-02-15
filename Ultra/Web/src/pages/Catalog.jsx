import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { content } from '../api/client'

function getImageUrl(item) {
  if (item?.image?.startsWith('http')) return item.image
  if (item?.image) return item.image
  return 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400'
}

export default function Catalog() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = {}
    if (filter === 'movies') params.type = 'movie'
    if (filter === 'series') params.type = 'series'
    if (filter !== 'all' && filter !== 'movies' && filter !== 'series') params.genre = filter
    if (search) params.search = search
    content.list(params)
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false))
  }, [filter, search])

  const filters = [
    { key: 'all', label: 'Todos' },
    { key: 'movies', label: 'Filmes' },
    { key: 'series', label: 'Séries' },
    { key: 'Ação', label: 'Ação' },
    { key: 'Comédia', label: 'Comédia' },
    { key: 'Drama', label: 'Drama' },
    { key: 'Terror', label: 'Terror' },
    { key: 'Ficção Científica', label: 'Ficção' }
  ]

  return (
    <div className="page-container catalog-page" style={{ paddingTop: '100px' }}>
      <section className="catalog-header" style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1>Explorar catálogo</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Encontre seu próximo filme ou série favorito</p>
        <input
          type="search"
          className="form-control"
          placeholder="Buscar filmes e séries..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 300, marginBottom: '1rem' }}
        />
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {filters.map(f => (
            <button
              key={f.key}
              className={filter === f.key ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter(f.key)}
              style={{
                padding: '0.5rem 1rem',
                fontFamily: 'inherit',
                fontSize: '0.9rem',
                fontWeight: 500,
                background: filter === f.key ? 'var(--gradient-1)' : 'var(--bg-card)',
                border: `1px solid ${filter === f.key ? 'transparent' : 'var(--border)'}`,
                borderRadius: 'var(--radius-sm)',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>
      <section className="catalog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem', maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem 4rem' }}>
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Carregando...</p>
        ) : items.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Nenhum resultado encontrado.</p>
        ) : (
          items.map(item => (
            <Link key={item.id} to={`/content/${item.id}`} className="catalog-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card-poster" style={{ aspectRatio: '2/3', borderRadius: 'var(--radius-sm)', marginBottom: '0.75rem', overflow: 'hidden', background: 'var(--bg-card)' }}>
                <img src={getImageUrl(item)} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.style.display = 'none'; e.target.parentNode.style.background = 'linear-gradient(135deg, hsl(260, 40%, 25%), hsl(260, 50%, 15%))' }} />
              </div>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.title}</h3>
              <span className="card-meta" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {item.type === 'movie' ? 'Filme' : 'Série'} · {item.year} · {item.genre}
              </span>
            </Link>
          ))
        )}
      </section>
      <div style={{ padding: '0 1.5rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
        <Link to="/admin/catalog" className="btn btn-secondary">+ Adicionar catálogo</Link>
      </div>
    </div>
  )
}
