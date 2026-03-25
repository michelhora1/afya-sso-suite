import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Shield, Users, Layers, Key, BarChart3, CheckCircle2, TrendingUp, Globe, Clock, Circle, Target } from "lucide-react";

const STATS = [
  { value: "2M+", label: "Meta usuários no Cadastro Único", color: "#ce0058" },
  { value: "Todos", label: "Produtos no ecossistema Afya", color: "#1a1a1a" },
  { value: "99.9%", label: "Meta de disponibilidade SLA", color: "#10b981" },
  { value: "Aumentar", label: "Aderência de clientes para todos os produtos", color: "#ce0058" },
];

const VALUE_PROPS = [
  {
    icon: Key,
    title: "Um login, todos os produtos",
    desc: "Faça login uma única vez e acesse todos os produtos com seu Afya ID. Produto precisa sim de re-autenticação.",
  },
  {
    icon: Users,
    title: "Você, único! (Afya ID)",
    desc: "Chega de sofrer com dezenas de formas de acesso. Um acesso, total controle sobre seus dados em todo ecossistema Afya.",
  },
  {
    icon: Shield,
    title: "Segurança de nível corporativo",
    desc: "MFA, auditoria completa, tokens JWT RS256, proteção anti brute-force e conformidade LGPD em uma camada única.",
  },
  {
    icon: Layers,
    title: "Widget pronto para integração",
    desc: "Times de produto integram via widget embarcável com branding customizável. Sem precisar reconstruir telas de login.",
  },
  {
    icon: BarChart3,
    title: "Visibilidade e governança",
    desc: "Dashboard com métricas de uso, sessões ativas, audit logs e relatórios. Visão completa de quem acessa o quê.",
  },
  {
    icon: TrendingUp,
    title: "Base para o Afya One",
    desc: "O SSO e Cadastro Único são pré-requisitos fundamentais para a estratégia Afya One — a plataforma unificada.",
  },
];

const PRODUCTS_SSO = [
  { name: "Receita Pro", status: "integrated", area: "Prescricao Digital" },
  { name: "Marketplace", status: "integrated", area: "Marketplace" },
  { name: "Afya One", status: "integrating", area: "Plataforma" },
  { name: "Portal Afya", status: "backlog", area: "Conteudo" },
  { name: "Medcel", status: "backlog", area: "Educacao" },
  { name: "WhiteBook", status: "backlog", area: "Decisao Clinica" },
  { name: "iClinic", status: "backlog", area: "Gestao Clinica" },
  { name: "Afya Papers", status: "backlog", area: "Titulos" },
  { name: "Educacao Medica", status: "backlog", area: "Pos-graduacao" },
  { name: "Glic", status: "backlog", area: "Saude Digital" },
  { name: "RX PRO", status: "backlog", area: "Farmaceutico" },
  { name: "iClinic Pay", status: "backlog", area: "Pagamentos" },
  { name: "Medical Harbour", status: "backlog", area: "Educacao Global" },
];

const PRODUCTS_VUC = [
  { name: "Portal Afya", status: "integrated", area: "Conteudo" },
  { name: "Medcel", status: "integrated", area: "Educacao" },
  { name: "Receita Pro", status: "integrated", area: "Prescricao Digital" },
  { name: "WhiteBook", status: "importing", area: "Decisao Clinica" },
  { name: "Afya One", status: "planned", area: "Plataforma" },
  { name: "iClinic", status: "planned", area: "Gestao Clinica" },
  { name: "Afya Papers", status: "planned", area: "Titulos" },
  { name: "Educacao Medica", status: "planned", area: "Pos-graduacao" },
  { name: "Glic", status: "planned", area: "Saude Digital" },
  { name: "RX PRO", status: "planned", area: "Farmaceutico" },
  { name: "iClinic Pay", status: "planned", area: "Pagamentos" },
  { name: "Medical Harbour", status: "planned", area: "Educacao Global" },
];

