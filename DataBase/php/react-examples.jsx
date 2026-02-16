/**
 * UltraVision React Integration Example
 * Exemplos de como usar as APIs no React
 */

// ============================================
// 1. Hook Customizado para API
// ============================================

import { useState, useEffect } from 'react';

function useAPI(endpoint, action, dependencies = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const url = `/DataBase/php/${endpoint}?action=${action}`;
                const response = await fetch(url);
                
                if (!response.ok) throw new Error('Erro na requisição');
                
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, dependencies);

    return { data, loading, error };
}

// ============================================
// 2. Componente de Login
// ============================================

function LoginComponent() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/DataBase/php/usuarios.php?action=authenticate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                // Salvar dados do usuário
                localStorage.setItem('userId', data.user.id);
                localStorage.setItem('userData', JSON.stringify(data.user));
                
                // Redirecionar
                window.location.href = '/dashboard';
            } else {
                setError(data.message || 'Erro ao fazer login');
            }
        } catch (err) {
            setError('Erro na conexão: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                required
            />
            {error && <div className="error">{error}</div>}
            <button type="submit" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
            </button>
        </form>
    );
}

// ============================================
// 3. Componente de Listagem de Conteúdo
// ============================================

function ContentListComponent({ category = null }) {
    const [content, setContent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);

    const loadContent = async (offset) => {
        try {
            let url = `/DataBase/php/conteudo.php?action=list&limit=20&offset=${offset}`;
            if (category) {
                url += `&category=${encodeURIComponent(category)}`;
            }

            const response = await fetch(url);
            const data = await response.json();

            setContent(data);
            setLoading(false);
        } catch (error) {
            console.error('Erro ao carregar conteúdo:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        loadContent(page * 20);
    }, [page, category]);

    if (loading) return <div>Carregando...</div>;

    return (
        <div className="content-list">
            <div className="grid">
                {Array.isArray(content) && content.map((item) => (
                    <div key={item.id} className="card">
                        {item.thumbnail_url && (
                            <img 
                                src={item.thumbnail_url} 
                                alt={item.title}
                                className="thumbnail"
                            />
                        )}
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <div className="meta">
                            <span>👁️ {item.views || 0}</span>
                            <span>❤️ {item.likes || 0}</span>
                        </div>
                        <a href={`/content/${item.id}`} className="btn-watch">
                            Assistir
                        </a>
                    </div>
                ))}
            </div>

            <div className="pagination">
                <button 
                    onClick={() => setPage(Math.max(0, page - 1))}
                    disabled={page === 0}
                >
                    ← Anterior
                </button>
                <span>Página {page + 1}</span>
                <button 
                    onClick={() => setPage(page + 1)}
                    disabled={content.length < 20}
                >
                    Próxima →
                </button>
            </div>
        </div>
    );
}

// ============================================
// 4. Componente de Detalhes de Conteúdo
// ============================================

function ContentDetailComponent({ contentId }) {
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadContent = async () => {
            try {
                const response = await fetch(
                    `/DataBase/php/conteudo.php?action=get&id=${contentId}`
                );
                const data = await response.json();
                setContent(data);

                // Contar visualização
                await fetch(
                    `/DataBase/php/conteudo.php?action=view&id=${contentId}`
                );
            } catch (error) {
                console.error('Erro:', error);
            } finally {
                setLoading(false);
            }
        };

        loadContent();
    }, [contentId]);

    const handleLike = async () => {
        try {
            await fetch(
                `/DataBase/php/conteudo.php?action=like&id=${contentId}`
            );
            // Atualizar likes localmente
            setContent({
                ...content,
                likes: (content.likes || 0) + 1
            });
        } catch (error) {
            console.error('Erro ao dar like:', error);
        }
    };

    if (loading) return <div>Carregando...</div>;
    if (!content) return <div>Conteúdo não encontrado</div>;

    return (
        <div className="content-detail">
            {content.content_url && (
                content.type === 'video' ? (
                    <video width="100%" controls>
                        <source src={content.content_url} type="video/mp4" />
                    </video>
                ) : (
                    <img src={content.content_url} alt={content.title} />
                )
            )}

            <h1>{content.title}</h1>
            <p>{content.description}</p>

            <div className="stats">
                <span>👁️ {content.views} visualizações</span>
                <button onClick={handleLike}>
                    ❤️ {content.likes}
                </button>
            </div>

            <div className="author">
                <h4>Criador: {content.author_name}</h4>
            </div>
        </div>
    );
}

