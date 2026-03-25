import { useState } from "react";
import { Network, GitBranch, Database, Server, Shield, Workflow } from "lucide-react";

const TABS = [
  { id: "overview", label: "Visão Geral", icon: Network },
  { id: "auth-flow", label: "Fluxo de Auth", icon: Shield },
  { id: "registration", label: "Registro", icon: GitBranch },
  { id: "data-model", label: "Modelo de Dados", icon: Database },
  { id: "stack", label: "Stack Tecnologica", icon: Server },
];

/* ── SVG Architecture Diagram ─────────────────────────────── */
function OverviewDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 900 620" className="w-full min-w-[700px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.04)" strokeWidth="0.5"/>
          </pattern>
          <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2"/>
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1"/>
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <rect width="900" height="620" fill="url(#grid)"/>

        {/* ── Layer Labels ── */}
        <text x="20" y="35" fill="#64748b" fontSize="10" fontWeight="600" letterSpacing="0.1em">PRODUTOS AFYA</text>
        <text x="20" y="165" fill="#64748b" fontSize="10" fontWeight="600" letterSpacing="0.1em">CAMADA DE APRESENTAÇÃO</text>
        <text x="20" y="305" fill="#64748b" fontSize="10" fontWeight="600" letterSpacing="0.1em">CAMADA DE NEGÓCIO</text>
        <text x="20" y="455" fill="#64748b" fontSize="10" fontWeight="600" letterSpacing="0.1em">INFRAESTRUTURA</text>

        {/* ── Products Row ── */}
        {[
          { x: 80, label: "Portal", status: "●" },
          { x: 230, label: "Medcel", status: "●" },
          { x: 380, label: "WhiteBook", status: "◐" },
          { x: 530, label: "iClinic", status: "○" },
          { x: 680, label: "Afya One", status: "◉" },
        ].map((p, i) => (
          <g key={i} className="diagram-node cursor-pointer">
            <rect x={p.x} y="50" width="120" height="44" rx="10" fill="rgba(30,41,59,0.8)" stroke="rgba(148,163,184,0.15)" strokeWidth="1"/>
            <text x={p.x + 60} y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="600">{p.label}</text>
            <text x={p.x + 60} y="86" textAnchor="middle" fill="#64748b" fontSize="9">{p.status} SSO</text>
          </g>
        ))}

        {/* ── Connecting lines products → presentation ── */}
        {[140, 290, 440, 590, 740].map((x, i) => (
          <line key={i} x1={x} y1="94" x2={450} y2="175" stroke="rgba(59,130,246,0.15)" strokeWidth="1" strokeDasharray="4 3"/>
        ))}

        {/* ── Presentation Layer ── */}
        {[
          { x: 80, w: 180, label: "SSO Frontend", sub: "React 19 · Vite · Chakra UI", color: "#3b82f6" },
          { x: 290, w: 150, label: "SSO Widget", sub: "iframe · postMessage", color: "#06b6d4" },
          { x: 470, w: 150, label: "Nexus Admin", sub: "React 18 · Radix UI", color: "#8b5cf6" },
          { x: 650, w: 170, label: "Widget Demo", sub: "Next.js 16 · jose", color: "#10b981" },
        ].map((item, i) => (
          <g key={i} className="diagram-node cursor-pointer">
            <rect x={item.x} y="180" width={item.w} height="52" rx="12" fill="url(#blueGrad)" stroke={item.color} strokeWidth="1.5" strokeOpacity="0.4"/>
            <text x={item.x + item.w/2} y="204" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="600">{item.label}</text>
            <text x={item.x + item.w/2} y="220" textAnchor="middle" fill="#94a3b8" fontSize="9">{item.sub}</text>
          </g>
        ))}

        {/* ── Lines presentation → BLH ── */}
        {[170, 365, 545, 735].map((x, i) => (
          <line key={i} x1={x} y1="232" x2={450} y2="315" stroke="rgba(59,130,246,0.3)" strokeWidth="1.5" className="flow-line"/>
        ))}

        {/* ── BLH (Central) ── */}
        <g className="diagram-node cursor-pointer">
          <rect x="300" y="320" width="300" height="70" rx="16" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" strokeWidth="2" strokeOpacity="0.5" filter="url(#glow)"/>
          <text x="450" y="348" textAnchor="middle" fill="#60a5fa" fontSize="16" fontWeight="700">Business Logic Hub</text>
          <text x="450" y="368" textAnchor="middle" fill="#94a3b8" fontSize="10">NestJS · TypeScript · Prisma · OIDC Server</text>
          <text x="450" y="382" textAnchor="middle" fill="#64748b" fontSize="9">80+ endpoints · REST API · OpenTelemetry</text>
        </g>

        {/* ── Infrastructure ── */}
        {[
          { x: 50, label: "Logto", sub: "Identity Provider", color: "#f59e0b" },
          { x: 220, label: "PostgreSQL", sub: "Prisma ORM", color: "#3b82f6" },
          { x: 390, label: "Redis", sub: "Cache · Sessions", color: "#ef4444" },
          { x: 560, label: "AWS S3", sub: "Files · Audit", color: "#f59e0b" },
          { x: 730, label: "SES / SNS", sub: "Email · SMS", color: "#10b981" },
        ].map((item, i) => (
          <g key={i} className="diagram-node cursor-pointer">
            <rect x={item.x} y="470" width="140" height="48" rx="10" fill="rgba(30,41,59,0.6)" stroke={item.color} strokeWidth="1" strokeOpacity="0.3"/>
            <text x={item.x + 70} y="492" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">{item.label}</text>
            <text x={item.x + 70} y="506" textAnchor="middle" fill="#64748b" fontSize="9">{item.sub}</text>
          </g>
        ))}

        {/* ── Lines BLH → Infra ── */}
        {[120, 290, 460, 630, 800].map((x, i) => (
          <line key={i} x1={450} y1="390" x2={x} y2="470" stroke="rgba(148,163,184,0.2)" strokeWidth="1" strokeDasharray="4 3"/>
        ))}

        {/* ── External Systems ── */}
        <g className="diagram-node cursor-pointer">
          <rect x="160" y="555" width="180" height="44" rx="10" fill="rgba(245,158,11,0.05)" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
          <text x="250" y="577" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="600">VUC (MDM)</text>
          <text x="250" y="591" textAnchor="middle" fill="#64748b" fontSize="9">Golden Copy · Match/Merge</text>
        </g>
        <g className="diagram-node cursor-pointer">
          <rect x="380" y="555" width="140" height="44" rx="10" fill="rgba(139,92,246,0.05)" stroke="#8b5cf6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
          <text x="450" y="577" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="600">Salesforce</text>
          <text x="450" y="591" textAnchor="middle" fill="#64748b" fontSize="9">CRM · Identity</text>
        </g>
        <g className="diagram-node cursor-pointer">
          <rect x="560" y="555" width="140" height="44" rx="10" fill="rgba(16,185,129,0.05)" stroke="#10b981" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 3"/>
          <text x="630" y="577" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="600">Braze / CDP</text>
          <text x="630" y="591" textAnchor="middle" fill="#64748b" fontSize="9">Marketing Sync</text>
        </g>

        {/* connecting lines infra → external */}
        <line x1="290" y1="518" x2="250" y2="555" stroke="rgba(245,158,11,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
        <line x1="460" y1="518" x2="450" y2="555" stroke="rgba(139,92,246,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
        <line x1="630" y1="518" x2="630" y2="555" stroke="rgba(16,185,129,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
      </svg>
    </div>
  );
}

