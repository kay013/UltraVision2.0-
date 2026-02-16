# 📚 UltraVision Database & API - Índice Completo

Bem-vindo ao banco de dados e APIs do UltraVision! Esta é uma documentação completa do sistema.

## 📂 Estrutura de Arquivos

```
DataBase/
├── schema.sql                    # ✅ Schema SQL completo do banco
├── README.md                     # 📖 Documentação das APIs (detalhada)
├── SETUP.md                      # 🔧 Guia de instalação e configuração
├── INDEX.md                      # 📚 Este arquivo - Índice e visão geral
│
└── php/
    ├── Conexão e Config
    │   ├── conexao.php          # ✅ Classe PDO para conexão
    │   └── config.php           # ⚙️ Configurações globais
    │
    ├── APIs Principais (CRUD)
    │   ├── usuarios.php         # ✅ API de usuários
    │   ├── conteudo.php         # ✅ API de conteúdo
    │   ├── list_midia.php       # ✅ API de mídia
    │   └── inscricoes.php       # ✅ API de inscrições
    │
    ├── Clientes e Exemplos
    │   ├── helpers.php          # 🛠️ Classe UltraVisionAPI (PHP)
    │   ├── client.js            # 🛠️ Classe UltraVisionClient (JavaScript)
    │   ├── react-examples.jsx   # 🛠️ Exemplos de componentes React
    │   └── test.php             # 🧪 Testador de APIs (Web UI)
    │
    └── Configuração
        ├── .env.example         # 📋 Exemplo de variáveis de ambiente
        └── .env                 # 🔐 Variáveis de ambiente (criar)
```

---

## 🚀 Guia Rápido

### 1️⃣ Instalação (5 minutos)

```bash
# 1. Importar schema SQL
mysql -u root -p < schema.sql

# 2. Editar credenciais em php/conexao.php
# 3. Criar .env baseado em .env.example
# 4. Testar em http://localhost/DataBase/php/test.php
```

### 2️⃣ Usar a API via JavaScript

```javascript
// Importar
<script src="/DataBase/php/client.js"></script>

// Usar
const api = new UltraVisionClient();
const user = await api.login('email@example.com', 'senha');
const content = await api.getPopularContent(10);
```

### 3️⃣ Usar a API via PHP

```php
require_once 'DataBase/php/helpers.php';

$api = new UltraVisionAPI();
$result = $api->createUser('João', 'joao@example.com', 'senha');
```

---

## 📊 Entidades do Banco de Dados

### Users (Usuários)
- Armazena informações de usuários
- Auth com senha Bcrypt
- Soft delete com `deleted_at`

### Content (Conteúdo)
- Vídeos, imagens, artigos
- Rastreia views e likes
- Pode ser publicado ou rascunho

### Media (Mídia)
- Arquivo específico de conteúdo
- Rastreia tamanho, tipo, dimensões
- Suporta imagens e vídeos

### Subscriptions (Inscrições)
- Rastreia planos dos usuários
- Auto-renewal automático
- Rastreia datas de início/fim

### Interactions (Interações)
- Likes, comentários, ratings
- Ligação com usuário e conteúdo

### Plans (Planos)
- Definição de planos disponíveis
- Features em JSON
- Preço e storage

### Audit Logs (Logs de Auditoria)
- Registra ações importantes
- IP e User Agent
- Para auditoria de segurança

---

## 🔌 Endpoints Disponíveis

### Usuários (`usuarios.php`)
| Ação | Método | Descrição |
|------|--------|-----------|
| `list` | GET | Listar usuários |
| `get` | GET | Obter usuário |
| `create` | POST | Criar usuário |
| `update` | PUT | Atualizar usuário |
| `delete` | DELETE | Deletar usuário |
| `authenticate` | POST | Auth do usuário |
| `stats` | GET | Estatísticas |

### Conteúdo (`conteudo.php`)
| Ação | Método | Descrição |
|------|--------|-----------|
| `list` | GET | Listar conteúdo |
| `get` | GET | Obter conteúdo |
| `create` | POST | Criar conteúdo |
| `update` | PUT | Atualizar conteúdo |
| `delete` | DELETE | Deletar conteúdo |
| `view` | GET | Contar visualização |
| `like` | GET | Adicionar like |
| `popular` | GET | Conteúdo popular |
| `category` | GET | Por categoria |
| `stats` | GET | Estatísticas |

### Mídia (`list_midia.php`)
| Ação | Método | Descrição |
|------|--------|-----------|
| `list` | GET | Listar mídias |
| `get` | GET | Obter mídia |
| `add` | POST | Adicionar mídia |
| `update` | PUT | Atualizar mídia |
| `delete` | DELETE | Deletar mídia |
| `stats` | GET | Estatísticas |
| `count_by_type` | GET | Por tipo |

