cdmobile/
├── README.md                          # Documentação
├── App.jsx                            # Entrada da aplicação
├── app.json                           # Configuração Expo
├── package.json                       # Dependências
├── .gitignore
├── assets/
│   ├── icon.png                       # Ícone da app
│   ├── splash.png                     # Tela de splash
│   ├── adaptive-icon.png              # Ícone adaptativo Android
│   └── favicon.png                    # Favicon
├── src/
│   ├── api/
│   │   ├── client.js                  # Cliente HTTP (Axios)
│   │   └── services.js                # Serviços de API
│   ├── components/
│   │   ├── Button.jsx                 # Botão reutilizável
│   │   ├── Input.jsx                  # Input reutilizável
│   │   ├── ContentCard.jsx            # Card de conteúdo
│   │   └── LoadingState.jsx           # Componentes de loading/erro
│   ├── screens/
│   │   ├── LoginScreen.jsx            # Tela de login
│   │   ├── SignupScreen.jsx           # Tela de cadastro
│   │   ├── ForgotPasswordScreen.jsx   # Tela de reset de senha
│   │   ├── CatalogScreen.jsx          # Tela de catálogo
│   │   ├── ContentScreen.jsx          # Tela de detalhes do vídeo
│   │   ├── PlansScreen.jsx            # Tela de planos
│   │   ├── ProfileScreen.jsx          # Tela de perfil
│   │   ├── ChangePasswordScreen.jsx   # Tela de alterar senha
│   │   ├── HelpScreen.jsx             # Tela de ajuda/FAQ
│   │   └── SettingsScreen.jsx         # Tela de configurações
│   ├── store/
│   │   ├── authStore.js               # State de autenticação (Zustand)
│   │   ├── contentStore.js            # State de conteúdo (Zustand)
│   │   ├── subscriptionStore.js       # State de assinatura (Zustand)
│   │   └── downloadStore.js           # State de downloads (Zustand)
│   └── navigation/
│       └── RootNavigator.jsx          # Navegação principal
└── .env.example                       # Variáveis de exemplo

## Arquitetura

### Stack de Tecnologia

- **Framework**: React Native + Expo
- **Navegação**: React Navigation
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Vídeo**: Expo AV
- **Icons**: Material Icons

### Fluxo de Autenticação

1. Usuário acessa a app
2. RootNavigator checa se tem token salvo
3. Se válido → AppNavigator (abas)
4. Se inválido → AuthNavigator (Login/Signup)

### Estrutura de Pastas

```
src/
├── api/          # Requisições HTTP
├── components/   # Componentes reutilizáveis
├── screens/      # Telas da aplicação
├── store/        # State management (Zustand)
├── navigation/   # Navegação
└── types/        # TypeScript types (futura)
```

## Componentes Principais

### LoginScreen
- Validação de email/senha
- Recuperação de senha
- Link para signup

### CatalogScreen
- Lista infinita de conteúdo
- Busca em tempo real
- Cards com thumbnails

### ContentScreen
- Player de vídeo nativo
- Download offline
- Compartilhamento

### PlansScreen
- Listagem de planos
- Informações detalhadas
- Sistema de assinatura

### ProfileScreen
- Edição de perfil
- Gerenciamento de assinatura
- Logout

## Stores (Zustand)

### authStore
- login, signup, logout
- verificação de token
- gerenciamento de user

### contentStore
- fetch de conteúdo
- busca
- detalhes do vídeo

### subscriptionStore
- planos disponíveis
- assinatura atual
- mudança de plano

### downloadStore
- gerenciamento de downloads
- progresso de download
- status

## Padrões de Codificação

- Componentes funcionais com hooks
- Context API para autenticação global
- Zustand para state local
- Estilos com StyleSheet
- Validação de formulários no cliente

## Recursos de Segurança

- Tokens JWT no AsyncStorage
- Interceptors para auto-refresh
- Validação de entrada
- Proteção de rotas

## Melhorias Futuras

- [ ] Push notifications
- [ ] Transcodificação adaptativa
- [ ] Histórico de visualização
- [ ] Watchlist/favoritos
- [ ] Social sharing
- [ ] Legendas automáticas
- [ ] Modo dark/light
- [ ] Testes automatizados