const STATUS_LABEL = {
  integrated: { text: "Integrado", bg: "bg-[#10b981]/10", color: "text-[#10b981]", dot: "bg-[#10b981]" },
  integrating: { text: "Em integração", bg: "bg-[#3b82f6]/10", color: "text-[#3b82f6]", dot: "bg-[#3b82f6]" },
  importing: { text: "Importando dados", bg: "bg-[#f59e0b]/10", color: "text-[#f59e0b]", dot: "bg-[#f59e0b]" },
  planned: { text: "Planejado", bg: "bg-[rgba(26,26,26,0.05)]", color: "text-[#69656c]", dot: "bg-[#69656c]" },
  backlog: { text: "Backlog", bg: "bg-[rgba(26,26,26,0.03)]", color: "text-[#9ca3af]", dot: "bg-[#9ca3af]" },
};

export default function UserHome() {
  const [ecoTab, setEcoTab] = useState("sso");
  const activeProducts = ecoTab === "sso" ? PRODUCTS_SSO : PRODUCTS_VUC;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ce0058]/3 via-white to-[#ce0058]/2" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ce0058]/4 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16 sm:py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ce0058]/8 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ce0058] animate-pulse" />
              <span className="text-[12px] font-bold text-[#ce0058] tracking-wide uppercase">Foundation · Q1 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight mb-6">
              <span className="text-[#1a1a1a]">SSO &</span>
              <br />
              <span className="text-[#ce0058]">Cadastro Único</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#49494d] leading-relaxed max-w-xl mb-10">
              A camada de <strong className="text-[#1a1a1a]">identidade unificada</strong> que conecta
              todos os produtos Afya. Um login, um perfil, uma experiência.
            </p>

            <div className="flex flex-wrap gap-3">
              <NavLink
                to="/user/login-journey"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ce0058] text-white text-sm font-bold shadow-lg shadow-[#ce0058]/20 hover:shadow-[#ce0058]/30 hover:scale-[1.02] transition-all"
              >
                Ver jornada de login
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </NavLink>
              <NavLink
                to="/user/cadastro-unico"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[rgba(26,26,26,0.15)] text-sm font-bold text-[#49494d] hover:border-[#ce0058]/30 hover:text-[#ce0058] transition-all"
              >
                Entender Cadastro Único
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 -mt-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
              <span className="text-3xl sm:text-4xl font-bold" style={{ color: stat.color }}>{stat.value}</span>
              <p className="text-[13px] text-[#69656c] mt-1.5 leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* O Problema */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-20">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4">
            Por que precisamos disso?
          </h2>
          <p className="text-[#49494d] text-lg leading-relaxed">
            Hoje, cada produto Afya tem seu próprio sistema de login e base de usuários.
            Isso gera <strong className="text-[#1a1a1a]">fragmentação</strong>, cadastros duplicados e
            uma experiência desconectada para médicos e estudantes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { before: "10+ logins diferentes", after: "1 único login (Afya ID)", emoji: "🔑" },
            { before: "Cadastros duplicados entre produtos", after: "Identidade unificada com resolução inteligente", emoji: "👤" },
            { before: "Cada time constrói autenticação", after: "Widget pronto, integração em dias", emoji: "⚡" },
            { before: "Sem visibilidade de quem usa o quê", after: "Dashboard com métricas e auditoria", emoji: "📊" },
            { before: "Senhas diferentes por produto", after: "Uma senha para todos os acessos", emoji: "🔐" },
            { before: "Impossível lançar Afya One", after: "SSO é o alicerce do Afya One", emoji: "🏗️" },
          ].map(item => (
            <div key={item.before} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 group">
              <span className="text-2xl mb-3 block">{item.emoji}</span>
              <p className="text-sm text-[#69656c] line-through mb-2">{item.before}</p>
              <p className="text-sm font-bold text-[#1a1a1a] flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                {item.after}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a1a] mb-4 text-center">
            Capacidades entregues
          </h2>
          <p className="text-[#69656c] text-center mb-12 max-w-xl mx-auto">
            O que o SSO e Cadastro Único já oferecem hoje para todo o ecossistema Afya.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {VALUE_PROPS.map(item => (
              <div key={item.title} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 group">
                <div className="w-11 h-11 rounded-2xl bg-[#ce0058]/8 flex items-center justify-center mb-4 group-hover:bg-[#ce0058]/12 transition-colors">
                  <item.icon className="w-5 h-5 text-[#ce0058]" />
                </div>
                <h3 className="text-base font-bold text-[#1a1a1a] mb-2">{item.title}</h3>
                <p className="text-sm text-[#69656c] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Status */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] mb-1">Status do Ecossistema</h2>
            <p className="text-[#69656c] text-sm">Progresso de cada produto no ecossistema Afya.</p>
          </div>
          <NavLink to="/user/ecosystem" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ce0058] hover:underline">
            Ver detalhes <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {[
            { key: "sso", label: "Integracao SSO" },
            { key: "vuc", label: "Import de Usuarios VUC" },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setEcoTab(tab.key)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                ecoTab === tab.key
                  ? "bg-[#ce0058] text-white shadow-lg shadow-[#ce0058]/20"
                  : "bg-[rgba(26,26,26,0.04)] text-[#69656c] hover:bg-[rgba(26,26,26,0.08)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] overflow-hidden">
          {activeProducts.map((p, i) => {
            const s = STATUS_LABEL[p.status];
            return (
              <div key={p.name} className={`flex items-center justify-between px-6 py-4 ${i < activeProducts.length - 1 ? "border-b border-[rgba(26,26,26,0.04)]" : ""} hover:bg-[rgba(26,26,26,0.01)] transition-colors`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#f5f5f5] to-[#ebebeb] flex items-center justify-center border border-[rgba(26,26,26,0.04)]">
                    <span className="text-sm font-bold text-[#49494d]">{p.name.charAt(0)}</span>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#1a1a1a]">{p.name}</span>
                    <span className="text-xs text-[#69656c] ml-2">{p.area}</span>
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${s.bg}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  <span className={`text-xs font-semibold ${s.color}`}>{s.text}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Roadmap Resumido */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-[#1a1a1a] mb-1">Roadmap</h2>
              <p className="text-[#69656c] text-sm">Evolução planejada do SSO & Cadastro Único.</p>
            </div>
            <NavLink to="/user/roadmap" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ce0058] hover:underline">
              Ver roadmap completo <ArrowRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          <div className="space-y-4">
            {[
              { q: "Q1 2026", title: "Base & Núcleo", items: ["SSO OIDC + PKCE", "Cadastro Único v1", "Migração Portal Afya + Medcel", "Console Admin"], status: "done" },
              { q: "Q2 2026", title: "Dívidas Críticas & Cadastro", items: ["Import VUC", "Validação CRM", "Social Login (Google)", "OTP SMS", "Receita Pro v2", "Jornadas múltiplas"], status: "current" },
              { q: "Q3 2026", title: "Portal de Contas & Widgets", items: ["Portal de contas", "Biometria", "Widget entre produtos", "Widget perfil"], status: "planned" },
              { q: "Q4 2026", title: "Escala & Corporativo", items: ["Educação Médica", "Pós-graduação", "SSO Federado", "LGPD Avançado", "ENTRAID"], status: "planned" },
            ].map(phase => (
              <div key={phase.q} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 flex flex-col sm:flex-row sm:items-start gap-4 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                <div className="flex items-center gap-2.5 sm:w-40 flex-shrink-0">
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    phase.status === "done" ? "bg-[#10b981]" :
                    phase.status === "current" ? "bg-[#3b82f6] animate-pulse" : "bg-[#69656c]"
                  }`} />
                  <div>
                    <span className={`text-sm font-bold ${
                      phase.status === "done" ? "text-[#10b981]" :
                      phase.status === "current" ? "text-[#3b82f6]" : "text-[#69656c]"
                    }`}>{phase.q}</span>
                    <p className="text-[11px] text-[#69656c]">{phase.title}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {phase.items.map(item => (
                    <span key={item} className={`px-3 py-1 rounded-full text-xs font-medium ${
                      phase.status === "done" ? "bg-[#10b981]/10 text-[#10b981]" :
                      phase.status === "current" ? "bg-[#3b82f6]/10 text-[#3b82f6]" : "bg-[rgba(26,26,26,0.04)] text-[#69656c]"
                    }`}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Time */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <h2 className="text-3xl font-bold text-[#1a1a1a] mb-2">Nosso Time</h2>
        <p className="text-[#69656c] text-sm mb-8">As pessoas por trás do SSO & Cadastro Único.</p>

        {/* Liderança */}
        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 mb-4 hover:shadow-lg hover:shadow-black/5 transition-all">
          <div className="flex items-center gap-5">
            <img src="/Members/cristina.jpg" alt="Cristina Beltrame" className="w-14 h-14 rounded-2xl object-cover border border-[rgba(26,26,26,0.08)]" />
            <div>
              <h3 className="text-base font-bold text-[#1a1a1a]">Cristina Beltrame</h3>
              <p className="text-sm font-semibold text-[#ce0058]">Gerente Sênior — Foundation</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { name: "Guilherme Garcia", role: "Gerente de SSO e Cadastro Único", photo: "/Members/WhatsApp Image 2026-02-23 at 10.25.46.jpeg", avatar: "GG", color: "#8b5cf6" },
            { name: "Pedro Augusto", role: "Gerente de Produto Foundation", photo: "/Members/Pedro.png", avatar: "PA", color: "#8b5cf6" },
          ].map(p => (
            <div key={p.name} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-5 hover:shadow-lg hover:shadow-black/5 transition-all">
              <div className="flex items-center gap-4">
                {p.photo ? (
                  <img src={p.photo} alt={p.name} className="w-12 h-12 rounded-2xl object-cover border border-[rgba(26,26,26,0.08)]" />
                ) : (
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold text-white" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}aa)` }}>{p.avatar}</div>
                )}
                <div>
                  <h3 className="text-sm font-bold text-[#1a1a1a]">{p.name}</h3>
                  <p className="text-xs font-medium" style={{ color: p.color }}>{p.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Engenharia + QA */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[
            { name: "Athos Souza", role: "Dev Sênior Fullstack", photo: "/Members/athos.jpg", avatar: "AS", color: "#3b82f6" },
            { name: "Matheus Silva", role: "Dev Sênior Backend", photo: "/Members/matheus.jpg", avatar: "MS", color: "#3b82f6" },
            { name: "Alesson Bezerra", role: "Dev Sênior Backend", photo: "/Members/alesson.jpg", avatar: "AB", color: "#3b82f6" },
            { name: "José Stênio", role: "Dev Sênior Frontend", photo: "/Members/jose.png", avatar: "JS", color: "#3b82f6" },
            { name: "Michel Horas", role: "Dev Sênior Frontend", photo: "/Members/Michel.png", avatar: "MH", color: "#3b82f6" },
            { name: "Kauê Bariani", role: "QA Sênior", photo: "/Members/kaue.jpg", avatar: "KB", color: "#10b981" },
            { name: "Marcos Cruz", role: "QA Sênior", photo: "/Members/marcos.jpg", avatar: "MC", color: "#10b981" },
          ].map(p => (
            <div key={p.name} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.06)] p-4 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                {p.photo ? (
                  <img src={p.photo} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-[rgba(26,26,26,0.06)]" />
                ) : (
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-white" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}aa)` }}>{p.avatar}</div>
                )}
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-[#1a1a1a] truncate">{p.name}</h3>
                  <p className="text-[10px] font-medium truncate" style={{ color: p.color }}>{p.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { to: "/user/login-journey", label: "Jornada de Login", desc: "Fluxo completo de autenticação passo a passo", icon: "🔑" },
            { to: "/user/cadastro-unico", label: "Cadastro Único", desc: "Como funciona a resolução de identidade", icon: "👤" },
            { to: "/user/ecosystem", label: "Ecossistema", desc: "Integração com todos os times e produtos", icon: "🌐" },
            { to: "/user/architecture", label: "Arquitetura", desc: "Visão técnica de alto nível", icon: "🏛️" },
            { to: "/user/roadmap", label: "Roadmap", desc: "Evolução planejada do SSO & Cadastro Único", icon: "🎯" },
          ].map(card => (
            <NavLink
              key={card.to}
              to={card.to}
              className="group bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 hover:border-[#ce0058]/15 transition-all duration-300"
            >
              <span className="text-2xl mb-3 block">{card.icon}</span>
              <h3 className="text-base font-bold text-[#1a1a1a] group-hover:text-[#ce0058] transition-colors mb-1">{card.label}</h3>
              <p className="text-sm text-[#69656c]">{card.desc}</p>
              <div className="flex items-center gap-1 mt-3 text-xs font-bold text-[#ce0058] opacity-0 group-hover:opacity-100 transition-opacity">
                Explorar <ArrowRight className="w-3 h-3" />
              </div>
            </NavLink>
          ))}
        </div>
      </section>
    </div>
  );
}
