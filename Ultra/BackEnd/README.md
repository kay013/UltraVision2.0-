# UltraVision Backend

API REST para a plataforma de streaming UltraVision.

## Instalação

```bash
cd Backend
npm install
```

## Configuração

1. Copie `.env.example` para `.env`
2. Edite o `JWT_SECRET` para uma chave segura em produção

## Executar

```bash
npm start      # produção
npm run dev    # desenvolvimento (com watch)
```

API disponível em `http://localhost:3001`

## Endpoints

### Autenticação (`/api/auth`)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/signup` | Cadastrar usuário |
| POST | `/login` | Login |

### Usuários (`/api/users`) – requer token

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/profile` | Perfil do usuário |
| PUT | `/profile` | Atualizar perfil |
| POST | `/watchlist/:contentId` | Adicionar à minha lista |
| DELETE | `/watchlist/:contentId` | Remover da minha lista |

### Conteúdo (`/api/content`)

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Listar catálogo (filtros: genre, type, search) |
| GET | `/:id` | Detalhes do conteúdo |
| POST | `/` | Criar catálogo |
| PUT | `/:id` | Atualizar catálogo |
| DELETE | `/:id` | Remover catálogo |
| POST | `/:id/upload-image` | Upload de imagem (multipart) |
| POST | `/:id/upload-video` | Upload de vídeo (multipart) |

### Assinaturas (`/api/subscriptions`)

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Listar planos |

## Exemplo de uso

### Login
```json
POST /api/auth/login
{"email": "user@email.com", "password": "senha123"}
```

### Requisições autenticadas
```
Authorization: Bearer <token>
```
