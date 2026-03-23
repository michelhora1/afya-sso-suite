import { NavLink } from "react-router-dom";
import { ArrowRight, Shield, Users, Layers, Key, BarChart3, CheckCircle2, TrendingUp, Globe } from "lucide-react";

const STATS = [
  { value: "2M+", label: "Usuários no Cadastro Único", color: "#ce0058" },
  { value: "11", label: "Produtos no ecossistema Afya", color: "#1a1a1a" },
  { value: "99.9%", label: "Uptime SLA target", color: "#10b981" },
  { value: "70%", label: "Redução em chamados de senha", color: "#ce0058" },
];

const VALUE_PROPS = [
  {
    icon: Key,
    title: "Um login, todos os produtos",
    desc: "O profissional de saúde faz login uma única vez e acessa WhiteBook, iClinic, Medcel e todos os produtos Afya sem re-autenticação.",
  },
  {
    icon: Users,
    title: "Identidade unificada (Afya ID)",
    desc: "Cada pessoa tem um Afya ID — identificador único que agrega todos os emails, CPFs e registros. Acabam os cadastros duplicados.",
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

const PRODUCTS = [
  { name: "Portal Afya", status: "integrated", area: "Conteúdo" },
  { name: "Medcel", status: "integrated", area: "Educação" },
  { name: "Afya One", status: "integrating", area: "Plataforma" },
  { name: "WhiteBook", status: "importing", area: "Decisão Clínica" },
  { name: "iClinic", status: "planned", area: "Gestão Clínica" },
  { name: "Afya Papers", status: "planned", area: "Títulos" },
  { name: "Educação Médica", status: "planned", area: "Pós-graduação" },
  { name: "Glic", status: "planned", area: "Saúde Digital" },
  { name: "RX PRO", status: "planned", area: "Farmacêutico" },
];

const STATUS_LABEL = {
  integrated: { text: "Integrado", bg: "bg-[#10b981]/10", color: "text-[#10b981]", dot: "bg-[#10b981]" },
  integrating: { text: "Em integração", bg: "bg-[#3b82f6]/10", color: "text-[#3b82f6]", dot: "bg-[#3b82f6]" },
  importing: { text: "Importando dados", bg: "bg-[#f59e0b]/10", color: "text-[#f59e0b]", dot: "bg-[#f59e0b]" },
  planned: { text: "Planejado", bg: "bg-[rgba(26,26,26,0.05)]", color: "text-[#69656c]", dot: "bg-[#69656c]" },
};

export default function UserHome() {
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
            <p className="text-[#69656c] text-sm">Progresso de integração de cada produto com o SSO.</p>
          </div>
          <NavLink to="/user/ecosystem" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ce0058] hover:underline">
            Ver detalhes <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>

        <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] overflow-hidden">
          {PRODUCTS.map((p, i) => {
            const s = STATUS_LABEL[p.status];
            return (
              <div key={p.name} className={`flex items-center justify-between px-6 py-4 ${i < PRODUCTS.length - 1 ? "border-b border-[rgba(26,26,26,0.04)]" : ""} hover:bg-[rgba(26,26,26,0.01)] transition-colors`}>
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

      {/* Quick Navigation */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { to: "/user/login-journey", label: "Jornada de Login", desc: "Fluxo completo de autenticação passo a passo", icon: "🔑" },
            { to: "/user/cadastro-unico", label: "Cadastro Único", desc: "Como funciona a resolução de identidade", icon: "👤" },
            { to: "/user/ecosystem", label: "Ecossistema", desc: "Integração com todos os times e produtos", icon: "🌐" },
            { to: "/user/architecture", label: "Arquitetura", desc: "Visão técnica de alto nível e roadmap", icon: "🏛️" },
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
