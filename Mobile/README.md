# UltraVision Mobile App

Aplicação mobile react native do UltraVision - uma plataforma de streaming de vídeo com suporte a offline.

## 🚀 Funcionalidades

- ✅ **Autenticação**: Login e cadastro seguro
- ✅ **Catálogo de Conteúdo**: Browse e busca de vídeos
- ✅ **Player de Vídeo**: Reprodução de vídeos com controles nativos
- ✅ **Downloads Offline**: Baixe vídeos para assistir sem internet
- ✅ **Planos de Assinatura**: Múltiplos planos com diferentes features
- ✅ **Perfil de Usuário**: Gerenciamento de conta e perfil
- ✅ **Configurações**: Personalize sua experiência

## 📋 Requisitos

- Node.js 16+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator ou Xcode (para iOS)
- Android Studio ou Android Emulator (para Android)

## 🔧 Instalação

```bash
# Instalar dependências
npm install

# ou com yarn
yarn install
```

## 🎯 Executar a Aplicação

```bash
# Iniciar o servidor Expo
npm start

# ou com yarn
yarn start
```

Escanear o QR code com:
- **iOS**: Camera app do iPhone
- **Android**: Expo Go app

### Executar em plataforma específica

```bash
# iOS
npm run ios

# Android
npm run android

# Web (preview)
npm run web
```

## 📁 Estrutura do Projeto

```
Mobile/
├── src/
│   ├── api/
│   │   ├── client.js          # Configuração do axios
│   │   └── services.js        # Serviços de API
│   ├── components/
│   │   ├── Button.jsx         # Componente de botão
│   │   ├── Input.jsx          # Componente de input
│   │   ├── ContentCard.jsx    # Card de conteúdo
│   │   └── LoadingState.jsx   # Estados de loading/erro
│   ├── screens/
│   │   ├── LoginScreen.jsx
│   │   ├── SignupScreen.jsx
│   │   ├── ForgotPasswordScreen.jsx
│   │   ├── CatalogScreen.jsx
│   │   ├── ContentScreen.jsx
│   │   ├── PlansScreen.jsx
│   │   ├── ProfileScreen.jsx
│   │   ├── ChangePasswordScreen.jsx
│   │   ├── HelpScreen.jsx
│   │   └── SettingsScreen.jsx
│   ├── store/
│   │   ├── authStore.js       # Zustand store de auth
│   │   ├── contentStore.js    # Zustand store de conteúdo
│   │   └── subscriptionStore.js # Zustand store de assinatura
│   └── navigation/
│       └── RootNavigator.jsx  # Navegação principal
├── App.jsx                    # Componente raiz
├── app.json                   # Configuração da app
├── package.json
└── README.md
```

## 🔐 Autenticação

### Fluxo de Login

1. Usuário entra com email e senha
2. Credenciais são enviadas para `/api/auth/login`
3. Token JWT é retornado e armazenado no `AsyncStorage`
4. Aplicação navega para a tela principal

### Refresh de Token

Implementar no interceptor de respostas (linhas 33-38 em `api/client.js`)

## 📱 Configuração de Variáveis de Ambiente

Criar `.env` ou `.env.local` na raiz do projeto:

```
EXPO_PUBLIC_API_URL=http://localhost:5000/api
EXPO_PUBLIC_ENVIRONMENT=development
```

## 🎨 Design System

Cores principais:
- **Primary**: `#4F46E5` (Roxo)
- **Background**: `#111827` (Preto)
- **Secondary**: `#1F2937` (Cinza escuro)
- **Accent**: `#10B981` (Verde)

## 📦 Dependências Principais

- **expo**: Platform/framework React Native
- **react-navigation**: Sistema de navegação
- **zustand**: State management
- **axios**: HTTP client
- **expo-av**: API de áudio/vídeo
- **expo-file-system**: Gerenciamento de arquivos

## 🧪 Testing

```bash
npm test
```

## 🚀 Build & Deploy

### EAS Build (Expo)

```bash
# Login na conta Expo
eas login

# Build para iOS
eas build --platform ios

# Build para Android
eas build --platform android
```

## 🐛 Troubleshooting

### Problema: "Cannot find module"
```bash
npm install
cd ios && pod install && cd ..
```

### Problema: Port 19000 já em uso
```bash
expo start -p 19001
```

### Problema: Limpeza completa
```bash
rm -rf node_modules .expo
npm install
```

## 💬 Suporte

Para reportar bugs ou enviar feature requests, contacte: support@ultravision.com

## 📄 Licença

© 2026 UltraVision. Todos os direitos reservados.
