/**
 * UltraVision API Client - JavaScript
 * Cliente para consumir as APIs PHP do UltraVision
 */

class UltraVisionClient {
    constructor(baseUrl = 'http://localhost/DataBase/php') {
        this.baseUrl = baseUrl;
        this.timeout = 30000;
        this.userId = null;
        this.userToken = null;
    }

    /**
     * Fazer requisição HTTP
     */
    async request(endpoint, action, method = 'GET', data = null) {
        const url = `${this.baseUrl}/${endpoint}?action=${action}`;
        
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);

            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // ==================== AUTENTICAÇÃO ====================

    async login(email, password) {
        const result = await this.request('usuarios.php', 'authenticate', 'POST', {
            email,
            password
        });

        if (result.success && result.user) {
            this.userId = result.user.id;
            localStorage.setItem('userId', result.user.id);
            localStorage.setItem('userData', JSON.stringify(result.user));
        }

        return result;
    }

    async logout() {
        this.userId = null;
        this.userToken = null;
        localStorage.removeItem('userId');
        localStorage.removeItem('userData');
    }

    async isAuthenticated() {
        const userId = localStorage.getItem('userId');
        return userId !== null;
    }

    // ==================== USUÁRIOS ====================

    async getUsers(limit = 50, offset = 0) {
        return this.request('usuarios.php', 'list', 'GET');
    }

    async getUser(id) {
        return await fetch(`${this.baseUrl}/usuarios.php?action=get&id=${id}`)
            .then(r => r.json());
    }

    async createUser(userData) {
        return this.request('usuarios.php', 'create', 'POST', userData);
    }

    async updateUser(id, userData) {
        const url = `${this.baseUrl}/usuarios.php?action=update&id=${id}`;
        
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        return await response.json();
    }

    async getUserStats() {
        return this.request('usuarios.php', 'stats');
    }

    // ==================== CONTEÚDO ====================

    async getContent(limit = 50, offset = 0, category = null) {
        let endpoint = `${this.baseUrl}/conteudo.php?action=list&limit=${limit}&offset=${offset}`;
        if (category) {
            endpoint += `&category=${encodeURIComponent(category)}`;
        }
        return await fetch(endpoint).then(r => r.json());
    }

    async getContentById(id) {
        return await fetch(`${this.baseUrl}/conteudo.php?action=get&id=${id}`)
            .then(r => r.json());
    }

    async createContent(contentData) {
        return this.request('conteudo.php', 'create', 'POST', contentData);
    }

    async updateContent(id, contentData) {
        const url = `${this.baseUrl}/conteudo.php?action=update&id=${id}`;
        
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(contentData)
        });

        return await response.json();
    }

    async deleteContent(id) {
        const url = `${this.baseUrl}/conteudo.php?action=delete&id=${id}`;
        
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        return await response.json();
    }

    async getPopularContent(limit = 10) {
        return await fetch(`${this.baseUrl}/conteudo.php?action=popular&limit=${limit}`)
            .then(r => r.json());
    }

    async viewContent(id) {
        return await fetch(`${this.baseUrl}/conteudo.php?action=view&id=${id}`)
            .then(r => r.json());
    }

    async likeContent(id) {
        return await fetch(`${this.baseUrl}/conteudo.php?action=like&id=${id}`)
            .then(r => r.json());
    }

    async getContentStats() {
        return this.request('conteudo.php', 'stats');
    }

    // ==================== MÍDIA ====================

    async getMedia(limit = 50, offset = 0, contentId = null) {
        let endpoint = `${this.baseUrl}/list_midia.php?action=list&limit=${limit}&offset=${offset}`;
        if (contentId) {
            endpoint += `&content_id=${contentId}`;
        }
        return await fetch(endpoint).then(r => r.json());
    }

    async addMedia(mediaData) {
        return this.request('list_midia.php', 'add', 'POST', mediaData);
    }

    async getMediaStats() {
        return this.request('list_midia.php', 'stats');
    }

    // ==================== INSCRIÇÕES ====================

    async getSubscriptions(limit = 50, offset = 0) {
        return this.request('inscricoes.php', 'list', 'GET');
    }

    async getActiveSubscription(userId) {
        return await fetch(`${this.baseUrl}/inscricoes.php?action=active&user_id=${userId}`)
            .then(r => r.json());
    }

    async createSubscription(subscriptionData) {
        return this.request('inscricoes.php', 'create', 'POST', subscriptionData);
    }

    async getPlans(activeOnly = true) {
        const endpoint = `${this.baseUrl}/inscricoes.php?action=plans&active_only=${activeOnly}`;
        return await fetch(endpoint).then(r => r.json());
    }

    async cancelSubscription(id) {
        const url = `${this.baseUrl}/inscricoes.php?action=cancel&id=${id}`;
        
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        return await response.json();
    }

    async getSubscriptionStats() {
        return this.request('inscricoes.php', 'stats');
    }

    async getRevenue() {
        return this.request('inscricoes.php', 'revenue');
    }
}

// Exemplo de uso:
/*
const api = new UltraVisionClient();

// Login
async function login() {
    const result = await api.login('joao@example.com', 'senha123');
    if (result.success) {
        console.log('Bem-vindo, ' + result.user.name);
    }
}

// Criar conteúdo
async function createContent() {
    const result = await api.createContent({
        user_id: 1,
        title: 'Meu Vídeo',
        description: 'Descrição',
        category: 'Tutorial',
        is_published: true
    });
    
    if (result.success) {
        console.log('Conteúdo criado com ID:', result.id);
    }
}

// Listar conteúdo popular
async function showPopular() {
    const content = await api.getPopularContent(10);
    console.log(content);
}

// Obter planos
async function showPlans() {
    const plans = await api.getPlans();
    console.log(plans);
}
*/

// Export para módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UltraVisionClient;
}
