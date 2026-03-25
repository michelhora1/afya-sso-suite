import { Tag, Sparkles, Wrench, Bug, AlertTriangle } from "lucide-react";

const RELEASES = [
  {
    version: "v1.0.0",
    date: "01 Mar 2026",
    title: "Release Inicial — SSO & Cadastro Único",
    status: "stable",
    changes: [
      { type: "feature", text: "OpenID Connect (OIDC) Core com Authorization Code Flow + PKCE" },
      { type: "feature", text: "Sistema de registro dinâmico com schema server-driven" },
      { type: "feature", text: "Hybrid VUC ETL Migration Engine com Lazy Migration" },
      { type: "feature", text: "Widget embarcável via iframe para integração rápida" },
      { type: "feature", text: "Console Admin (Nexus) com 39 páginas de gestão" },
      { type: "feature", text: "AWS S3 Storage Service para avatares e documentos" },
      { type: "feature", text: "Sistema de Audit Trail persistente com export S3" },
      { type: "feature", text: "Otimização de connection pooling PostgreSQL/Redis" },
      { type: "feature", text: "Multi-channel OTP (email, SMS, chamada telefônica)" },
      { type: "feature", text: "Importação de bases Portal Afya e Medcel concluída" },
      { type: "improvement", text: "Rate limiting configurável (100 req/min global, 5/min login)" },
      { type: "improvement", text: "JWKS endpoint público para validação de tokens" },
      { type: "improvement", text: "Branding customizável por aplicação (cores, logo, favicon, carousel)" },
    ],
  },
  {
    version: "v1.1.0",
    date: "Abril 2026 (Planejado)",
    title: "Integração Afya One & WhiteBook",
    status: "upcoming",
    changes: [
      { type: "feature", text: "Integração SSO completa com Afya One (passwordless only)" },
      { type: "feature", text: "Importação de base WhiteBook concluída" },
      { type: "feature", text: "Portal de gestão de contas (Account Management)" },
      { type: "improvement", text: "Expansão de login social (Google, Apple)" },
      { type: "improvement", text: "Dashboard de métricas no Console Admin" },
    ],
  },
  {
    version: "v1.2.0",
    date: "Q3 2026 (Planejado)",
    title: "Expansão de Ecossistema",
    status: "planned",
    changes: [
      { type: "feature", text: "Integração iClinic" },
      { type: "feature", text: "Integração Afya Papers" },
      { type: "feature", text: "Self-service onboarding para novos produtos" },
      { type: "improvement", text: "API de sincronização com Salesforce" },
    ],
  },
];

const TYPE_STYLES = {
  feature: { icon: Sparkles, label: "Novidade", bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400" },
  improvement: { icon: Wrench, label: "Melhoria", bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
  fix: { icon: Bug, label: "Correcao", bg: "bg-amber-500/10", text: "text-amber-400", dot: "bg-amber-400" },
  breaking: { icon: AlertTriangle, label: "Mudanca Incompativel", bg: "bg-red-500/10", text: "text-red-400", dot: "bg-red-400" },
};

const STATUS_STYLES = {
  stable: { label: "Estavel", bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
  upcoming: { label: "Em breve", bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400 animate-pulse" },
  planned: { label: "Planejado", bg: "bg-slate-500/10", text: "text-slate-400", dot: "bg-slate-500" },
};

export default function Changelog() {
  return (
    <div className="space-y-8">
      <div className="animate-slide-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Changelog</h1>
        <p className="text-slate-400">Histórico de releases, features e melhorias do SSO & Cadastro Único.</p>
      </div>

      {/* Timeline */}
      <div className="space-y-6 animate-slide-up-delayed">
        {RELEASES.map((release, i) => {
          const status = STATUS_STYLES[release.status];
          return (
            <div key={release.version} className="relative pl-6 timeline-dot">
              {/* Dot */}
              <div className={`absolute left-[-5px] top-6 w-3 h-3 rounded-full ${status.dot} border-2 border-slate-950 z-10`} />

              <div className="bento-card p-5 sm:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-slate-400" />
                    <span className="text-lg font-bold text-white font-mono">{release.version}</span>
                  </div>
                  <span className="text-xs text-slate-500">{release.date}</span>
                  <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${status.bg} ${status.text} text-[10px] font-semibold`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-slate-300 mb-4">{release.title}</h3>

                {/* Changes */}
                <div className="space-y-2">
                  {release.changes.map((change, j) => {
                    const ts = TYPE_STYLES[change.type];
                    return (
                      <div key={j} className="flex items-start gap-2.5">
                        <span className={`flex-shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold ${ts.bg} ${ts.text} uppercase`}>
                          {ts.label}
                        </span>
                        <span className="text-sm text-slate-400">{change.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
