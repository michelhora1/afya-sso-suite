import { useState } from "react";
import { Shield, Lock, Globe, Smartphone, Server, Bell, CheckCircle2, XCircle, ArrowRight, Scale, ChevronDown, HelpCircle } from "lucide-react";

const INTEGRATION_METHODS = [
  {
    icon: Globe,
    title: "Widget Embarcado",
    color: "#ce0058",
    desc: "O produto incorpora uma tela de login fornecida pelo SSO, diretamente dentro da interface. O usuário faz login sem perceber que saiu do produto. Toda a segurança — validação de senha, verificação em duas etapas, recuperação de conta — é gerenciada pelo SSO.",
    advantage: "O produto não precisa construir nem manter nada relacionado a login. Qualquer melhoria de segurança que o SSO implemente é aplicada automaticamente a todos os produtos.",
  },
  {
    icon: ArrowRight,
    title: "Redirect OIDC (padrão de mercado)",
    color: "#3b82f6",
    desc: "O produto direciona o usuário para a tela do SSO, que autentica e retorna o controle ao produto com um token de acesso. É o mesmo modelo usado por Google, Microsoft, Apple e todos os grandes provedores de identidade do mercado.",
    advantage: "Padrão aberto (OAuth2/OIDC), amplamente documentado, com ampla compatibilidade em frameworks e plataformas.",
  },
];

const COMPARISON = [
  { aspect: "A senha fica apenas no SSO", widget: true, api: false, apiText: "A senha passa pelo produto" },
  { aspect: "Produto atacado expõe tokens temporários", widget: true, api: false, apiText: "Produto atacado expõe senhas permanentes" },
  { aspect: "SSO controla verificação em duas etapas", widget: true, api: false, apiText: "O produto decide se pede" },
  { aspect: "Logout centralizado funciona imediatamente", widget: true, api: false, apiText: "Produto pode manter sessão após logout" },
  { aspect: "Um controlador de dados pessoais (SSO)", widget: true, api: false, apiText: "Múltiplos controladores (SSO + cada produto)" },
  { aspect: "Conformidade LGPD centralizada", widget: true, api: false, apiText: "Conformidade fragmentada entre N produtos" },
];

const INDUSTRY = [
  { name: "Auth0", model: "OIDC/OAuth2 apenas", mgmt: "Management API M2M" },
  { name: "Okta", model: "OIDC/OAuth2 apenas", mgmt: "API tokens administrativos" },
  { name: "Google", model: "OIDC apenas", mgmt: "Admin SDK com service account" },
  { name: "Microsoft", model: "OIDC/OAuth2 apenas", mgmt: "Microsoft Graph" },
  { name: "Keycloak", model: "OIDC/OAuth2 apenas", mgmt: "Admin REST API" },
];

const BUILDING = [
  {
    icon: Smartphone,
    title: "Widget Responsivo",
    status: "Em desenvolvimento",
    statusColor: "#f59e0b",
    desc: "Versão responsiva do widget que se adapta a diferentes resoluções de tela, resolvendo a limitação atual em dispositivos móveis.",
  },
  {
    icon: Server,
    title: "API de Gerenciamento de Usuários",
    status: "Q3 2026",
    statusColor: "#3b82f6",
    desc: "API administrativa com controle de acesso granular para criar, consultar ou atualizar dados de usuários de forma automatizada. Não envolve senhas — o produto se autentica com credenciais de sistema.",
  },
  {
    icon: Bell,
    title: "Webhooks",
    status: "Sob demanda",
    statusColor: "#8b5cf6",
    desc: "Sistema de eventos para notificação em tempo real quando algo muda no SSO — usuário criado, atualizado ou desativado.",
  },
];

const DECISION_MATRIX = [
  { need: "Usuários fazem login no meu produto", solution: "Widget SSO ou OIDC", available: true, label: "Disponível" },
  { need: "Login em aplicativo mobile", solution: "OIDC com experiência nativa", available: true, label: "Disponível" },
  { need: "Criar ou consultar usuários por sistema", solution: "API de Gerenciamento (M2M)", available: false, label: "Q3 2026" },
  { need: "Receber notificações de mudanças", solution: "Webhooks", available: false, label: "Sob demanda" },
  { need: "Coletar email e senha no produto", solution: "Não recomendado", available: null, label: "---" },
];