/* ── Auth Flow Diagram ─────────────────────────────────────── */
function AuthFlowDiagram() {
  return (
    <div className="w-full overflow-x-auto py-4">
      <svg viewBox="0 0 880 520" className="w-full min-w-[660px] h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.03)" strokeWidth="0.5"/>
          </pattern>
          <marker id="arrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" fillOpacity="0.6"/>
          </marker>
        </defs>
        <rect width="880" height="520" fill="url(#grid2)"/>

        {/* Actors */}
        {[
          { x: 100, label: "Cliente (App)", color: "#3b82f6" },
          { x: 350, label: "SSO Frontend", color: "#06b6d4" },
          { x: 600, label: "BLH API", color: "#8b5cf6" },
        ].map((actor, i) => (
          <g key={i}>
            <rect x={actor.x - 60} y="20" width="120" height="36" rx="8" fill={actor.color} fillOpacity="0.1" stroke={actor.color} strokeWidth="1.5" strokeOpacity="0.4"/>
            <text x={actor.x} y="43" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">{actor.label}</text>
            <line x1={actor.x} y1="56" x2={actor.x} y2="500" stroke="rgba(148,163,184,0.1)" strokeWidth="1" strokeDasharray="4 4"/>
          </g>
        ))}

        {/* Steps */}
        {[
          { y: 85, from: 100, to: 350, label: "1. Redirect com client_id + PKCE code_challenge", color: "#3b82f6" },
          { y: 130, from: 350, to: 600, label: "2. GET /auth/authorize → authorization_id", color: "#06b6d4" },
          { y: 175, from: 600, to: 350, label: "3. Retorna branding + tela de login", color: "#8b5cf6" },
          { y: 220, from: 350, to: 350, label: "4. Usuário digita email/CPF + senha", color: "#94a3b8", self: true },
          { y: 265, from: 350, to: 600, label: "5. POST /auth/login (credentials + authorization_id)", color: "#06b6d4" },
          { y: 310, from: 600, to: 600, label: "6. Valida PKCE + senha (bcrypt/argon2)", color: "#94a3b8", self: true },
          { y: 355, from: 600, to: 350, label: "7. Retorna authorization_code + session cookie", color: "#8b5cf6" },
          { y: 400, from: 350, to: 600, label: "8. POST /auth/token (code + code_verifier)", color: "#06b6d4" },
          { y: 445, from: 600, to: 100, label: "9. access_token + id_token + refresh_token (JWT RS256)", color: "#10b981" },
        ].map((step, i) => (
          <g key={i}>
            {step.self ? (
              <>
                <rect x={step.from + 15} y={step.y - 12} width={220} height="24" rx="4" fill="rgba(30,41,59,0.6)" stroke="rgba(148,163,184,0.1)" strokeWidth="0.5"/>
                <text x={step.from + 125} y={step.y + 3} textAnchor="middle" fill="#94a3b8" fontSize="9.5">{step.label}</text>
              </>
            ) : (
              <>
                <line x1={step.from} y1={step.y} x2={step.to} y2={step.y} stroke={step.color} strokeWidth="1.5" strokeOpacity="0.5" markerEnd="url(#arrowBlue)"/>
                <rect x={Math.min(step.from, step.to) + Math.abs(step.to - step.from)/2 - 150} y={step.y - 18} width="300" height="18" rx="3" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.05)" strokeWidth="0.5"/>
                <text x={Math.min(step.from, step.to) + Math.abs(step.to - step.from)/2} y={step.y - 5} textAnchor="middle" fill={step.color} fontSize="9.5" fontWeight="500">{step.label}</text>
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ── Registration Flow ─────────────────────────────────────── */
function RegistrationDiagram() {
  const steps = [
    { label: "Dados Pessoais", desc: "Nome, CPF, nascimento", color: "#3b82f6", icon: "👤" },
    { label: "Profissional", desc: "CRM, especialidade, UF", color: "#8b5cf6", icon: "🏥" },
    { label: "Educação", desc: "Instituição, graduação", color: "#06b6d4", icon: "🎓" },
    { label: "Endereço", desc: "CEP, cidade, estado", color: "#10b981", icon: "📍" },
    { label: "Outros", desc: "Redes sociais, extras", color: "#f59e0b", icon: "📋" },
    { label: "Verificação", desc: "OTP email/SMS/ligação", color: "#ef4444", icon: "🔐" },
    { label: "Senha", desc: "Criação da senha", color: "#ec4899", icon: "🔑" },
  ];

  return (
    <div className="space-y-6">
      <div className="bento-card p-5">
        <h4 className="text-sm font-semibold text-slate-300 mb-1">Registro Dinâmico (Server-Driven)</h4>
        <p className="text-xs text-slate-500 mb-5">Campos e grupos configuráveis por aplicação via API. Cada etapa persiste com <code className="text-blue-400">POST /register/flow</code>.</p>

        <div className="flex flex-wrap gap-2 items-center justify-center">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl glass min-w-[90px] text-center group hover:bg-white/[0.04] transition-colors cursor-default">
                <span className="text-lg">{step.icon}</span>
                <span className="text-[11px] font-semibold text-slate-200">{step.label}</span>
                <span className="text-[9px] text-slate-500">{step.desc}</span>
              </div>
              {i < steps.length - 1 && (
                <svg width="20" height="12" viewBox="0 0 20 12" className="text-slate-600 flex-shrink-0 hidden sm:block">
                  <path d="M0 6 L16 6 M12 2 L16 6 L12 10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-medium">Final</span>
          <span>→ POST /register → Afya ID criado</span>
        </div>
      </div>
    </div>
  );
}

/* ── Data Model ─────────────────────────────────────────────── */
function DataModelDiagram() {
  const entities = [
    { name: "users", fields: ["id", "identifier", "password_hash", "primary_email_id", "primary_phone_id"], color: "#3b82f6" },
    { name: "email", fields: ["afya_id", "email", "is_primary", "is_verify"], color: "#06b6d4" },
    { name: "phone", fields: ["afya_id", "phone", "is_primary", "is_verify"], color: "#06b6d4" },
    { name: "profile", fields: ["afya_id", "name", "picture", "birthdate", "gender_id"], color: "#8b5cf6" },
    { name: "docs_bra_cpf", fields: ["afya_id", "cpf", "issued_at"], color: "#f59e0b" },
    { name: "docs_bra_crm", fields: ["afya_id", "number", "uf", "speciality"], color: "#f59e0b" },
    { name: "organizations", fields: ["tenant_id", "name", "branding", "is_mfa_required"], color: "#10b981" },
    { name: "applications", fields: ["tenant_id", "name", "secret", "type", "oidc_metadata"], color: "#ef4444" },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {entities.map(entity => (
        <div key={entity.name} className="bento-card p-4 group">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full" style={{ background: entity.color }} />
            <span className="text-xs font-bold text-slate-200 font-mono">{entity.name}</span>
          </div>
          <div className="space-y-1">
            {entity.fields.map(field => (
              <div key={field} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                <span className="text-[11px] text-slate-500 font-mono">{field}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Tech Stack ─────────────────────────────────────────────── */
function TechStackSection() {
  const stacks = [
    { category: "Frontend SSO", items: [
      { name: "React 19", detail: "Framework de UI" },
      { name: "TypeScript", detail: "Tipagem" },
      { name: "Vite 7", detail: "Ferramenta de Build" },
      { name: "Chakra UI 3", detail: "Componentes" },
      { name: "Zustand 5", detail: "Gerenciamento de Estado" },
      { name: "Framer Motion", detail: "Animacoes" },
    ]},
    { category: "Backend (BLH)", items: [
      { name: "NestJS", detail: "Framework de API" },
      { name: "Prisma", detail: "ORM" },
      { name: "PostgreSQL", detail: "Banco de Dados" },
      { name: "Redis", detail: "Cache / Sessoes" },
      { name: "Logto", detail: "Provedor de Identidade" },
      { name: "OpenTelemetry", detail: "Observabilidade" },
    ]},
    { category: "Infraestrutura", items: [
      { name: "AWS S3", detail: "Armazenamento" },
      { name: "AWS SES", detail: "Servico de Email" },
      { name: "AWS SNS", detail: "Servico de SMS" },
      { name: "Docker", detail: "Containerizacao" },
      { name: "nginx", detail: "Proxy Reverso" },
      { name: "GitHub Actions", detail: "CI/CD" },
    ]},
    { category: "Console Admin", items: [
      { name: "React 18", detail: "Framework de UI" },
      { name: "Radix UI", detail: "Primitivos" },
      { name: "TanStack Query", detail: "Estado do Servidor" },
      { name: "React Hook Form", detail: "Formularios" },
      { name: "Zod", detail: "Validacao" },
      { name: "Recharts", detail: "Graficos" },
    ]},
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {stacks.map(stack => (
        <div key={stack.category} className="bento-card p-5">
          <h4 className="text-sm font-semibold text-white mb-4">{stack.category}</h4>
          <div className="space-y-2">
            {stack.items.map(item => (
              <div key={item.name} className="flex items-center justify-between py-1.5 border-b border-white/[0.03] last:border-0">
                <span className="text-sm font-medium text-slate-300">{item.name}</span>
                <span className="text-xs text-slate-500">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Main Page ─────────────────────────────────────────────── */
export default function Architecture() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Arquitetura Técnica</h1>
        <p className="text-slate-400">Diagramas, fluxos e stack tecnológica do SSO e Cadastro Único.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl glass overflow-x-auto animate-slide-up-delayed">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? "bg-blue-500/15 text-blue-400 shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="animate-fade-in">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bento-card p-4 sm:p-6 overflow-hidden">
              <h3 className="text-lg font-semibold text-white mb-1">Arquitetura Geral do Sistema</h3>
              <p className="text-sm text-slate-500 mb-4">Visão completa das camadas: produtos → apresentação → negócio → infraestrutura → sistemas externos.</p>
              <OverviewDiagram />
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-blue-400 mb-2">Camada de Apresentação</h4>
                <p className="text-xs text-slate-400">Frontend React, Widget iframe embarcável, Console Admin e demo de integração.</p>
              </div>
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-purple-400 mb-2">Business Logic Hub</h4>
                <p className="text-xs text-slate-400">API REST NestJS centralizada com 80+ endpoints, OIDC server, session management e audit trail.</p>
              </div>
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-amber-400 mb-2">Sistemas Externos</h4>
                <p className="text-xs text-slate-400">VUC para golden copy, Salesforce para CRM, Braze/CDP para marketing automation.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "auth-flow" && (
          <div className="space-y-6">
            <div className="bento-card p-4 sm:p-6 overflow-hidden">
              <h3 className="text-lg font-semibold text-white mb-1">Fluxo de Autenticação (Authorization Code + PKCE)</h3>
              <p className="text-sm text-slate-500 mb-4">Diagrama de sequência do login com senha seguindo OAuth 2.0 / OIDC com PKCE obrigatório.</p>
              <AuthFlowDiagram />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-emerald-400 mb-2">Segurança</h4>
                <ul className="text-xs text-slate-400 space-y-1.5">
                  <li>• JWT RS256 com chaves assimétricas (JWKS público)</li>
                  <li>• PKCE obrigatório (S256 ou plain)</li>
                  <li>• Rate limiting: 5 req/min no login</li>
                  <li>• Senhas: bcrypt ou argon2</li>
                  <li>• Session cookie HttpOnly + Redis</li>
                </ul>
              </div>
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-amber-400 mb-2">Tokens</h4>
                <ul className="text-xs text-slate-400 space-y-1.5">
                  <li>• Access Token: expiração 1h</li>
                  <li>• Refresh Token: expiração 30d</li>
                  <li>• ID Token: claims do usuário (OIDC)</li>
                  <li>• Revogação via POST /auth/revoke</li>
                  <li>• Introspection via POST /auth/introspect</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "registration" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Fluxo de Registro Multi-Step</h3>
            <RegistrationDiagram />
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-cyan-400 mb-2">Server-Driven Forms</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Cada aplicação define seus grupos e campos via API. O frontend renderiza dinamicamente
                  usando <code className="text-cyan-400">DefinitionInput</code> components que mapeiam fieldType → componente React.
                </p>
              </div>
              <div className="bento-card p-4">
                <h4 className="text-sm font-semibold text-cyan-400 mb-2">Resolução de Identidade</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Ao registrar, sistema verifica duplicidade via cascata: CPF → Email+CPF → dados complementares.
                  Se match encontrado, agrega ao Afya ID existente em vez de criar duplicata.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "data-model" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Modelo de Dados Principal</h3>
            <p className="text-sm text-slate-400">Entidades core do PostgreSQL gerenciadas via Prisma ORM. Todas isoladas por <code className="text-blue-400">tenant_id</code> (multi-tenant).</p>
            <DataModelDiagram />
          </div>
        )}

        {activeTab === "stack" && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Stack Tecnológica</h3>
            <TechStackSection />
          </div>
        )}
      </div>
    </div>
  );
}
