import { NavLink } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, Circle, Sparkles, Shield, Users, Globe, Layers, Zap, Target } from "lucide-react";

const ROADMAP = [
  {
    quarter: "Q1 2026",
    status: "done",
    title: "Lançamento da Plataforma",
    subtitle: "SSO & Cadastro Único operacionais",
    description: "A base foi construída: login único, identidade unificada, migração de bases e console de administração. Os primeiros produtos já operam com o Afya ID.",
    achievements: [
      "Login único (SSO) com segurança de nível corporativo",
      "Cadastro Único com resolução inteligente de identidade",
      "Importação de 250k+ usuários (Portal Afya e Medcel)",
      "Console de administração com 39 páginas de gestão",
      "OTP via e-mail",
      "Widget de login pronto para integração rápida",
    ],
    products: [
      { name: "Portal Afya", status: "Integrado" },
      { name: "Medcel", status: "Integrado" },
    ],
    icon: Shield,
    color: "#10b981",
  },
  {
    quarter: "Q2 2026",
    status: "current",
    title: "Dívidas Críticas & Cadastro",
    subtitle: "Prioridades de negócio e evolução do cadastro",
    description: "Pagamento de dívidas técnicas prioritárias exigidas pela liderança, expansão do cadastro com validação de CRM e migração do Receita Pro para a v2 do SSO.",
    achievements: [
      "Importação do restante dos usuários da VUC",
      "Validação do CRM dos médicos no fluxo de cadastro",
      "Social Login (Google)",
      "Tracking de eventos de cadastro (identificar quebras de fluxo)",
      "OTP via SMS",
      "Migração do Receita Pro para v2 do SSO",
      "Múltiplas jornadas de cadastro por produto (demanda Afya One)",
      "Janela de integração de novos produtos",
    ],
    products: [
      { name: "Receita Pro", status: "Migrando" },
      { name: "Afya One", status: "Integrando" },
    ],
    icon: Users,
    color: "#3b82f6",
  },
  {
    quarter: "Q3 2026",
    status: "planned",
    title: "Portal de Contas & Widgets",
    subtitle: "Autonomia do usuário e navegação entre produtos",
    description: "O usuário ganha controle total sobre sua identidade com o portal de gestão de contas. Widgets embarcáveis permitem trocar entre produtos e gerenciar o perfil sem sair da aplicação.",
    achievements: [
      "Portal de gestão de contas",
      "Biometria",
      "Widget de alteração entre produtos",
      "Widget de gestão de perfil",
    ],
    products: [],
    icon: Globe,
    color: "#8b5cf6",
  },
  {
    quarter: "Q4 2026",
    status: "planned",
    title: "Escala & Corporativo",
    subtitle: "Expansão do ecossistema e compliance",
    description: "Expansão massiva do ecossistema com integrações enterprise, compliance avançado e consolidação da identidade unificada.",
    achievements: [
      "Integração Afya Educação Médica e Pós-graduação",
      "SSO Federado com instituições parceiras",
      "Compliance LGPD avançado com consentimento granular",
      "Integração com ENTRAID Microsoft",
    ],
    products: [
      { name: "Educação Médica", status: "Planejado" },
      { name: "Pós-graduação", status: "Planejado" },
    ],
    icon: Layers,
    color: "#f59e0b",
  },
  {
    quarter: "2027+",
    status: "vision",
    title: "Visão de Futuro",
    subtitle: "A próxima geração de identidade digital em saúde",
    description: "Evolução contínua com tecnologias emergentes para tornar o Afya ID referência em identidade digital na saúde.",
    achievements: [
      "Identidade descentralizada (DID/Credenciais Verificáveis)",
      "Analytics preditivo de segurança e fraude",
      "Marketplace de integração com parceiros externos",
    ],
    products: [],
    icon: Sparkles,
    color: "#ce0058",
  },
];

const STATUS_STYLES = {
  done: { label: "Concluído", bg: "bg-[#10b981]/10", textColor: "text-[#10b981]", dot: "bg-[#10b981]" },
  current: { label: "Em andamento", bg: "bg-[#3b82f6]/10", textColor: "text-[#3b82f6]", dot: "bg-[#3b82f6] animate-pulse" },
  planned: { label: "Planejado", bg: "bg-[rgba(26,26,26,0.05)]", textColor: "text-[#69656c]", dot: "bg-[#69656c]" },
  vision: { label: "Visão", bg: "bg-[#ce0058]/8", textColor: "text-[#ce0058]", dot: "bg-[#ce0058]" },
};

const IMPACT_NUMBERS = [
  { from: "3", to: "6", label: "Produtos integrados", timeline: "Até Q4 2026" },
  { from: "250k+", to: "2M+", label: "Usuários com Afya ID", timeline: "Até 2027" },
  { from: "2", to: "1", label: "Logins necessários", timeline: "Meta: 1 login" },
];

