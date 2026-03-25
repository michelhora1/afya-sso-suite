import { CheckCircle2, Circle, Clock, ArrowRight, Rocket, Target, Zap, Shield, Users, Globe, Database, Layers, BarChart3, GitBranch, Link2, Sparkles, AlertTriangle } from "lucide-react";

const ROADMAP = [
  {
    quarter: "Q1 2026",
    title: "Base & Nucleo",
    status: "done",
    description: "Lancamento da plataforma SSO e Cadastro Unico com as capacidades essenciais.",
    highlights: [
      { text: "OIDC Core + Authorization Code Flow com PKCE", icon: Shield, category: "SSO" },
      { text: "Cadastro Unico v1 com resolucao de identidade (CPF, email)", icon: Users, category: "Cadastro" },
      { text: "Hybrid VUC ETL Migration Engine com Lazy Migration", icon: Database, category: "Migracao" },
      { text: "Widget embarcavel via iframe com branding customizavel", icon: Layers, category: "Integracao" },
      { text: "Console Admin (Nexus) com 39 paginas de gestao", icon: BarChart3, category: "Admin" },
      { text: "Multi-channel OTP (email, SMS, chamada telefonica)", icon: Shield, category: "Seguranca" },
      { text: "Importacao de bases Portal Afya e Medcel concluida", icon: Database, category: "Migracao" },
      { text: "Audit Trail persistente com export S3", icon: BarChart3, category: "Compliance" },
      { text: "Rate limiting configuravel (100 req/min global, 5/min login)", icon: Shield, category: "Seguranca" },
      { text: "JWKS endpoint publico para validacao de tokens", icon: Shield, category: "SSO" },
    ],
    products: ["Portal Afya", "Medcel"],
  },
  {
    quarter: "Q2 2026",
    title: "Expansão & Console Admin",
    status: "current",
    description: "Integração de novos produtos, Console Admin (Product Center) e melhorias de experiência.",
    highlights: [
      { text: "Console Admin (Product Center) para gestão centralizada", icon: BarChart3, category: "Admin" },
      { text: "Integração completa com Afya One", icon: Link2, category: "Integracao" },
      { text: "Importação de base WhiteBook", icon: Database, category: "Migracao" },
      { text: "Login social expandido (Google)", icon: Globe, category: "SSO" },
      { text: "Cadastro modular em diferentes etapas", icon: GitBranch, category: "Cadastro" },
      { text: "Integração AfyaOne APP", icon: Link2, category: "Integracao" },
    ],
    products: ["Afya One", "WhiteBook"],
  },
  {
    quarter: "Q3 2026",
    title: "Escala & Self-Service",
    status: "planned",
    description: "Onboarding self-service via portal para novos produtos e expansão massiva do ecossistema.",
    highlights: [
      { text: "Integração iClinic / WhiteBook / RX Pro / Receita Pro", icon: Link2, category: "Integracao" },
      { text: "Onboarding self-service para novos produtos via portal", icon: Rocket, category: "Plataforma" },
      { text: "Sincronização com Salesforce — Leads vs Cadastros", icon: Globe, category: "Integracao" },
      { text: "Melhorias de performance e cache distribuído", icon: Zap, category: "Infra" },
      { text: "Integração com ENTRAID Microsoft", icon: Shield, category: "Enterprise" },
    ],
    products: ["iClinic", "WhiteBook", "RX Pro", "Receita Pro"],
  },
  {
    quarter: "Q4 2026",
    title: "Corporativo & Compliance",
    status: "planned",
    description: "Compliance avançado e consolidação do ecossistema com os últimos produtos.",
    highlights: [
      { text: "Integração Afya Educação Médica e Pós-graduação", icon: Link2, category: "Integracao" },
      { text: "SSO Federado com instituições parceiras", icon: Globe, category: "Enterprise" },
      { text: "Compliance LGPD avançado com consentimento granular", icon: Shield, category: "Compliance" },
    ],
    products: ["Educação Médica", "Pós-graduação"],
  },
  {
    quarter: "2027+",
    title: "Visao de Futuro",
    status: "vision",
    description: "Evolucao continua da plataforma de identidade Afya.",
    highlights: [
      { text: "Biometria e login sem senha universal", icon: Shield, category: "Autenticacao" },
      { text: "Identidade descentralizada (DID/Credenciais Verificaveis)", icon: Users, category: "Inovacao" },
      { text: "Analytics preditivo de seguranca e fraude", icon: BarChart3, category: "Seguranca" },
      { text: "Marketplace de integracao com parceiros externos", icon: Globe, category: "Ecossistema" },
    ],
    products: [],
  },
];