const LEADERSHIP_FAQ = [
  {
    q: "O que acontece se o SSO sair do ar? Todos os produtos param?",
    a: "Não. Sessões existentes continuam funcionando — os tokens JWT são validados localmente pelo produto, sem depender do SSO em tempo real. Apenas novos logins são impactados durante uma eventual indisponibilidade. O SSO opera com target de 99.9% uptime, monitorado via OpenTelemetry com alertas automáticos.",
  },
  {
    q: "Por que não usar Auth0 ou Okta direto? São soluções comprovadas.",
    a: "Auth0 e Okta são excelentes, mas cobram por MAU (Monthly Active Users). Com 2M+ usuários, o custo seria proibitivo. Além disso, o SSO Afya integra nativamente com o Cadastro Único (resolução de identidade, Afya ID), mantém dados no Brasil (LGPD), e oferece customização total da experiência — algo limitado em plataformas terceiras.",
  },
  {
    q: "Quanto tempo leva para integrar um produto como o WhiteBook?",
    a: "A integração técnica via Widget leva horas a poucos dias. Via OIDC PKCE, poucos dias. O gargalo real não é código — é o alinhamento de requisitos: branding, campos de cadastro, redirect URIs e plano de migração de usuários. O time Foundation está disponível para pair programming e acelerar ao máximo.",
  },
  {
    q: "E a latência? O login fica mais lento passando pelo SSO?",
    a: "O overhead do SSO no fluxo de login é mínimo. O redirect OIDC adiciona uma chamada HTTP (authorize + token exchange), tipicamente < 200ms em condições normais. O Widget evita até o redirect, rodando inline via iframe. Tokens têm validade de 1h com refresh silencioso — após o primeiro login, o usuário não percebe o SSO.",
  },
  {
    q: "E se eu precisar de dados de usuário via API? Não tenho como consultar?",
    a: "A API M2M (Machine-to-Machine) com Client Credentials está planejada para Q3 2026. Ela permitirá criar, consultar e atualizar usuários programaticamente — sem envolver senhas, com scopes granulares e filtro por organização. É exatamente o que Auth0 e Keycloak oferecem em suas Management APIs.",
  },
  {
    q: "Usuário sem CPF cadastrado consegue acessar os produtos normalmente?",
    a: "Sim. O sistema usa cascata de matching: email é o primeiro nível de identificação. O CPF é o match perfeito quando disponível, mas não é bloqueante. Usuários sem CPF continuam acessando normalmente — o CPF é solicitado quando necessário para enriquecimento do perfil ou validação de CRM, nunca como barreira de acesso.",
  },
];

