import { NavLink } from "react-router-dom";
import {
  Shield, Users, Layers, Zap, ArrowRight, Globe, Lock,
  Key, Database, BarChart3, GitBranch, Sparkles, CheckCircle2,
  Clock, Server, Activity, Rocket, HelpCircle, FileText,
  ClipboardCheck, Network, Code2
} from "lucide-react";

const STATS = [
  { label: "Produtos Integrados", value: "3", suffix: "/6", icon: Globe, color: "blue" },
  { label: "Endpoints API", value: "80+", suffix: "", icon: Code2, color: "cyan" },
  { label: "Disponibilidade SLA", value: "99.9", suffix: "%", icon: Activity, color: "emerald" },
  { label: "Usuários Migrados", value: "250k+", suffix: "", icon: Users, color: "purple" },
];


const BENTO_ITEMS = [
  {
    title: "Single Sign-On",
    description: "Autenticação centralizada OIDC/OAuth2 com PKCE para todos os produtos Afya. Um login, acesso completo.",
    icon: Key,
    color: "from-blue-500/20 to-blue-600/5",
    borderColor: "hover:border-blue-500/30",
    span: "col-span-1 sm:col-span-2",
    tag: "Autenticação"
  },
  {
    title: "Cadastro Único",
    description: "Base unificada de identidade com Afya ID. Resolução inteligente via CPF, email e dados complementares.",
    icon: Database,
    color: "from-cyan-500/20 to-cyan-600/5",
    borderColor: "hover:border-cyan-500/30",
    span: "col-span-1",
    tag: "Identidade"
  },
  {
    title: "Multi-Factor Auth",
    description: "OTP via email, SMS e chamada telefônica. Afya One opera 100% passwordless.",
    icon: Shield,
    color: "from-emerald-500/20 to-emerald-600/5",
    borderColor: "hover:border-emerald-500/30",
    span: "col-span-1",
    tag: "Segurança"
  },
  {
    title: "Console Admin",
    description: "39 páginas de gestão: usuários, apps OAuth, organizações, RBAC, auditoria, webhooks e impersonação.",
    icon: Layers,
    color: "from-purple-500/20 to-purple-600/5",
    borderColor: "hover:border-purple-500/30",
    span: "col-span-1 sm:col-span-2",
    tag: "Gestão"
  },
  {
    title: "Widget Embarcável",
    description: "Integração via iframe com branding customizável por produto. PostMessage para comunicação segura.",
    icon: Zap,
    color: "from-amber-500/20 to-amber-600/5",
    borderColor: "hover:border-amber-500/30",
    span: "col-span-1",
    tag: "Integração"
  },
  {
    title: "Registro Dinâmico",
    description: "Formulários server-driven com campos configuráveis por aplicação. Multi-step com persistência parcial.",
    icon: GitBranch,
    color: "from-rose-500/20 to-rose-600/5",
    borderColor: "hover:border-rose-500/30",
    span: "col-span-1",
    tag: "Cadastro"
  },
  {
    title: "Auditoria Completa",
    description: "Logs de todos eventos de autenticação com IP, user agent e resultado. Export S3 para compliance.",
    icon: BarChart3,
    color: "from-indigo-500/20 to-indigo-600/5",
    borderColor: "hover:border-indigo-500/30",
    span: "col-span-1",
    tag: "Compliance"
  },
];

const PRODUCTS = [
  { name: "Receita Pro", status: "live", color: "emerald" },
  { name: "Marketplace", status: "live", color: "emerald" },
  { name: "Afya One", status: "live", color: "emerald" },
  { name: "Portal Afya", status: "backlog", color: "slate" },
  { name: "Medcel", status: "backlog", color: "slate" },
  { name: "WhiteBook", status: "backlog", color: "slate" },
  { name: "iClinic", status: "backlog", color: "slate" },
  { name: "Afya Papers", status: "backlog", color: "slate" },
  { name: "Educacao Medica", status: "backlog", color: "slate" },
  { name: "Glic", status: "backlog", color: "slate" },
  { name: "RX PRO", status: "backlog", color: "slate" },
  { name: "iClinic Pay", status: "backlog", color: "slate" },
  { name: "Medical Harbour", status: "backlog", color: "slate" },
];

