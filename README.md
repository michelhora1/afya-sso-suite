<p align="center">
  <img src="public/logo.png" alt="Afya SSO Suite" width="120" />
</p>

<h1 align="center">Afya SSO Suite</h1>

<p align="center">
  Plataforma de Single Sign-On e identidade unificada para o ecossistema Afya de saude e educacao medica.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7.1-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/React_Router-7.10-CA4245?logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/License-Private-red" alt="Private" />
</p>

---

## Indice

- [Visao Geral](#visao-geral)
- [Arquitetura](#arquitetura)
- [Ecossistema Integrado](#ecossistema-integrado)
- [Tech Stack](#tech-stack)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Primeiros Passos](#primeiros-passos)
- [Scripts Disponiveis](#scripts-disponiveis)
- [Sistema de Autenticacao](#sistema-de-autenticacao)
- [Design System](#design-system)
- [Portal Dual: Developer + User](#portal-dual-developer--user)
- [API Reference](#api-reference)
- [Contribuicao](#contribuicao)

---

## Visao Geral

O **Afya SSO Suite** e a solucao centralizada de autenticacao e gestao de identidade que conecta todos os produtos do ecossistema Afya. Atraves de um unico **Afya ID**, usuarios acessam mais de 11 produtos com um login unificado, eliminando fricao e aumentando seguranca.

### Numeros-chave

| Metrica | Valor |
|---------|-------|
| Usuarios ativos | **2M+** |
| Produtos integrados | **11** |
| Endpoints documentados | **80+** |
| Uptime | **99.9%** |
| Reducao em chamados de senha | **70%** |

### O que este repositorio contem

Este repositorio e o **frontend de documentacao e portal** do SSO Suite, servindo como:

1. **Portal do Desenvolvedor** (tema escuro) — documentacao tecnica, guias de integracao, referencia de API e diagramas de arquitetura para times de engenharia.
2. **Portal do Usuario/Executivo** (tema claro) — apresentacao do produto, jornada de login, cadastro unico e visao do ecossistema para stakeholders e usuarios finais.

---

## Arquitetura

O SSO Suite segue uma arquitetura em camadas com separacao clara de responsabilidades:

```
┌─────────────────────────────────────────────────────────────────┐
│                        CAMADA DE PRODUTOS                       │
│  Portal Afya  │  Medcel  │  Whitebook  │  iClinic  │  Afya One │
└───────────────────────────┬─────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                     CAMADA DE APRESENTACAO                       │
│        SSO Frontend (React 19)  │  Widget iframe  │  Nexus Admin│
└───────────────────────────┬─────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    HUB DE LOGICA DE NEGOCIO                      │
│           NestJS  │  TypeScript  │  Prisma  │  OIDC Server      │
└───────────────────────────┬─────────────────────────────────────┘
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                       INFRAESTRUTURA                            │
│        Logto  │  PostgreSQL  │  Redis  │  AWS S3  │  SES/SNS   │
└─────────────────────────────────────────────────────────────────┘
```

### Fluxo de Autenticacao

```
Usuario ──► Produto (iClinic, Medcel...) ──► Redirect OIDC ──► SSO Login
                                                                   │
                                              ◄── Token JWT ◄──────┘
                                              ◄── Session Cookie
                                              ◄── Redirect de volta
```

---

## Ecossistema Integrado

O Afya ID conecta profissionais de saude, estudantes e gestores a todo o ecossistema:

| Produto | Descricao | Publico-Alvo |
|---------|-----------|--------------|
| **iClinic** | Software medico com gestao clinica e prontuario eletronico | Profissional, Gestor |
| **Whitebook** | Decisoes clinicas baseadas em evidencias | Profissional, Gestor |
| **Medcel** | Preparacao para Residencia Medica (metodologia PACE) | Aluno |
| **Portal Afya** | Conteudo medico e noticias por especialidade | Aluno, Profissional |
| **Glic** | App de saude para diabetes e condicoes cronicas | Profissional |
| **Afya Educacao Medica** | Pos-graduacao medica com corpo docente renomado | Aluno |
| **Afya Pos-graduacao** | Maior pos-graduacao medica do Brasil | Aluno |
| **Afya Papers** | Provas de titulos e atualizacao de especialidades | Aluno |
| **RX PRO** | Canal interativo entre laboratorios e medicos | Gestor, Profissional |
| **Afya One** | Plataforma unificada (em integracao) | Todos |

### Papeis de Acesso

- **Profissional** — Medicos e profissionais de saude em exercicio
- **Aluno** — Estudantes de medicina e pos-graduandos
- **Gestor** — Administradores de clinicas e instituicoes

---

## Tech Stack

### Core

| Tecnologia | Versao | Funcao |
|------------|--------|--------|
| [React](https://react.dev) | 19.1 | Biblioteca de UI com React Compiler |
| [Vite](https://vite.dev) | 7.1 | Build tool com HMR ultrarapido |
| [Tailwind CSS](https://tailwindcss.com) | 4.1 | Framework CSS utility-first |
| [React Router](https://reactrouter.com) | 7.10 | Roteamento client-side com lazy loading |

### UI e Ferramentas

| Tecnologia | Funcao |
|------------|--------|
| [Lucide React](https://lucide.dev) | Biblioteca de icones (40+ icones utilizados) |
| [React Syntax Highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter) | Highlighting de codigo nos exemplos da documentacao |
| [React Compiler (Babel)](https://react.dev/learn/react-compiler) | Pre-compilacao e otimizacao automatica do React 19 |

### Dev Tools

| Tecnologia | Funcao |
|------------|--------|
| ESLint 9 | Linting com regras para React Hooks e Fast Refresh |
| TypeScript Types | Definicoes de tipos para React e React DOM |

---

## Estrutura do Projeto

```
afya-sso-suite-repo/
├── public/                          # Assets estaticos
│   ├── logo.png                     # Logo principal Afya
│   └── logo.ico                     # Favicon
│
├── src/
│   ├── main.jsx                     # Entry point (React 19 + BrowserRouter)
│   ├── App.jsx                      # Configuracao de rotas com lazy loading
│   ├── index.css                    # Tailwind + design tokens + animacoes
│   │
│   ├── layouts/
│   │   ├── DocsLayout.jsx           # Layout do Portal Developer (tema escuro)
│   │   └── UserLayout.jsx           # Layout do Portal Usuario (tema claro)
│   │
│   ├── pages/
│   │   ├── Home.jsx                 # Landing page do developer portal
│   │   ├── Architecture.jsx         # Diagramas SVG interativos
│   │   ├── GettingStarted.jsx       # Guia de integracao passo a passo
│   │   ├── ApiReference.jsx         # Referencia completa da API (80+ endpoints)
│   │   ├── Screens.jsx              # Mockups e screenshots do SSO
│   │   ├── Team.jsx                 # Time e contatos
│   │   ├── Faq.jsx                  # Perguntas frequentes tecnicas
│   │   ├── Changelog.jsx            # Historico de versoes
│   │   ├── ActionPlan.jsx           # Roadmap e planos futuros
│   │   └── user/
│   │       ├── UserHome.jsx         # Landing page executiva
│   │       ├── LoginJourney.jsx     # Jornada do usuario no login
│   │       ├── CadastroUnico.jsx    # Fluxo de cadastro unificado
│   │       ├── Ecosystem.jsx        # Visao do ecossistema
│   │       └── UserArchitecture.jsx # Arquitetura para nao-tecnicos
│   │
│   ├── components/
│   │   ├── Hero.jsx                 # Hero section com animacoes
│   │   ├── Features.jsx             # Grid de features (bento layout)
│   │   ├── Navbar.jsx               # Navbar dinamica (logged/unlogged)
│   │   ├── Dashboard.jsx            # Dashboard pos-login
│   │   ├── Login.jsx                # Pagina de login (local + AFYA ID)
│   │   ├── Logout.jsx               # Fluxo de logout
│   │   ├── Account.jsx              # Pagina de conta do usuario
│   │   ├── Ecosistema.jsx           # Cards do ecossistema com filtros
│   │   ├── Footer.jsx               # Footer global
│   │   ├── Pricing.jsx              # Planos e precos
│   │   ├── Testimonials.jsx         # Depoimentos
│   │   ├── SubHeader.jsx            # Barra de info do usuario logado
│   │   ├── SSO/
│   │   │   ├── LoginButton.jsx      # Botao de login SSO
│   │   │   ├── LogoutButton.jsx     # Botao de logout SSO
│   │   │   └── SubHeader.jsx        # Sub-header com dados da sessao
│   │   └── navbars/
│   │       ├── logged/              # Navbar para usuario autenticado
│   │       └── unlogged/            # Navbar para usuario anonimo
│   │
│   ├── routes/
│   │   ├── PrivateRoute.jsx         # Protecao de rota (redirect se nao autenticado)
│   │   └── PublicRoute.jsx          # Rota publica (redirect se ja autenticado)
│   │
│   ├── lib/
│   │   └── sso/
│   │       └── auth.js              # Classe AuthSSO (core da autenticacao)
│   │
│   ├── data/
│   │   ├── ecossistema.js           # Dados dos produtos do ecossistema
│   │   └── CodeExamples.js          # Snippets de codigo para documentacao
│   │
│   ├── utils/
│   │   └── pesquisaLoader.js        # Loader de meta descriptions
│   │
│   └── assets/
│       └── react.svg
│
├── pesquisa/                        # Arquivos de pesquisa/conteudo (markdown)
├── dist/                            # Build de producao (gerado)
├── package.json
├── vite.config.js
├── eslint.config.js
└── index.html                       # HTML entry point
```

---

## Primeiros Passos

### Pre-requisitos

- **Node.js** >= 18.0
- **npm** >= 9.0

### Instalacao

```bash
# Clone o repositorio
git clone <repo-url> afya-sso-suite
cd afya-sso-suite

# Instale as dependencias
npm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

O app estara disponivel em **http://localhost:5173**

### Build de Producao

```bash
# Gere o build otimizado
npm run build

# Visualize o build localmente
npm run preview
```

---

## Scripts Disponiveis

| Script | Comando | Descricao |
|--------|---------|-----------|
| `dev` | `vite` | Inicia o dev server com HMR em `localhost:5173` |
| `build` | `vite build` | Gera build otimizado para producao em `dist/` |
| `lint` | `eslint .` | Executa linting em todo o projeto |
| `preview` | `vite preview` | Serve o build de producao localmente |

---

## Sistema de Autenticacao

### Classe AuthSSO

O core da autenticacao reside em `src/lib/sso/auth.js`. A classe `AuthSSO` gerencia o estado de sessao via `localStorage` com sincronizacao cross-tab.

#### Chaves de Storage

| Chave | Tipo | Descricao |
|-------|------|-----------|
| `afya-auth` | `boolean` | Flag de autenticacao |
| `afya-username` | `string` | Identificador do usuario |
| `afya-role` | `string` | Papel (`profissional`, `aluno`, `gestor`) |
| `afya-display-name` | `string` | Nome de exibicao |
| `afya-login-type` | `string` | Tipo de login (`local`, `AFYA ID`) |

#### Metodos Principais

```javascript
import { AuthSSO } from './lib/sso/auth';

// Login
AuthSSO.login({
  username: 'usuario@afya.com',
  role: 'profissional',
  displayName: 'Dr. Silva',
  loginType: 'AFYA ID'
});

// Verificar autenticacao
AuthSSO.isAuthenticated(); // true | false

// Acessar dados
AuthSSO.getUsername();     // 'usuario@afya.com'
AuthSSO.getRole();         // 'profissional'
AuthSSO.getName();         // 'Dr. Silva'
AuthSSO.getLoginType();    // 'AFYA ID'

// Logout (limpa todos os dados e dispara evento)
AuthSSO.logout();
```

#### Sistema de Eventos

A classe dispara o evento customizado `afya-auth-changed` a cada mudanca de estado, permitindo que qualquer componente React reaja em tempo real. Tambem escuta o evento nativo `storage` para sincronizacao entre abas do navegador.

```javascript
window.addEventListener('afya-auth-changed', () => {
  // Atualizar UI baseado no novo estado
});
```

### Metodos de Login Suportados

| Metodo | Descricao | Fluxo |
|--------|-----------|-------|
| **Login Local** | Username + senha (demo: `afya123`/`afya123`) | Form → AuthSSO.login() → Dashboard |
| **AFYA ID (SSO)** | OAuth2/OIDC via provedor externo | Redirect → OIDC Provider → Callback → Dashboard |

### Protecao de Rotas

```jsx
// Rota protegida — redireciona para /login se nao autenticado
<PrivateRoute>
  <Dashboard />
</PrivateRoute>

// Rota publica — redireciona para /dashboard se ja autenticado
<PublicRoute>
  <Login />
</PublicRoute>
```

---

## Design System

### Tokens de Cor

O projeto utiliza CSS custom properties para definir o design system:

```css
/* Cores primarias */
--afya-blue: #3b82f6;
--afya-cyan: #06b6d4;
--afya-purple: #8b5cf6;
--afya-green: #10b981;
--afya-amber: #f59e0b;
--afya-red: #ef4444;

/* Glass morphism */
--glass-bg: rgba(255, 255, 255, 0.05);
--glass-border: rgba(255, 255, 255, 0.1);
--glass-bg-hover: rgba(255, 255, 255, 0.08);

/* Glow effects */
--glow-blue: rgba(59, 130, 246, 0.3);
--glow-cyan: rgba(6, 182, 212, 0.3);
```

### Classes Utilitarias Customizadas

| Classe | Descricao |
|--------|-----------|
| `.glass` | Efeito frosted glass com backdrop-blur |
| `.glass-hover` | Glass com estado hover |
| `.glass-strong` | Glass com opacidade aumentada |
| `.gradient-text` | Gradiente azul → ciano no texto |
| `.gradient-text-warm` | Gradiente laranja → vermelho |
| `.bento-card` | Card estilo bento grid |
| `.code-block` | Estilizacao de blocos de codigo |
| `.sidebar-link` | Links de navegacao lateral |
| `.badge-new` / `.badge-status` | Badges de status |

### Animacoes

| Classe | Efeito |
|--------|--------|
| `.animate-float` | Flutuacao suave (hover) |
| `.animate-slide-up` | Deslizar de baixo para cima |
| `.animate-fade-in` | Fade in progressivo |

### Temas

| Portal | Background | Accent |
|--------|-----------|--------|
| Developer | `slate-950` (escuro) | Blue / Cyan / Purple |
| User | `white` (claro) | `#ce0058` (Afya Pink) |

---

## Portal Dual: Developer + User

### Portal do Desenvolvedor (`/`)

Tema escuro com sidebar de navegacao. Voltado para times tecnicos.

| Rota | Pagina | Conteudo |
|------|--------|----------|
| `/` | Home | Overview com stats, bento grid de features |
| `/architecture` | Arquitetura | Diagramas SVG interativos das camadas |
| `/getting-started` | Getting Started | Guia de integracao em 5+ passos |
| `/api` | API Reference | 5 grupos de endpoints (80+ no total) |
| `/screens` | Screens | Mockups e screenshots da UI |
| `/team` | Time | Contatos e membros da equipe |
| `/faq` | FAQ | Perguntas tecnicas frequentes |
| `/changelog` | Changelog | Historico de versoes |
| `/action-plan` | Action Plan | Roadmap e proximos passos |

### Portal do Usuario (`/user`)

Tema claro com navegacao horizontal. Voltado para stakeholders e usuarios.

| Rota | Pagina | Conteudo |
|------|--------|----------|
| `/user` | Home | Metricas de impacto e propostas de valor |
| `/user/login-journey` | Jornada de Login | Fluxo visual do login unificado |
| `/user/cadastro-unico` | Cadastro Unico | Processo de unificacao de contas |
| `/user/ecosystem` | Ecossistema | Produtos com badges de status |
| `/user/architecture` | Arquitetura | Visao tecnica simplificada para executivos |

---

## API Reference

O SSO Suite expoe 5 grupos principais de endpoints:

### 1. Autenticacao (`/auth`)

Fluxos de login, troca de tokens, user info, reset de senha e MFA.

### 2. Well-Known (`/.well-known`)

JWKS (chaves publicas) e OpenID Configuration para descoberta automatica.

### 3. Registro (`/register`)

Lookup de contas existentes, fluxo de cadastro e verificacao de email/telefone.

### 4. Account Center

Gestao de perfil, emails, telefones, sessoes ativas e documentos vinculados.

### 5. Console Admin

Gerenciamento de aplicacoes, logs de auditoria e configuracoes administrativas.

> Consulte a pagina **API Reference** (`/api`) no portal para documentacao completa com exemplos de request/response.

---

## Contribuicao

### Convencoes

- **Componentes**: PascalCase (`LoginButton.jsx`)
- **Utilitarios**: camelCase (`pesquisaLoader.js`)
- **Paginas**: PascalCase (`GettingStarted.jsx`)
- **CSS**: Tailwind utility-first + classes customizadas em `index.css`
- **Rotas**: Lazy loading com `React.lazy()` + `Suspense`

### Estrutura de Componente

```jsx
// Importacoes
import { useState } from 'react';
import { Shield } from 'lucide-react';

// Componente
export default function MeuComponente() {
  // Estado e logica
  const [dados, setDados] = useState(null);

  // Render
  return (
    <div className="glass p-6 rounded-xl">
      <Shield className="w-6 h-6 text-blue-400" />
      {/* ... */}
    </div>
  );
}
```

### Adicionando uma Nova Pagina

1. Crie o arquivo em `src/pages/NovaPagina.jsx`
2. Adicione a rota lazy em `src/App.jsx`
3. Adicione o link na sidebar do layout correspondente (`DocsLayout` ou `UserLayout`)

---

<p align="center">
  <strong>Afya SSO Suite</strong> — Identidade unificada para o ecossistema de saude e educacao medica.
</p>