export default function UserRoadmap() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ce0058]/3 via-white to-[#8b5cf6]/3" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ce0058]/4 rounded-full blur-[100px] -translate-y-1/3 translate-x-1/4" />

        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ce0058]/8 mb-6">
              <Target className="w-3.5 h-3.5 text-[#ce0058]" />
              <span className="text-[12px] font-bold text-[#ce0058] tracking-wide uppercase">Roadmap 2026-2027</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight mb-4">
              <span className="text-[#1a1a1a]">Para onde</span>
              <br />
              <span className="text-[#ce0058]">estamos indo</span>
            </h1>

            <p className="text-lg text-[#49494d] leading-relaxed max-w-xl">
              O plano de evolução do SSO & Cadastro Único para conectar <strong className="text-[#1a1a1a]">todo o ecossistema Afya</strong> com
              uma identidade única, segura e sem fricção.
            </p>
          </div>
        </div>
      </section>

      {/* Impact numbers */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 -mt-2 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {IMPACT_NUMBERS.map(n => (
            <div key={n.label} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl font-bold text-[#1a1a1a]">{n.from}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ce0058]" />
                <span className="text-2xl font-bold text-[#ce0058]">{n.to}</span>
              </div>
              <p className="text-sm font-semibold text-[#1a1a1a]">{n.label}</p>
              <p className="text-[11px] text-[#69656c] mt-0.5">{n.timeline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-20">
        <h2 className="text-3xl font-bold text-[#1a1a1a] mb-2">Linha do Tempo</h2>
        <p className="text-[#69656c] mb-10">Cada fase representa um marco na evolução da plataforma.</p>

        <div className="space-y-8">
          {ROADMAP.map((phase, i) => {
            const st = STATUS_STYLES[phase.status];
            return (
              <div key={phase.quarter} className="relative">
                {/* Connector line */}
                {i < ROADMAP.length - 1 && (
                  <div className="absolute left-[23px] top-16 bottom-0 w-px bg-gradient-to-b from-[rgba(26,26,26,0.1)] to-transparent translate-y-2 hidden sm:block" />
                )}

                <div className="flex gap-5">
                  {/* Icon circle */}
                  <div className="flex-shrink-0 mt-1 hidden sm:block">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-[rgba(26,26,26,0.06)]"
                      style={{ backgroundColor: `${phase.color}10` }}
                    >
                      <phase.icon className="w-5 h-5" style={{ color: phase.color }} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 sm:p-8 hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                    {/* Header */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xl font-bold text-[#1a1a1a]">{phase.quarter}</span>
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${st.bg}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        <span className={`text-xs font-semibold ${st.textColor}`}>{st.label}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#1a1a1a] mb-0.5">{phase.title}</h3>
                    <p className="text-sm font-medium text-[#ce0058] mb-3">{phase.subtitle}</p>
                    <p className="text-sm text-[#49494d] leading-relaxed mb-5">{phase.description}</p>

                    {/* Achievements */}
                    <div className="grid sm:grid-cols-2 gap-2 mb-5">
                      {phase.achievements.map(a => (
                        <div key={a} className="flex items-start gap-2">
                          {phase.status === "done" ? (
                            <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                          ) : phase.status === "current" ? (
                            <Clock className="w-4 h-4 text-[#3b82f6] flex-shrink-0 mt-0.5 animate-pulse" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#69656c] flex-shrink-0 mt-0.5" />
                          )}
                          <span className="text-sm text-[#49494d]">{a}</span>
                        </div>
                      ))}
                    </div>

                    {/* Products */}
                    {phase.products.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[rgba(26,26,26,0.04)]">
                        <span className="text-[11px] font-bold text-[#69656c] uppercase tracking-wider">Produtos:</span>
                        {phase.products.map(p => (
                          <span key={p.name} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(26,26,26,0.03)] border border-[rgba(26,26,26,0.06)]">
                            <span className="text-xs font-semibold text-[#1a1a1a]">{p.name}</span>
                            <span className="text-[10px] text-[#69656c]">· {p.status}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Backlog */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2">Backlog</h2>
          <p className="text-sm text-[#69656c] mb-6">
            Itens sem previsão definida. Conforme confirmarmos adesão com os times, esses itens sobem para o roadmap com quarter definido.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { title: "Adesão WhiteBook", type: "Produto" },
              { title: "Adesão iClinic", type: "Produto" },
              { title: "Adesão Glic", type: "Produto" },
              { title: "Adesão RX PRO", type: "Produto" },
              { title: "Adesão Afya Papers", type: "Produto" },
              { title: "Adesão Medical Harbour", type: "Produto" },
              { title: "API M2M para gerenciamento de usuários", type: "Plataforma" },
              { title: "Webhooks para sincronização em tempo real", type: "Plataforma" },
              { title: "SAML Bridge para parceiros", type: "Plataforma" },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.06)] p-4 flex items-center justify-between hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#d4d4d8]" />
                  <span className="text-sm text-[#49494d]">{item.title}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-[#9ca3af] bg-[rgba(26,26,26,0.03)] px-2 py-0.5 rounded-full">{item.type}</span>
                  <span className="text-[10px] font-bold text-[#9ca3af] bg-[rgba(26,26,26,0.04)] px-2 py-0.5 rounded-full">Sem previsão</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-3">
              Quer saber mais detalhes técnicos?
            </h2>
            <p className="text-[#49494d] mb-6">
              O Portal do Desenvolvedor tem o roadmap técnico completo com endpoints, migração e arquitetura.
            </p>
            <NavLink
              to="/roadmap"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ce0058] text-white text-sm font-bold shadow-lg shadow-[#ce0058]/20 hover:shadow-[#ce0058]/30 hover:scale-[1.02] transition-all"
            >
              Ver Roadmap Técnico
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
