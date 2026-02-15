# UltraVision - Web (React)

Frontend React da plataforma de streaming UltraVision.

## Tecnologias

- React 18
- React Router v6
- Vite 5

## Instalação

```bash
npm install
```

## Executar

```bash
npm run dev     # Desenvolvimento (http://localhost:5173)
npm run build   # Build de produção
npm run preview # Preview do build
```

## Backend

O frontend faz proxy das requisições `/api` para o backend em `http://localhost:3001`. Inicie o backend antes:

```bash
cd ../Backend && npm start
```

## Rotas

| Rota | Página |
|------|--------|
| / | Home |
| /catalog | Catálogo |
| /content/:id | Detalhes do conteúdo |
| /login | Login |
| /signup | Cadastro |
| /profile | Perfil (requer login) |
| /settings | Configurações |
| /help | Ajuda |
| /about | Sobre |
| /contact | Contato |
