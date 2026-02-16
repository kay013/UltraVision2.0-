# 🚀 UltraVision - Guia de Instalação e Configuração

Guia completo para configurar e usar o banco de dados e APIs do projeto UltraVision.

## 📋 Pré-requisitos

- MySQL 5.7 ou superior
- PHP 7.4 ou superior
- Servidor web (Apache, Nginx, etc.)
- Editor de texto ou IDE

---

## 🔧 Instalação

### 1. Importar o Banco de Dados

#### Opção A: Via Command Line

```bash
mysql -u root -p ultravision_db < schema.sql
```

#### Opção B: Via phpMyAdmin

1. Acesse `http://localhost/phpmyadmin`
2. Clique em **"Importar"**
3. Selecione o arquivo `schema.sql`
4. Clique em **"Executar"**

### 2. Configurar Credenciais do Banco de Dados

Edite o arquivo `conexao.php`:

```php
private $host = 'localhost';      // Host do MySQL
private $db_name = 'ultravision_db';  // Nome da database
private $user = 'root';           // Usuário MySQL
private $password = '';           // Senha MySQL
private $port = 3306;             // Porta MySQL
```

### 3. Configurar Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` baseado em `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```
DB_HOST=localhost
DB_NAME=ultravision_db
DB_USER=root
DB_PASS=sua_senha_aqui
DB_PORT=3306
API_BASE_URL=http://localhost/DataBase/php
ENVIRONMENT=development
```

### 4. Criar Pastas de Upload (se necessário)

```bash
mkdir -p uploads/images
mkdir -p uploads/videos
chmod 755 uploads
chmod 755 uploads/images
chmod 755 uploads/videos
```

---

## 🧪 Testando a Configuração

### 1. Acessar o Testador de API

Abra no navegador:

```
http://localhost/DataBase/php/test.php
```

Você verá uma interface para testar todos os endpoints.

### 2. Testar via cURL

```bash
# Testar conexão
curl http://localhost/DataBase/php/usuarios.php?action=list

# Criar usuário
curl -X POST http://localhost/DataBase/php/usuarios.php?action=create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Verificar Logs

Localize possíveis erros em:
- Logs do servidor web
- Logs do PHP
- phpMyAdmin (status da conexão)

---

## 📁 Estrutura de Arquivos

```
DataBase/
├── schema.sql              # Schema do banco de dados
├── README.md              # Documentação das APIs
├── SETUP.md              # Este arquivo
└── php/
    ├── conexao.php       # Classe de conexão PDO
    ├── config.php        # Configurações globais
    ├── helpers.php       # Classes auxiliares (UltraVisionAPI)
    ├── usuarios.php      # API de usuários
    ├── conteudo.php      # API de conteúdo
    ├── list_midia.php    # API de mídia
    ├── inscricoes.php    # API de inscrições
    ├── client.js         # Cliente JavaScript
    ├── test.php          # Testador de API (Web UI)
    ├── .env.example      # Exemplo de configuração
    └── .env             # Configuração (criar do .env.example)
```

---

## 🔌 Usando as APIs

### JavaScript/Fetch

```javascript
// Importar cliente
<script src="/DataBase/php/client.js"></script>

// Criar instância
const api = new UltraVisionClient();

// Usar
const user = await api.login('email@example.com', 'senha');
const content = await api.getPopularContent(10);
```

### PHP

```php
require_once 'DataBase/php/helpers.php';

$api = new UltraVisionAPI();

// Criar usuário
$result = $api->createUser('João', 'joao@example.com', 'senha123');

// Listar conteúdo
$content = $api->listContent(10, 0, 'Tutorial');
```

### cURL

```bash
curl -X POST http://localhost/DataBase/php/usuarios.php?action=create \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

---

## 🛡️ Segurança

### Recomendações

1. **Altere as Credenciais Padrão**
   - Altere `DB_USER` e `DB_PASS`
   - Altere `JWT_SECRET`

2. **Use HTTPS em Produção**
   - Configure SSL/TLS
   - Atualize `API_BASE_URL` para HTTPS

3. **Configure CORS Corretamente**
   - Edite `ALLOWED_ORIGINS` para seus domínios

4. **Proteja Senhas**
   - Senhas são criptografadas com Bcrypt
   - Nunca armazene senhas em plain text

5. **Configurações de Produção**
   ```env
   ENVIRONMENT=production
   DEBUG_MODE=false
   SESSION_COOKIE_SECURE=true
   SESSION_COOKIE_HTTPONLY=true
   ```

---

## 🐛 Resolução de Problemas

### Erro: "Conexão recusada"

**Solução:**
- Verifique se MySQL está rodando
- Verifique credenciais em `conexao.php`
- Verifique se a database foi criada

```bash
# Linux/Mac
mysql -u root -p -e "SHOW DATABASES;"

# Windows
mysql -u root -p -e "SHOW DATABASES;"
```

### Erro: "Table not found"

**Solução:**
- Reimporte o `schema.sql`
- Verifique se o nome da database está correto

```bash
mysql -u root -p < schema.sql
```

### Erro: "Access denied for user"

**Solução:**
- Verifique usuario e senha em `conexao.php`
- Resete a senha do MySQL se necessário

```bash
# MySQL
ALTER USER 'root'@'localhost' IDENTIFIED BY 'nova_senha';
FLUSH PRIVILEGES;
```

### Erro: "Permission denied" (uploads)

**Solução:**
- Verifique permissões da pasta de upload
- Linux/Mac:

```bash
chmod 755 uploads
chmod 755 uploads/images
chmod 755 uploads/videos
```

- Windows: Clique direito > Propriedades > Permissões

### API retorna JSON vazio

**Solução:**
1. Verifique a URL está correta
2. Verifique se `action` está no query string
3. Ative `DEBUG_MODE=true` e veja erros
4. Verifique logs do servidor web

---

## 📊 Dados de Exemplo

### Inserir Usuário de Teste

```php
// Via PHP
$api = new UltraVisionAPI();
$api->createUser(
    'João Silva',
    'joao@example.com',
    'senha123',
    '11999999999',
    'Brasil'
);
```

### Inserir Plano de Teste

```sql
INSERT INTO plans (name, description, price, duration_days, max_uploads, max_storage_gb, video_quality, is_active)
VALUES ('test', 'Plano de Teste', 0, 30, 5, 5, '720p', TRUE);
```

---

## 📚 Documentação Adicional

- Ver [README.md](./README.md) para documentação completa das APIs
- Ver comentários nos arquivos PHP para mais detalhes

---

## 🆘 Suporte

Para problemas:

1. Verifique este guia
2. Verifique logs do servidor
3. Ative `DEBUG_MODE=true` em `config.php`
4. Teste via `test.php`

---

## ✅ Checklist de Instalação

- [ ] MySQL instalado e rodando
- [ ] Database importada via schema.sql
- [ ] Credenciais configuradas em conexao.php
- [ ] Pasta de uploads com permissões corretas
- [ ] test.php acessível e funcionando
- [ ] Primeira requisição à API bem-sucedida
- [ ] Segurança configurada para produção (se aplicável)

---

**Última atualização:** Fevereiro 2026

Pronto para começar! 🎉