const STATUS_MAP = {
  live: { label: "Integrado", bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
  backlog: { label: "Backlog", bg: "bg-slate-500/10", text: "text-slate-500", dot: "bg-slate-500" },
};

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute -top-10 right-0 w-56 h-56 bg-cyan-500/6 rounded-full blur-3xl" />

        <div className="relative animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-xs font-medium text-blue-300">Portal de Documentação Interno</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-[1.1]">
            <span className="text-white">SSO &</span>
            <br />
            <span className="gradient-text">Cadastro Único</span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed mb-8">
            Documentação técnica completa para integrar o <strong className="text-slate-300">Single Sign-On</strong> e
            o <strong className="text-slate-300">Cadastro Único</strong> da Afya. Tudo o que seu time precisa para
            integrar com autonomia.
          </p>

          <div className="flex flex-wrap gap-3">
            <NavLink
              to="/getting-started"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:scale-[1.02] transition-all duration-200"
            >
              Começar Integração
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </NavLink>
            <NavLink
              to="/architecture"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-slate-300 transition-all"
            >
              Ver Arquitetura
            </NavLink>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-slide-up-delayed">
        {STATS.map(stat => (
          <div key={stat.label} className="bento-card p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className={`p-1.5 rounded-lg bg-${stat.color}-500/10`}>
                <stat.icon className={`w-4 h-4 text-${stat.color}-400`} />
              </div>
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</span>
              {stat.suffix && <span className="text-sm text-slate-500 font-medium">{stat.suffix}</span>}
            </div>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Programas */}
      <section className="animate-slide-up-delayed-2">
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-2xl font-bold text-white">Programas</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {/* Afya ID */}
          <div className="bento-card p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-semibold">Afya ID</h3>
              </div>
              <p className="text-base font-semibold text-slate-200 mb-2">Você, único!</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Chega de sofrer com dezenas de formas de acesso.
                Um acesso, <strong className="text-slate-300">total controle sobre seus dados</strong> em todo ecossistema Afya.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Afya ID", "Match/Merge", "VUC", "CPF", "Multi-email"].map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-purple-500/10 text-[11px] font-medium text-purple-300">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* SSO */}
          <div className="bento-card p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-semibold">SSO — Single Sign-On</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Sistema centralizado de <strong className="text-slate-300">autenticacao e autorizacao</strong> baseado
                em OpenID Connect (OIDC) e OAuth 2.0 com PKCE. Faca login uma unica vez e
                acesse todos os produtos com seu <strong className="text-slate-300">Afya ID</strong>.
                Produto precisa sim de <strong className="text-amber-300">re-autenticacao</strong>.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["OIDC", "PKCE", "JWT RS256", "MFA", "Widget", "Re-auth"].map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-blue-500/10 text-[11px] font-medium text-blue-300">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Cadastro Unico */}
          <div className="bento-card p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-semibold">Cadastro Unico</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-3">
                Grupos de dados unificados disponiveis para todo o ecossistema:
              </p>
              <div className="space-y-1.5 mb-4">
                {[
                  "Dados Pessoais (Documentos - Pessoa Fisica)",
                  "Dados de Contato",
                  "Dados sobre Escolaridade",
                  "Documentos (incluindo dados de CRM)",
                  "Dados de Escolaridade",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 mb-3">
                Precisa de um novo grupo? Solicite via formulario — a API de disparo de e-mail ja esta disponivel.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Dados Pessoais", "CRM", "Contato", "Escolaridade"].map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-[11px] font-medium text-cyan-300">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Features Grid */}
      <section>
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-2xl font-bold text-white">Capacidades</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BENTO_ITEMS.map(item => (
            <div
              key={item.title}
              className={`bento-card p-5 relative overflow-hidden group ${item.span} ${item.borderColor}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg glass">
                    <item.icon className="w-4 h-4 text-slate-300 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{item.tag}</span>
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem Status */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Ecossistema de Produtos</h2>
          <span className="text-xs text-slate-500">Março 2026</span>
        </div>

        <div className="bento-card overflow-hidden">
          <div className="grid grid-cols-1 divide-y divide-white/[0.04]">
            {PRODUCTS.map(product => {
              const status = STATUS_MAP[product.status];
              return (
                <div key={product.name} className="flex items-center justify-between px-5 py-3.5 table-row">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center border border-white/5`}>
                      <span className="text-xs font-bold text-slate-300">
                        {product.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-slate-200">{product.name}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bg}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    <span className={`text-xs font-medium ${status.text}`}>{status.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Acesso Rápido</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { to: "/getting-started", icon: Rocket, title: "Guia de Integração", desc: "Passo a passo para integrar o SSO", color: "blue" },
            { to: "/api", icon: Code2, title: "Referência de APIs", desc: "Endpoints, exemplos e erros", color: "cyan" },
            { to: "/architecture", icon: Network, title: "Arquitetura", desc: "Diagramas e fluxos técnicos", color: "purple" },
            { to: "/faq", icon: HelpCircle, title: "FAQ Técnico", desc: "Perguntas frequentes", color: "emerald" },
            { to: "/changelog", icon: FileText, title: "Changelog", desc: "Últimas atualizações", color: "amber" },
            { to: "/action-plan", icon: ClipboardCheck, title: "Plano de Ação", desc: "Roadmap de documentação", color: "rose" },
          ].map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className="group bento-card p-4 flex items-start gap-3"
            >
              <div className={`p-2 rounded-lg bg-${link.color}-500/10 group-hover:bg-${link.color}-500/20 transition-colors`}>
                <link.icon className={`w-4 h-4 text-${link.color}-400`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">{link.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{link.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all mt-0.5" />
            </NavLink>
          ))}
        </div>
      </section>

      {/* Proposta de Valor */}
      <section className="bento-card p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5" />
        <div className="relative">
          <h2 className="text-xl font-bold text-white mb-4">Por que usar o SSO da Afya?</h2>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {[
              "Elimina autenticação duplicada entre produtos",
              "Reduz chamados de senha em 70%+ com senha unificada",
              "Compliance LGPD com auditoria completa",
              "Resolução de identidade inteligente (CPF, email, telefone)",
              "Widget pronto — integração sem rebuild de telas de login",
              "Branding customizável por produto (cores, logo, carousel)",
              "Multi-factor authentication out-of-the-box",
              "Rate limiting e proteção anti brute-force nativa",
            ].map(item => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Summary */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Roadmap Resumido</h2>
          <NavLink to="/roadmap" className="flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            Ver completo <ArrowRight className="w-3 h-3" />
          </NavLink>
        </div>
        <div className="space-y-3">
          {[
            { q: "Q1 2026", title: "Base & Núcleo", items: ["OIDC Core + PKCE", "Cadastro Único v1", "Motor de Migração", "Trilha de Auditoria", "Console Admin 39pg"], status: "done" },
            { q: "Q2 2026", title: "Dívidas & Cadastro", items: ["Import VUC", "Validação CRM", "Social Login (Google)", "OTP SMS", "Receita Pro v2", "Jornadas múltiplas", "Janela integração"], status: "current" },
            { q: "Q3 2026", title: "Contas & Widgets", items: ["Portal de contas", "Biometria", "Widget entre produtos", "Widget perfil"], status: "planned" },
            { q: "Q4 2026", title: "Escala & Corporativo", items: ["Educação Médica", "Pós-grad", "SSO Federado", "LGPD Avançado", "ENTRAID"], status: "planned" },
          ].map(phase => (
            <div key={phase.q} className="bento-card p-4 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
              <div className="flex items-center gap-2 sm:w-36 flex-shrink-0">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  phase.status === "done" ? "bg-emerald-400" :
                  phase.status === "current" ? "bg-blue-400 animate-pulse" : "bg-slate-600"
                }`} />
                <div>
                  <span className={`text-sm font-semibold ${
                    phase.status === "done" ? "text-emerald-400" :
                    phase.status === "current" ? "text-blue-400" : "text-slate-500"
                  }`}>{phase.q}</span>
                  <p className="text-[10px] text-slate-600">{phase.title}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {phase.items.map(item => (
                  <span key={item} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                    phase.status === "done" ? "bg-emerald-500/10 text-emerald-300" :
                    phase.status === "current" ? "bg-blue-500/10 text-blue-300" : "bg-slate-800 text-slate-400"
                  }`}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
