import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { content } from '../api/client'

export default function AdminCatalog() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    title: '', year: new Date().getFullYear(), cast: '', director: '', genre: '', type: 'movie',
    duration: '', seasons: '', description: '', image: '', trailerUrl: ''
  })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    content.list({}).then(setItems).catch(() => setItems([])).finally(() => setLoading(false))
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      const data = {
        ...form,
        cast: form.cast ? form.cast.split(',').map(s => s.trim()) : [],
        seasons: form.seasons ? parseInt(form.seasons) : undefined
      }
      await content.create(data)
      setMsg('Catálogo criado!')
      setForm({ title: '', year: new Date().getFullYear(), cast: '', director: '', genre: '', type: 'movie', duration: '', seasons: '', description: '', image: '', trailerUrl: '' })
      content.list({}).then(setItems)
    } catch (err) {
      setMsg('Erro: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page-main" style={{ paddingTop: 100, maxWidth: 800, margin: '0 auto', padding: '6rem 1.5rem 3rem' }}>
      <h1>Adicionar catálogo</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Crie um novo filme ou série no catálogo</p>
      {msg && <p style={{ color: msg.includes('Erro') ? '#f43f5e' : 'var(--accent-light)', marginBottom: '1rem' }}>{msg}</p>}
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label>Título *</label>
          <input className="form-control" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required placeholder="Nome do filme/série" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Ano</label>
            <input type="number" className="form-control" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Tipo</label>
            <select className="form-control" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              <option value="movie">Filme</option>
              <option value="series">Série</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Gênero</label>
          <input className="form-control" value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })} placeholder="Ação, Comédia, Drama..." />
        </div>
        <div className="form-group">
          <label>Diretor</label>
          <input className="form-control" value={form.director} onChange={e => setForm({ ...form, director: e.target.value })} />
        </div>
        <div className="form-group">
          <label>Elenco (separado por vírgula)</label>
          <input className="form-control" value={form.cast} onChange={e => setForm({ ...form, cast: e.target.value })} placeholder="Ator 1, Ator 2, Ator 3" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Duração (filme)</label>
            <input className="form-control" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="2h 15min" />
          </div>
          <div className="form-group">
            <label>Temporadas (série)</label>
            <input type="number" className="form-control" value={form.seasons} onChange={e => setForm({ ...form, seasons: e.target.value })} placeholder="3" />
          </div>
        </div>
        <div className="form-group">
          <label>Descrição</label>
          <textarea className="form-control" rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="form-group">
          <label>URL da imagem</label>
          <input className="form-control" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
        </div>
        <div className="form-group">
          <label>URL do trailer (YouTube)</label>
          <input className="form-control" value={form.trailerUrl} onChange={e => setForm({ ...form, trailerUrl: e.target.value })} placeholder="https://youtube.com/watch?v=..." />
        </div>
        <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>{saving ? 'Salvando...' : 'Salvar catálogo'}</button>
      </form>
      <div style={{ marginTop: '2rem' }}>
        <h2>Catálogos existentes ({items.length})</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map(item => (
            <li key={item.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
              {item.title} ({item.year}) - {item.type}
            </li>
          ))}
        </ul>
      </div>
      <button onClick={() => navigate('/catalog')} className="btn btn-secondary" style={{ marginTop: '2rem' }}>← Voltar ao catálogo</button>
    </div>
  )
}