### Inscrições (`inscricoes.php`)
| Ação | Método | Descrição |
|------|--------|-----------|
| `list` | GET | Listar inscrições |
| `get` | GET | Obter inscrição |
| `active` | GET | Inscrição ativa |
| `create` | POST | Criar inscrição |
| `update` | PUT | Atualizar inscrição |
| `delete` | DELETE | Deletar inscrição |
| `cancel` | PUT | Cancelar inscrição |
| `renew` | PUT | Renovar inscrição |
| `plans` | GET | Listar planos |
| `revenue` | GET | Receita por plano |
| `stats` | GET | Estatísticas |

---

## 🔐 Autenticação & Segurança

### Criptografia
- **Senhas**: Bcrypt (PASSWORD_BCRYPT)
- **Cookies**: HTTPOnly + Secure em produção
- **Dados Sensíveis**: Nunca em plain text

### CORS
Domínios permitidos em `config.php`:
```php
ALLOWED_ORIGINS = 'http://localhost,http://yoursite.com'
```

### SQL Injection
Protegido via Prepared Statements (PDO)

### Rate Limiting
Configure em `.env`:
```
RATE_LIMIT_ENABLED=true
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW=60
```

---

## 📝 Exemplos Rápidos

### Crear Conta

```javascript
const api = new UltraVisionClient();
await api.createUser({
    name: 'João Silva',
    email: 'joao@example.com',
    password: 'senha123'
});
```

### Login

```javascript
const result = await api.login('joao@example.com', 'senha123');
if (result.success) {
    console.log('Bem-vindo, ' + result.user.name);
}
```

### Upload de Conteúdo

```javascript
await api.createContent({
    user_id: userId,
    title: 'Meu Vídeo',
    description: 'Descrição do vídeo',
    category: 'Tutorial',
    is_published: true
});
```

### Assinar Plano

```javascript
await api.createSubscription({
    user_id: userId,
    plan_name: 'pro',
    price: 29.90,
    duration_days: 30
});
```

---

## 🧪 Testar as APIs

### Via Web UI
Acesse: `http://localhost/DataBase/php/test.php`

### Via cURL
```bash
curl -X POST http://localhost/DataBase/php/usuarios.php?action=create \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"123"}'
```

### Via Postman
1. Importar endpoints em Postman
2. Usar como exemplo: `/DataBase/php/usuarios.php?action=list`

---

## 🐛 Troubleshooting

### "Connection refused"
→ Verifique se MySQL está rodando

### "Access denied"
→ Verifique credenciais em `conexao.php`

### "Table not found"
→ Re-importe `schema.sql`

### "Permission denied" (uploads)
→ `chmod 755 uploads` (Linux/Mac)

### API retorna JSON vazio
→ Ative `DEBUG_MODE=true` em `config.php`

---

## 📖 Documentação Adicional

| Arquivo | Conteúdo |
|---------|----------|
| [README.md](./README.md) | 📚 Documentação completa das APIs |
| [SETUP.md](./SETUP.md) | 🔧 Guia de instalação e configuração |
| [schema.sql](./schema.sql) | 💾 Schema SQL do banco |
| [php/helpers.php](./php/helpers.php) | 🛠️ Classe UltraVisionAPI |
| [php/client.js](./php/client.js) | 🛠️ Classe JavaScript |
| [php/react-examples.jsx](./php/react-examples.jsx) | ⚛️ Exemplos React |

---

## 🎯 Roadmap de Uso

1. **Instalação** → [SETUP.md](./SETUP.md)
2. **Teste** → `test.php`
3. **Desenvolvimento** → Use [client.js](./php/client.js) ou [helpers.php](./php/helpers.php)
4. **Produção** → Configure segurança em `.env`

---

## 📞 Suporte Rápido

**Precisa de ajuda?**

1. Verifique [SETUP.md](./SETUP.md) - Guia de instalação
2. Verifique [README.md](./README.md) - Documentação API
3. Ative `DEBUG_MODE=true` para ver erros
4. Teste via `test.php` para validar

---

## ✨ Features Implementadas

✅ **Banco de Dados Completo**
- 7 tabelas principais
- Relacionamentos e índices
- Soft deletes
- Timestamps automáticos

✅ **APIs RESTful**
- CRUD completo
- Filtros e paginação
- Validação de dados
- Tratamento de erros

✅ **Segurança**
- Senhas com Bcrypt
- Prepared Statements
- CORS configurável
- Soft deletes

✅ **Clientes**
- PHP (helpers.php)
- JavaScript (client.js)
- React (react-examples.jsx)

✅ **Documentação**
- README completo
- SETUP.md detalhado
- Exemplos de código
- Testador Web (test.php)

---

## 🎉 Pronto para Começar?

1. Siga o [SETUP.md](./SETUP.md)
2. Acesse `test.php` para validar
3. Comece a desenvolver!

---

**Última atualização:** Fevereiro 2026  
**Versão:** 1.0.0
