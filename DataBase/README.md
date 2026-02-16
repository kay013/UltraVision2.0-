# UltraVision Database & API Documentation

Documentação completa do banco de dados MySQL e APIs PHP para o projeto UltraVision.

## 📋 Índice
- [Estrutura do Banco de Dados](#estrutura-do-banco-de-dados)
- [Configuração](#configuração)
- [APIs Disponíveis](#apis-disponíveis)
- [Exemplos de Uso](#exemplos-de-uso)

---

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais

#### 1. **Users** - Informações dos Usuários
```sql
- id: INT (Primary Key)
- name: VARCHAR(100)
- email: VARCHAR(100) UNIQUE
- password: VARCHAR(255) (Hash Bcrypt)
- phone: VARCHAR(20)
- profile_image: VARCHAR(255)
- bio: TEXT
- country: VARCHAR(50)
- subscription_plan: VARCHAR(50) DEFAULT 'free'
- is_admin: BOOLEAN DEFAULT FALSE
- is_active: BOOLEAN DEFAULT TRUE
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
- deleted_at: TIMESTAMP (Soft Delete)
```

#### 2. **Subscriptions** - Inscrições/Planos
```sql
- id: INT (Primary Key)
- user_id: INT (Foreign Key → users)
- plan_name: VARCHAR(50)
- price: DECIMAL(10, 2)
- duration_days: INT
- start_date: DATETIME
- end_date: DATETIME
- status: VARCHAR(20) ('active', 'cancelled', 'expired')
- payment_method: VARCHAR(50)
- transaction_id: VARCHAR(100) UNIQUE
- auto_renewal: BOOLEAN
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### 3. **Content** - Conteúdo (Vídeos, Imagens, etc)
```sql
- id: INT (Primary Key)
- user_id: INT (Foreign Key → users)
- title: VARCHAR(255)
- description: TEXT
- category: VARCHAR(100)
- type: VARCHAR(50)
- duration: INT
- views: INT DEFAULT 0
- likes: INT DEFAULT 0
- thumbnail_url: VARCHAR(255)
- content_url: VARCHAR(255)
- is_published: BOOLEAN
- is_premium: BOOLEAN
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
- deleted_at: TIMESTAMP (Soft Delete)
```

#### 4. **Media** - Mídias (Imagens, Vídeos)
```sql
- id: INT (Primary Key)
- content_id: INT (Foreign Key → content)
- file_name: VARCHAR(255)
- file_path: VARCHAR(255)
- file_type: VARCHAR(50) (.mp4, .jpg, etc)
- file_size: INT (em bytes)
- media_type: ENUM('image', 'video')
- duration: INT (segundos, para vídeos)
- width: INT (pixels)
- height: INT (pixels)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### 5. **Interactions** - Likes, Comentários
```sql
- id: INT (Primary Key)
- user_id: INT (Foreign Key → users)
- content_id: INT (Foreign Key → content)
- interaction_type: VARCHAR(50) ('like', 'comment', 'share')
- comment: TEXT
- rating: INT (1-5)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### 6. **Plans** - Planos Disponíveis
```sql
- id: INT (Primary Key)
- name: VARCHAR(50) UNIQUE
- description: VARCHAR(255)
- price: DECIMAL(10, 2)
- duration_days: INT
- features: JSON
- max_uploads: INT
- max_storage_gb: INT
- video_quality: VARCHAR(50) ('480p', '1080p', '4K')
- is_active: BOOLEAN
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### 7. **Audit Logs** - Registro de Atividades
```sql
- id: INT (Primary Key)
- user_id: INT (Foreign Key → users)
- action: VARCHAR(100)
- description: TEXT
- ip_address: VARCHAR(45)
- user_agent: VARCHAR(255)
- created_at: TIMESTAMP
```

---

## ⚙️ Configuração

### 1. Importar Schema SQL

```bash
mysql -u root -p < schema.sql
```

Ou através do phpMyAdmin:
1. Acesse http://localhost/phpmyadmin
2. Clique em "Importar"
3. Selecione o arquivo `schema.sql`
4. Clique em "Executar"

### 2. Configurar Conexão (conexao.php)

Edite os parâmetros de conexão se necessário:

```php
private $host = 'localhost';
private $db_name = 'ultravision_db';
private $user = 'root';
private $password = '';
private $port = 3306;
```

---

## 🔌 APIs Disponíveis

### Uso Geral

As APIs retornam respostas em JSON. Todas as requisições devem incluir o header:
```
Content-Type: application/json
```

### 1. **API de Usuários** (`usuarios.php`)

#### Listar Usuários
```
GET /usuarios.php?action=list&limit=50&offset=0
```

#### Obter Usuário
```
GET /usuarios.php?action=get&id=1
```

#### Criar Usuário
```
POST /usuarios.php?action=create
Body: {
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123",
    "phone": "11999999999",
    "country": "Brasil",
    "bio": "Criador de conteúdo",
    "subscription_plan": "free"
}
```

#### Atualizar Usuário
```
PUT /usuarios.php?action=update&id=1
Body: {
    "name": "João Silva Atualizado",
    "phone": "11988888888",
    "bio": "Novo bio"
}
```

#### Deletar Usuário
```
DELETE /usuarios.php?action=delete&id=1
```

#### Autenticar Usuário
```
POST /usuarios.php?action=authenticate
Body: {
    "email": "joao@example.com",
    "password": "senha123"
}
```

#### Estatísticas de Usuários
```
GET /usuarios.php?action=stats
```

---

### 2. **API de Conteúdo** (`conteudo.php`)

#### Listar Conteúdo
```
GET /conteudo.php?action=list&limit=50&offset=0&category=Tutorial&published=1&user_id=1
```

#### Obter Conteúdo
```
GET /conteudo.php?action=get&id=1
```

#### Criar Conteúdo
```
POST /conteudo.php?action=create
Body: {
    "user_id": 1,
    "title": "Meu Vídeo",
    "description": "Descrição do vídeo",
    "category": "Tutorial",
    "type": "video",
    "duration": 300,
    "thumbnail_url": "/uploads/thumb.jpg",
    "content_url": "/uploads/video.mp4",
    "is_published": true,
    "is_premium": false
}
```

#### Atualizar Conteúdo
```
PUT /conteudo.php?action=update&id=1
Body: {
    "title": "Novo Título",
    "is_published": true
}
```

#### Deletar Conteúdo
```
DELETE /conteudo.php?action=delete&id=1
```

#### Adicionar Visualização
```
GET /conteudo.php?action=view&id=1
```

#### Adicionar Like
```
GET /conteudo.php?action=like&id=1
```

#### Conteúdo por Categoria
```
GET /conteudo.php?action=category&category=Tutorial&limit=10&offset=0
```

#### Conteúdo Popular
```
GET /conteudo.php?action=popular&limit=10
```

#### Estatísticas de Conteúdo
```
GET /conteudo.php?action=stats
```

---

### 3. **API de Mídia** (`list_midia.php`)

#### Listar Mídias
```
GET /list_midia.php?action=list&limit=50&offset=0&content_id=1
```

#### Obter Mídia
```
GET /list_midia.php?action=get&id=1
```

#### Adicionar Mídia
```
POST /list_midia.php?action=add
Body: {
    "content_id": 1,
    "file_name": "video.mp4",
    "file_path": "/uploads/videos/video.mp4",
    "file_type": "video/mp4",
    "file_size": 50000000,
    "media_type": "video",
    "duration": 300,
    "width": 1920,
    "height": 1080
}
```

#### Atualizar Mídia
```
PUT /list_midia.php?action=update&id=1
Body: {
    "file_name": "novo_nome.mp4",
    "duration": 320
}
```

#### Deletar Mídia
```
DELETE /list_midia.php?action=delete&id=1
```

#### Estatísticas de Mídia
```
GET /list_midia.php?action=stats
```

#### Contar por Tipo
```
GET /list_midia.php?action=count_by_type
```

---

### 4. **API de Inscrições** (`inscricoes.php`)

#### Listar Inscrições
```
GET /inscricoes.php?action=list&limit=50&offset=0&user_id=1&status=active
```

#### Obter Inscrição
```
GET /inscricoes.php?action=get&id=1
```

#### Obter Inscrição Ativa do Usuário
```
GET /inscricoes.php?action=active&user_id=1
```

#### Criar Inscrição
```
POST /inscricoes.php?action=create
Body: {
    "user_id": 1,
    "plan_name": "pro",
    "price": 29.90,
    "duration_days": 30,
    "payment_method": "credit_card",
    "transaction_id": "TRX123456",
    "auto_renewal": true
}
```

#### Atualizar Inscrição
```
PUT /inscricoes.php?action=update&id=1
Body: {
    "status": "active",
    "auto_renewal": false
}
```

#### Cancelar Inscrição
```
PUT /inscricoes.php?action=cancel&id=1
```

#### Renovar Inscrição
```
PUT /inscricoes.php?action=renew&id=1&duration_days=30
```

#### Deletar Inscrição
```
DELETE /inscricoes.php?action=delete&id=1
```

#### Listar Planos
```
GET /inscricoes.php?action=plans&active_only=true
```

#### Receita por Plano
```
GET /inscricoes.php?action=revenue
```

#### Estatísticas de Inscrições
```
GET /inscricoes.php?action=stats
```

---

## 📝 Exemplos de Uso

### JavaScript/Fetch API

```javascript
// Criar usuário
async function criarUsuario() {
    const response = await fetch('/DataBase/php/usuarios.php?action=create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: 'Maria Silva',
            email: 'maria@example.com',
            password: 'senha123',
            country: 'Brasil'
        })
    });
    
    const data = await response.json();
    console.log(data);
}

// Autenticar usuário
async function autenticar(email, password) {
    const response = await fetch('/DataBase/php/usuarios.php?action=authenticate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    if (data.success) {
        console.log('Logado como:', data.user.name);
        localStorage.setItem('userId', data.user.id);
    }
}

// Listar conteúdo
async function listarConteudo() {
    const response = await fetch('/DataBase/php/conteudo.php?action=list&limit=20');
    const data = await response.json();
    console.log('Conteúdo:', data);
}

// Criar conteúdo
async function criarConteudo(userId) {
    const response = await fetch('/DataBase/php/conteudo.php?action=create', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            user_id: userId,
            title: 'Novo Vídeo Tutorial',
            description: 'Um tutorial muito interessante',
            category: 'Tutorial',
            type: 'video',
            is_published: true
        })
    });
    
    const data = await response.json();
    console.log(data);
}
```

### cURL (Command Line)

```bash
# Criar usuário
curl -X POST http://localhost/DataBase/php/usuarios.php?action=create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João",
    "email": "joao@example.com",
    "password": "senha123"
  }'

# Autenticar
curl -X POST http://localhost/DataBase/php/usuarios.php?action=authenticate \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'

# Listar usuários
curl http://localhost/DataBase/php/usuarios.php?action=list&limit=10

# Criar conteúdo
curl -X POST http://localhost/DataBase/php/conteudo.php?action=create \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "title": "Meu Vídeo",
    "category": "Tutorial",
    "is_published": true
  }'
```

---

## 🛡️ Segurança

- Senhas são criptografadas com Bcrypt
- Prepared Statements protegem contra SQL Injection
- CORS headers configurados
- Soft deletes preservam dados históricos
- Validação de entrada obrigatória

---

## 📊 Índices de Performance

O banco possui índices otimizados para:
- Buscas por ID
- Buscas por email
- Buscas por categoria
- Filtros de status
- Ordenação por datas

---

## 📞 Suporte

Para dúvidas ou problemas, verifique:
1. Se o servidor MySQL está rodando
2. Se o nome da database está correto
3. Se as credenciais estão corretas em `conexao.php`
4. Os logs do servidor web

---

**Última atualização:** Fevereiro 2026
