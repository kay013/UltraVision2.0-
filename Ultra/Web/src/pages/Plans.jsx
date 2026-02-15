import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { subscriptions } from '../api/client'

export default function Plans() {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    subscriptions.list()
      .then(setPlans)
      .catch(() => setPlans([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page-main" style={{ paddingTop: 100, paddingBottom: 4 }}>
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <h1>Escolha seu plano</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Teste grátis por 30 dias. Cancele quando quiser.</p>
        {loading ? (
          <p>Carregando...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {plans.map(plan => (
              <div key={plan.id} style={{ padding: '2rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{plan.name}</h3>
                <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>R$ {plan.price?.toFixed(2)}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-muted)' }}>/mês</span></p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{plan.quality} · {plan.screens} tela(s)</p>
                <Link to="/signup" className="btn btn-primary btn-block">Assinar</Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