// ============================================
// 5. Componente de Criar Conteúdo
// ============================================

function CreateContentComponent() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Tutorial',
        is_published: false
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const userId = localStorage.getItem('userId');
            
            const response = await fetch(
                '/DataBase/php/conteudo.php?action=create',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        ...formData,
                        user_id: parseInt(userId)
                    })
                }
            );

            const data = await response.json();

            if (data.success) {
                setSuccess('Conteúdo criado com sucesso!');
                setFormData({
                    title: '',
                    description: '',
                    category: 'Tutorial',
                    is_published: false
                });
            } else {
                setError(data.message || 'Erro ao criar conteúdo');
            }
        } catch (err) {
            setError('Erro na conexão: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <h2>Criar Novo Conteúdo</h2>

            <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Título"
                required
            />

            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Descrição"
                rows="5"
            ></textarea>

            <select
                name="category"
                value={formData.category}
                onChange={handleChange}
            >
                <option value="Tutorial">Tutorial</option>
                <option value="Music">Música</option>
                <option value="Gaming">Games</option>
                <option value="Vlog">Vlog</option>
                <option value="Educational">Educacional</option>
            </select>

            <label>
                <input
                    type="checkbox"
                    name="is_published"
                    checked={formData.is_published}
                    onChange={handleChange}
                />
                Publicar agora
            </label>

            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            <button type="submit" disabled={loading}>
                {loading ? 'Criando...' : 'Criar Conteúdo'}
            </button>
        </form>
    );
}

// ============================================
// 6. Componente de Planos de Inscrição
// ============================================

function SubscriptionPlansComponent() {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPlans = async () => {
            try {
                const response = await fetch(
                    '/DataBase/php/inscricoes.php?action=plans'
                );
                const data = await response.json();
                setPlans(data);
            } catch (error) {
                console.error('Erro ao carregar planos:', error);
            } finally {
                setLoading(false);
            }
        };

        loadPlans();
    }, []);

    const handleSubscribe = async (planName, price) => {
        const userId = localStorage.getItem('userId');
        
        try {
            const response = await fetch(
                '/DataBase/php/inscricoes.php?action=create',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        user_id: parseInt(userId),
                        plan_name: planName,
                        price: price,
                        duration_days: 30
                    })
                }
            );

            const data = await response.json();
            if (data.success) {
                alert('Inscrição criada com sucesso!');
            } else {
                alert('Erro: ' + data.message);
            }
        } catch (error) {
            alert('Erro na conexão');
        }
    };

    if (loading) return <div>Carregando planos...</div>;

    return (
        <div className="plans-grid">
            {Array.isArray(plans) && plans.map((plan) => (
                <div key={plan.id} className="plan-card">
                    <h3>{plan.name}</h3>
                    <p className="price">
                        R$ {parseFloat(plan.price).toFixed(2)}
                        {plan.duration_days && ` / {plan.duration_days} dias`}
                    </p>
                    <p>{plan.description}</p>
                    
                    <ul>
                        {plan.features && JSON.parse(plan.features).map((feature, idx) => (
                            <li key={idx}>✓ {feature}</li>
                        ))}
                    </ul>

                    <button
                        onClick={() => handleSubscribe(plan.name, plan.price)}
                        className="btn-subscribe"
                    >
                        Assinar
                    </button>
                </div>
            ))}
        </div>
    );
}

// ============================================
// Exportar componentes
// ============================================

export {
    useAPI,
    LoginComponent,
    ContentListComponent,
    ContentDetailComponent,
    CreateContentComponent,
    SubscriptionPlansComponent
};