export default function IntegrationModel() {
  const [openFaq, setOpenFaq] = useState(new Set());
  const toggleFaq = (idx) => {
    setOpenFaq(prev => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-[12px] font-bold text-[#ce0058] tracking-wide uppercase mb-3 block">Modelo de Integração</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a1a] leading-tight mb-4">
            Como o <span className="text-[#ce0058]">SSO</span> protege o ecossistema
          </h1>
          <p className="text-lg text-[#49494d] leading-relaxed">
            O SSO da Afya é o sistema centralizado de identidade que gerencia o login, a senha e os dados cadastrais de mais de 200.000 usuários. Quando alguém faz login em qualquer produto Afya, é o SSO que valida a identidade — de forma que o produto nunca precise ver, armazenar ou manipular a senha do usuário.
          </p>
        </div>
      </section>

      {/* Integration Methods */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">Como os Produtos se Integram</h2>
          <p className="text-sm text-[#69656c] text-center mb-10">Duas formas de integração prontas para uso, ambas seguras por design.</p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {INTEGRATION_METHODS.map(method => (
              <div key={method.title} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] hover:shadow-xl hover:shadow-black/5 transition-all duration-300 overflow-hidden">
                <div className="p-6 sm:p-8">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: `${method.color}10` }}>
                    <method.icon className="w-6 h-6" style={{ color: method.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">{method.title}</h3>
                  <p className="text-sm text-[#49494d] leading-relaxed mb-4">{method.desc}</p>
                  <div className="flex items-start gap-2 px-4 py-3 rounded-2xl bg-[rgba(26,26,26,0.02)] border border-[rgba(26,26,26,0.04)]">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#69656c] leading-relaxed"><span className="font-semibold text-[#49494d]">Vantagem principal:</span> {method.advantage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why No Direct Endpoints */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ce0058]/5 border border-[#ce0058]/10 mb-4">
              <Shield className="w-4 h-4 text-[#ce0058]" />
              <span className="text-xs font-bold text-[#ce0058]">Segurança por Design</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2">Por que Não Abrimos Endpoints Diretos</h2>
            <p className="text-sm text-[#69656c] max-w-xl mx-auto">Como o SSO é centralizado, a senha de um usuário dá acesso a todos os produtos Afya. Cada ponto de exposição multiplica o risco.</p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[1fr_1fr] border-b border-[rgba(26,26,26,0.06)]">
              <div className="px-6 py-4 border-r border-[rgba(26,26,26,0.06)]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#10b981]" />
                  <span className="text-sm font-bold text-[#1a1a1a]">Com Widget / OIDC (atual)</span>
                </div>
              </div>
              <div className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#ef4444]" />
                  <span className="text-sm font-bold text-[#1a1a1a]">Com API direta</span>
                </div>
              </div>
            </div>
            {/* Rows */}
            {COMPARISON.map((row, i) => (
              <div key={i} className={`grid grid-cols-[1fr_1fr] ${i < COMPARISON.length - 1 ? "border-b border-[rgba(26,26,26,0.04)]" : ""}`}>
                <div className="px-6 py-3.5 border-r border-[rgba(26,26,26,0.04)] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#49494d]">{row.aspect}</span>
                </div>
                <div className="px-6 py-3.5 flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-[#ef4444] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-[#49494d]">{row.apiText}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Standard */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">O que a Indústria Pratica</h2>
            <p className="text-sm text-[#69656c] text-center mb-8">Os maiores provedores de identidade operam no mesmo modelo que adotamos.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {INDUSTRY.map(provider => (
                <div key={provider.name} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.06)] p-4 text-center hover:shadow-lg hover:shadow-black/5 transition-all duration-300">
                  <h4 className="text-sm font-bold text-[#1a1a1a] mb-2">{provider.name}</h4>
                  <p className="text-[11px] text-[#10b981] font-semibold mb-1">{provider.model}</p>
                  <p className="text-[10px] text-[#69656c]">{provider.mgmt}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-xs text-[#69656c] italic max-w-lg mx-auto">
                O padrão é consistente: autenticação via OIDC (a senha fica com o provedor) e gerenciamento via API administrativa separada. Nenhum deles permite que aplicações coletem e repassem senhas de usuários finais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">O que Estamos Construindo</h2>
          <p className="text-sm text-[#69656c] text-center mb-10">Evoluções da plataforma para cobrir cenários que hoje exigem workarounds.</p>
          <div className="grid md:grid-cols-3 gap-5">
            {BUILDING.map(item => (
              <div key={item.title} className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] p-6 hover:shadow-xl hover:shadow-black/5 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: `${item.statusColor}10` }}>
                    <item.icon className="w-5 h-5" style={{ color: item.statusColor }} />
                  </div>
                  <span
                    className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: `${item.statusColor}10`, color: item.statusColor }}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1a1a1a] mb-2">{item.title}</h3>
                <p className="text-xs text-[#69656c] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decision Matrix */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2 text-center">Qual Solução Usar</h2>
            <p className="text-sm text-[#69656c] text-center mb-8">Guia rápido para escolher a integração certa.</p>
            <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-[1fr_1fr_auto] border-b border-[rgba(26,26,26,0.06)] bg-[rgba(26,26,26,0.02)]">
                <div className="px-6 py-3"><span className="text-xs font-bold text-[#69656c] uppercase tracking-wider">Necessidade</span></div>
                <div className="px-6 py-3"><span className="text-xs font-bold text-[#69656c] uppercase tracking-wider">Solução</span></div>
                <div className="px-6 py-3 w-32 text-center"><span className="text-xs font-bold text-[#69656c] uppercase tracking-wider">Status</span></div>
              </div>
              {DECISION_MATRIX.map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr_1fr_auto] ${i < DECISION_MATRIX.length - 1 ? "border-b border-[rgba(26,26,26,0.04)]" : ""} hover:bg-[rgba(26,26,26,0.01)] transition-colors`}>
                  <div className="px-6 py-3.5"><span className="text-sm text-[#1a1a1a]">{row.need}</span></div>
                  <div className="px-6 py-3.5"><span className={`text-sm ${row.available === null ? "text-[#ef4444] font-semibold" : "text-[#49494d]"}`}>{row.solution}</span></div>
                  <div className="px-6 py-3.5 w-32 text-center">
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full inline-block"
                      style={{
                        background: row.available === true ? "#10b98110" : row.available === false ? "#3b82f610" : "#ef444410",
                        color: row.available === true ? "#10b981" : row.available === false ? "#3b82f6" : "#ef4444",
                      }}
                    >
                      {row.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl border border-[rgba(26,26,26,0.06)] overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              {/* Left */}
              <div className="flex-1 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <Scale className="w-5 h-5 text-[#ce0058]" />
                  <span className="text-xs font-bold text-[#ce0058] uppercase tracking-wide">Responsabilidades e Compliance</span>
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">O SSO simplifica responsabilidades</h3>
                <p className="text-sm text-[#49494d] leading-relaxed mb-4">
                  No modelo centralizado, o SSO assume a responsabilidade integral sobre segurança de credenciais, conformidade com LGPD para dados de identidade, trilha de auditoria de acessos e políticas de segurança (MFA, bloqueio de conta, expiração de sessão).
                </p>
                <p className="text-sm text-[#49494d] leading-relaxed">
                  Se cada produto manipulasse credenciais diretamente, cada time assumiria individualmente mais de 30 responsabilidades operacionais — desde nunca registrar senhas em logs, até implementar verificação em duas etapas e garantir exclusão de dados sob solicitação LGPD.
                </p>
              </div>
              {/* Right */}
              <div className="lg:w-[340px] flex-shrink-0 bg-[#fafafa] border-t lg:border-t-0 lg:border-l border-[rgba(26,26,26,0.04)] p-6 sm:p-8 flex flex-col justify-center gap-4">
                {[
                  { label: "Segurança de credenciais", icon: Lock },
                  { label: "Conformidade LGPD", icon: Scale },
                  { label: "Trilha de auditoria", icon: Shield },
                  { label: "Políticas de MFA e sessão", icon: CheckCircle2 },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#ce0058]/5 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#ce0058]" />
                    </div>
                    <span className="text-sm font-medium text-[#1a1a1a]">{item.label}</span>
                  </div>
                ))}
                <p className="text-[10px] text-[#69656c] mt-2 italic">
                  A centralização não é apenas uma escolha técnica — é uma decisão de eficiência operacional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Liderança */}
      <section className="bg-[#fafafa]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-[#ce0058]" />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a]">Perguntas da Liderança</h2>
            </div>
            <p className="text-sm text-[#69656c] mb-8">Respostas para as dúvidas mais comuns de CTOs, diretores e gerentes de produto.</p>

            <div className="space-y-3">
              {LEADERSHIP_FAQ.map((item, idx) => {
                const isOpen = openFaq.has(idx);
                return (
                  <div key={idx} className="bg-white rounded-2xl border border-[rgba(26,26,26,0.06)] overflow-hidden hover:shadow-md transition-all">
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#1a1a1a] pr-4">{item.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[#69656c] flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-4 pt-0">
                        <p className="text-sm text-[#49494d] leading-relaxed">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-24 pb-16">
        <p className="text-center text-xs text-[#69656c]">Documento atualizado em março de 2026.</p>
      </section>
    </div>
  );
}