const STATUS_CONFIG = {
  done: { label: "Concluido", bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400", border: "border-emerald-500/20" },
  current: { label: "Em andamento", bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400 animate-pulse", border: "border-blue-500/20" },
  planned: { label: "Planejado", bg: "bg-slate-500/10", text: "text-slate-400", dot: "bg-slate-500", border: "border-slate-500/20" },
  vision: { label: "Visao de Futuro", bg: "bg-purple-500/10", text: "text-purple-400", dot: "bg-purple-500", border: "border-purple-500/20" },
};

const CATEGORY_COLORS = {
  SSO: "bg-blue-500/10 text-blue-300",
  Cadastro: "bg-cyan-500/10 text-cyan-300",
  Migracao: "bg-amber-500/10 text-amber-300",
  Integracao: "bg-emerald-500/10 text-emerald-300",
  Admin: "bg-purple-500/10 text-purple-300",
  Seguranca: "bg-red-500/10 text-red-300",
  Compliance: "bg-rose-500/10 text-rose-300",
  Produto: "bg-indigo-500/10 text-indigo-300",
  Infra: "bg-slate-500/10 text-slate-300",
  Plataforma: "bg-violet-500/10 text-violet-300",
  Enterprise: "bg-orange-500/10 text-orange-300",
  Mobile: "bg-teal-500/10 text-teal-300",
  Autenticacao: "bg-blue-500/10 text-blue-300",
  Inovacao: "bg-fuchsia-500/10 text-fuchsia-300",
  Ecossistema: "bg-lime-500/10 text-lime-300",
};

const METRICS = [
  { label: "Produtos hoje", value: "3", target: "6", suffix: "integrados" },
  { label: "Usuários migrados", value: "250k+", target: "2M+", suffix: "até 2027" },
  { label: "Disponibilidade SLA", value: "99.9%", target: "99.99%", suffix: "meta" },
  { label: "Endpoints", value: "80+", target: "120+", suffix: "planejados" },
];

export default function Roadmap() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-4">
          <Target className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-xs font-medium text-blue-300">Atualizado Mar 2026</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Roadmap</h1>
        <p className="text-slate-400 max-w-2xl">
          Visao completa do plano de evolucao do SSO & Cadastro Unico. De onde viemos, onde estamos e para onde vamos.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-slide-up-delayed">
        {METRICS.map(m => (
          <div key={m.label} className="bento-card p-4">
            <p className="text-xs text-slate-500 mb-1">{m.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white">{m.value}</span>
              <ArrowRight className="w-3 h-3 text-slate-600" />
              <span className="text-sm font-semibold text-blue-400">{m.target}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">{m.suffix}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-6 animate-slide-up-delayed-2">
        {ROADMAP.map((phase, i) => {
          const config = STATUS_CONFIG[phase.status];
          return (
            <div key={phase.quarter} className="relative">
              {/* Timeline connector */}
              {i < ROADMAP.length - 1 && (
                <div className="absolute left-[18px] top-12 bottom-0 w-px bg-gradient-to-b from-white/10 to-transparent translate-y-2" />
              )}

              <div className="flex gap-4">
                {/* Timeline dot */}
                <div className="flex-shrink-0 mt-5">
                  <div className={`w-[38px] h-[38px] rounded-xl ${config.bg} ${config.border} border flex items-center justify-center`}>
                    {phase.status === "done" ? (
                      <CheckCircle2 className={`w-4 h-4 ${config.text}`} />
                    ) : phase.status === "current" ? (
                      <Clock className={`w-4 h-4 ${config.text}`} />
                    ) : phase.status === "vision" ? (
                      <Sparkles className={`w-4 h-4 ${config.text}`} />
                    ) : (
                      <Circle className={`w-4 h-4 ${config.text}`} />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bento-card p-5 sm:p-6">
                  {/* Phase header */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-white font-mono">{phase.quarter}</span>
                    <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${config.bg} ${config.text} text-[10px] font-semibold`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                      {config.label}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-200 mb-1">{phase.title}</h3>
                  <p className="text-sm text-slate-500 mb-4">{phase.description}</p>

                  {/* Products being integrated */}
                  {phase.products.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mr-1">Produtos:</span>
                      {phase.products.map(p => (
                        <span key={p} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/[0.06] text-[11px] font-medium text-slate-300">{p}</span>
                      ))}
                    </div>
                  )}

                  {/* Highlights */}
                  <div className="space-y-2">
                    {phase.highlights.map((h, j) => (
                      <div key={j} className="flex items-start gap-2.5">
                        <span className={`flex-shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${CATEGORY_COLORS[h.category] || "bg-slate-500/10 text-slate-300"}`}>
                          {h.category}
                        </span>
                        <span className={`text-sm ${phase.status === "done" ? "text-slate-500" : "text-slate-300"}`}>
                          {h.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="bento-card p-4 flex flex-wrap items-center gap-4">
        <span className="text-xs text-slate-500 font-semibold">Legenda:</span>
        {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
            <span className={`text-xs ${cfg.text}`}>{cfg.label}</span>
          </div>
        ))}
      </div>

      {/* Note */}
      <div className="bento-card p-4 flex items-start gap-3 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent" />
        <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5 relative" />
        <p className="text-xs text-slate-400 relative">
          <strong className="text-slate-300">Nota:</strong> Este roadmap e atualizado mensalmente e pode sofrer alteracoes
          com base em prioridades de negocio, dependencias de times e feedback dos produtos integrados.
          Datas sao estimativas e nao compromissos fixos.
        </p>
      </div>
    </div>
  );
}
